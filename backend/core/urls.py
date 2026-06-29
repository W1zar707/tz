from .schemas import *
from database import get_db
from fastapi import Depends, APIRouter,HTTPException,Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select,case
from .models import Application
from fastapi.responses import JSONResponse
from .enums import *
from .filters import filter
from .cursor import decode_cursor,encode_cursor
from users.utils import * 
import logging

logger = logging.getLogger("uvicorn.error")

router = APIRouter(prefix="", tags=["applications"])

limit = 10

@router.get('/applications',response_model=PaginationApplicationOut)
async def get_applications(status: Status = None, priority: Priority = None, 
                           sort: Sort = None,order:Order = None, 
                           search:str = None, cursor:str=None, db: AsyncSession = Depends(get_db)):
    result = select(Application)

    if cursor:
        cursor_id = decode_cursor(cursor)
        result = result.where(Application.id > cursor_id)

    result = result.limit(limit)

    result = filter(result,status=status,priority=priority,sort=sort,order=order,search=search)

    result = await db.execute(result)
    items = result.scalars().all()
    next_cursor = encode_cursor(items[-1].id) if len(items)==limit else None

    return {"result":items,"next_cursor":next_cursor}

@router.options('/applications')
async def get_meta():
    
    return{
        "status":[{"value":e.value, "name":STATUS_LABELS[e]} for e in Status],
        "priority":[{"value":e.value, "name":PRIORITY_LABELS[e]} for e in Priority],
        "sort": [{"value":e.value, "name":SORT_LABELS[e]} for e in Sort],
        "order":[{"value":e.value, "name":ORDER_LABELS[e]} for e in Order]
    }

@router.post('/applications')
async def create_application(data:ApplicationCreate,db: AsyncSession = Depends(get_db)):
    application = Application(**data.model_dump())
    db.add(application)
    await db.commit()
    return JSONResponse(content={"detail":"application created"},status_code=201)

@router.patch('/application/{application_id}')
async def edit_application(application_id: int,data: ApplicationUpdate,db: AsyncSession = Depends(get_db)):
    application = await db.get(Application, application_id)

    if application.status==Status.done:
        raise HTTPException(status_code=409, detail="Заявка уже закрыта")

    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(application, key, value)

    application.updated_at = datetime.utcnow

    await db.commit()
    return {"detail":"edit success"}

@router.delete('/application/{application_id}')
async def delete_application(request:Request,application_id:int, db: AsyncSession = Depends(get_db)):
    token = request.cookies.get("session")

    if not token:
        raise HTTPException(status_code=401, detail="Unathorized")

    payload = decode_token(token)
    if payload['is_staff']==False:
        raise HTTPException(status_code=403, detail="Permission denied")

    application = await db.get(Application, application_id)
    logger.info(application.status)
    if application.status==Status.done:
        raise HTTPException(status_code=409, detail="Заявка уже закрыта")
    

    if not application:
        raise HTTPException(status_code=404, detail="Не найдено")
    await db.delete(application)
    await db.commit()