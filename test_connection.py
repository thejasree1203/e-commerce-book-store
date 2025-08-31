import os
from pymongo import MongoClient

# Set the MongoDB URI directly
MONGO_URI = "mongodb+srv://lasyavasantha721:Master%40733@cluster0.ljn8wrd.mongodb.net/myblog?retryWrites=true&w=majority"

try:
    client = MongoClient(MONGO_URI)
    db = client["myblog"]
    
    # Test the connection
    db.command('ping')
    print("✅ MongoDB connection successful!")
    
    # Test the books collection
    books = list(db.books.find({}, {"_id": 0}).limit(3))
    print(f"✅ Found {len(books)} books in database")
    if books:
        print("Sample book:", books[0])
    
except Exception as e:
    print(f"❌ MongoDB connection failed: {e}")
finally:
    if 'client' in locals():
        client.close()

