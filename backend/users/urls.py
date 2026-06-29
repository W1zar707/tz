from fastapi import Depends, APIRouter,HTTPException
from .schemas import *
from sqlalchemy.ext.asyncio import AsyncSession
from database import get_db
from .models import *
from .utils import *
from fastapi.responses import JSONResponse
from sqlalchemy import select
from fastapi import Response

router = APIRouter(prefix="", tags=["applications"])

@router.post('/registration')
async def registration(data:UserCreate, response: Response, db: AsyncSession = Depends(get_db)):
    user = User(
        login=data.username,
        password=hash_password(data.password)
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)

    token = create_token()

    response.set_cookie(
        key="session",
        value=token,
        httponly=True,
        samesite="lax",
        max_age=60 * 60 * 24 * 7
    )

    return {"detail": "registration success"}


@router.post('/login')
async def login(data: UserCreate,response:Response, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.login == data.login))
    user = result.scalars().first()
    
    if not user or not verify_password(data.password, user.password):
        raise HTTPException(status_code=401, detail="Неверный логин или пароль")
    
    token = create_token()

    response.set_cookie(
        key="session",
        value=token,
        httponly=True,
        samesite="lax",
        max_age=60 * 60 * 24 * 7
    )

    return {"detail": "login success"}

@router.post('/logout')
async def logout():
    ...