from fastapi import APIRouter
from pymongo import MongoClient

router = APIRouter()
# Use the MongoDB Atlas connection string
client = MongoClient("mongodb+srv://lasyavasantha721:Master%40733@cluster0.ljn8wrd.mongodb.net/myblog?retryWrites=true&w=majority")
db = client["myblog"]
books_collection = db["books"]

@router.get("/books")
def get_all_books():
    return {"books": list(books_collection.find({}, {"_id": 0}))}

@router.get("/books/{category}")
def get_books_by_category(category: str):
    return {"books": list(books_collection.find({"category": category}, {"_id": 0}))}
