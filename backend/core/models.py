from sqlalchemy.orm import Mapped, mapped_column
from database import Base
from sqlalchemy import String, Enum,DateTime
from datetime import datetime
from .enums import Status,Priority


class Application(Base):
    __tablename__ = "Applications"
    id: Mapped[int] = mapped_column(primary_key=True)
    title:Mapped[str] = mapped_column(String(120))
    description:Mapped[str] = mapped_column(String(1000))
    status:Mapped[Status] = mapped_column(Enum(Status), default=Status.new)
    priority:Mapped[Priority] = mapped_column(Enum(Priority), default=Priority.low)
    created_at: Mapped[datetime] = mapped_column(default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(default=datetime.utcnow, onupdate=datetime.utcnow)