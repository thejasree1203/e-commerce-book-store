from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class BookCreate(BaseModel):
    title: str
    author: str
    price: str
    publication_year: int
    category: str

class BookOut(BaseModel):
    id: str = Field(alias="_id")
    title: str
    author: str
    price: str
    publication_year: int
    category: str

    class Config:
        validate_by_name = True
        json_encoders = {datetime: lambda dt: dt.isoformat()}

class CartItem(BaseModel):
    user_id: str
    book_title: str
    book_author: str
    book_price: str
    book_category: str
    created_at: datetime

    class Config:
        validate_by_name = True
        json_encoders = {datetime: lambda dt: dt.isoformat()}

