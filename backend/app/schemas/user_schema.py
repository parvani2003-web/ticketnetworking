
from pydantic import BaseModel, EmailStr
from typing import Optional
from enum import Enum

class UserRoleEnum(str, Enum):
    customer = "customer"
    agent = "agent"
    engineer = "engineer"
    manager = "manager"


class UserCreate(BaseModel):
    name: str
    email: str
    password: str
    role: UserRoleEnum
    contact_number: str
    location: str

class UserOut(BaseModel):
    user_id: int
    name: str
    email: EmailStr
    role: UserRoleEnum
    contact_number:str
    location: str

    # class Config:
    #     orm_mode = True
    class UserRead(BaseModel):
        ...
        model_config = {"from_attributes": True}
