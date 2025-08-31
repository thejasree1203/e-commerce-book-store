from fastapi import APIRouter, Body
from pymongo import MongoClient
from datetime import datetime

router = APIRouter()
# Use the MongoDB Atlas connection string
client = MongoClient("mongodb+srv://lasyavasantha721:Master%40733@cluster0.ljn8wrd.mongodb.net/myblog?retryWrites=true&w=majority")
db = client["myblog"]
cart_collection = db["cart"]

@router.post("/cart/add")
def add_to_cart(data: dict = Body(...)):
    data["created_at"] = datetime.utcnow()
    cart_collection.insert_one(data)
    return {"message": "Book added to cart successfully"}

@router.get("/cart/{user_id}")
def get_user_cart(user_id: str):
    cart = list(cart_collection.find({"user_id": user_id}, {"_id": 0}))
    return {"cart": cart}
