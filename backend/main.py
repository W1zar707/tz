from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from core.urls import router as core_router
from users.urls import router as users_router
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from users.models import User
from users.utils import hash_password


app = FastAPI()
app.include_router(core_router)
app.include_router(users_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # адрес реакт приложения
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"hello": "world"}

@app.on_event("startup")
async def startup():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSession(engine) as session:
        result = await session.execute(select(User).where(User.login == "admin"))
        admin_exists = result.scalar_one_or_none()
        
        if not admin_exists:
            new_admin = User(login="admin", password=hash_password('admin'))
            session.add(new_admin)
            await session.commit()