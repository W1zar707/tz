from pydantic import BaseModel
from .enums import *
from datetime import datetime
from pydantic import field_serializer

class ApplicationOut(BaseModel):
    id:int
    title:str
    description:str
    status: Status
    priority: Priority
    created_at:datetime
    updated_at:datetime

    @field_serializer("status")
    def serialize_status(self,value):
        return STATUS_LABELS[value]
    @field_serializer("priority")
    def serialize_priority(self, value):
        return PRIORITY_LABELS[value]
    

class PaginationApplicationOut(BaseModel):
    result: list[ApplicationOut]
    next_cursor: str | None

class ApplicationCreate(BaseModel):
    title:str
    description:str
    priority: Priority
    status: Status

class ApplicationUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    status: Status | None = None
    priority: Priority | None = None