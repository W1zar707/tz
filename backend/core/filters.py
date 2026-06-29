from fastapi import HTTPException
from .enums import Status, Priority,Sort,Order
from .models import Application
from sqlalchemy import case, or_
def filter(result,status: Status = None, priority: Priority = None, 
                           sort: Sort = None,order:Order = None, 
                           search:str = None):
    
    if search:
        result = result.where(
            or_(
                Application.title.ilike(f"%{search}%"),
                Application.description.ilike(f"%{search}%"),
            )
        )
    
    if status:
        try:
            status_enum = Status(status)
            result = result.where(Application.status == status_enum)
        except ValueError:
            raise HTTPException(status_code=400, detail=f"Статус должен быть одним из: {[e.value for e in Status]}")
        
    if priority:
        try:
            priority_enum = Priority(priority)
            result = result.where(Application.priority == priority_enum)
        except ValueError: 
            raise HTTPException(status_code=400, detail=f"Приоритет должен быть одним из: {[e.value for e in Priority]}")
        
    if sort and order:
        try:
            sort_enum = Sort(sort)
        except ValueError:
            raise HTTPException(status_code=400, detail=f"Сортировка должна быть одной из: {[e.value for e in Sort]}")
        
        try:
            order_enum = Order(order)
        except ValueError:
            raise HTTPException(status_code=400, detail=f"Порядок должен быть одним из: {[e.value for e in Order]}")
        
        if sort_enum == Sort.priority:
            priority_order = case(
                *[(Application.priority == p, i) for i, p in enumerate(Priority)]
            )
            result = result.order_by(priority_order.desc() if order == Order.desc else priority_order.asc())
        elif sort_enum == Sort.date:
            result = result.order_by(Application.created_at.desc() if order == Order.desc else Application.created_at.asc())
        
    elif sort or order:
        raise HTTPException(status_code=400, detail="sort_by и order должны быть указаны вместе")
    

    return result