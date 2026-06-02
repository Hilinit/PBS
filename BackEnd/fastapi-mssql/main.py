# main.py
# uvicorn main:app --reload
 
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
 
from db import Base, engine
from routers.auth_router         import router as auth_router
from routers.profile_router      import router as profile_router
from routers.transactions_router import router as tx_router
from routers.cards_router        import router as cards_router
 
app = FastAPI(title="PoorButSmart API", version="1.0")
 
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/static", StaticFiles(directory="static"), name="static")
 
app.include_router(auth_router)
app.include_router(profile_router)
app.include_router(tx_router)
app.include_router(cards_router)
 
 
@app.get("/")
def root():
    return {"status": "PoorButSmart API is running"}

from fastapi import UploadFile, File, Depends
from sqlalchemy.orm import Session
import shutil
import os
import uuid

from db import get_db
from models import User

# UPLOAD_DIR = "static/uploads"
# os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.post("/upload-avatar/{user_id}")
def upload_avatar(user_id: int, file: UploadFile = File(...), db: Session = Depends(get_db)):

    user = db.query(User).filter(User.Id == user_id).first()
    if not user:
        return {"error": "User not found"}

    UPLOAD_DIR = "static/uploads"
    os.makedirs(UPLOAD_DIR, exist_ok=True)

    ext = file.filename.split(".")[-1]
    filename = f"{uuid.uuid4()}.{ext}"
    file_path = os.path.join(UPLOAD_DIR, filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    user.Avatar = f"/static/uploads/{filename}"

    db.commit()
    db.refresh(user)

    return {"avatar_url": user.Avatar}




#--------------------------------------------------------------------

