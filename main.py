from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from routes.user import router as user
from routes.books import router as books_router
from routes.cart import router as cart_router
from routes.profile import router as profile
from routes.admin import router as admin_router
# from routes.ai import router as ai_router  # Temporarily commented out


app = FastAPI()
app.mount("/static", StaticFiles(directory="static"), name="static")
app.include_router(user)
app.include_router(books_router)
app.include_router(cart_router)
app.include_router(profile)
app.include_router(admin_router)
# app.include_router(ai_router)  # Temporarily commented out
