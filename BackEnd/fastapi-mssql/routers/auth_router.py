# /auth_router.py
 
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from db import get_db
from schemas import RegisterIn, LoginIn
from auth import verify_password, create_token
import crud
 
router = APIRouter(prefix="/auth", tags=["auth"])
 
def user_out(u):
    
    return {
        "id":        u.Id,
        "firstName": u.firstName,
        "lastName":  u.lastName,
        "email":     u.Email,
    }
 
@router.post("/register", status_code=201)
def register(data: RegisterIn, db: Session = Depends(get_db)):
    if crud.get_user_by_email(db, data.email):
        raise HTTPException(400, detail="Email already registered")
    user = crud.create_user(db, data)
    return {"token": create_token(user.Id), "user": user_out(user)}
 
@router.post("/login")
def login(data: LoginIn, db: Session = Depends(get_db)):
    user = crud.get_user_by_email(db, data.email)
    if not user or not verify_password(data.password, user.PasswordHash):
        raise HTTPException(401, detail="Invalid email or password")
    return {"token": create_token(user.Id), "user": user_out(user)}