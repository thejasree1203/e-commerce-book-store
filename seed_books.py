import json
from pymongo import MongoClient

# Use the MongoDB Atlas connection string from docker-compose
client = MongoClient("mongodb+srv://lasyavasantha721:Master%40733@cluster0.ljn8wrd.mongodb.net/myblog?retryWrites=true&w=majority")
db = client["myblog"]  # use the database name from docker-compose
books_collection = db["books"]

with open("sample_books.json", "r", encoding="utf-8") as f:
    book_data = json.load(f)

books_collection.delete_many({})

for category, books in book_data.items():
    for book in books:
        books_collection.insert_one({
            "title": book["name"],
            "author": book["author"],
            "price": book["price"],
            "publication_year": book["year"],
            "category": category
        })

print("✅ Books seeded successfully")
