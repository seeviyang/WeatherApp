from pydantic import BaseModel, Field
from typing import Optional
from bson import ObjectId

class PyObjectId(str):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        return str(v)

class FavoriteIn(BaseModel):
    city: str = Field(..., example="London")

class FavoriteOut(BaseModel):
    id: Optional[PyObjectId]
    city: str

    class Config:
        orm_mode = True
