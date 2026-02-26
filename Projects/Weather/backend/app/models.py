from typing import Optional
from pydantic import BaseModel, Field

class Favorite(BaseModel):
    city: str = Field(...)
    _id: Optional[str] = None

    class Config:
        arbitrary_types_allowed = True
        orm_mode = True
