#profile_router.py
 
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from db import get_db
from schemas import ProfileIn
from auth import get_current_user_id
import crud


 
router = APIRouter(prefix="/profile", tags=["profile"])
 
def user_out(u):
    return {
       "id":        u.Id,
        "firstName": u.firstName,
        "lastName":  u.lastName,
        "email":     u.Email,
        "profession": u.Profession or "",
        "avatar":     u.Avatar,
    }
 
@router.get("/")
def get_profile(user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    user = crud.get_user_by_id(db, user_id)
   
    if not user: raise HTTPException(404, "User not found")
    return user_out(user)
 
@router.put("/")
def update_profile(data: ProfileIn, user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    user = crud.get_user_by_id(db, user_id)
    if not user: raise HTTPException(404, "User not found")
   
    first = data.firstName if data.firstName is not None else user.firstName
    last  = data.lastName  if data.lastName  is not None else user.lastName
    
    user.FullName = f"{first} {last}".strip()
    if data.email: user.Email = data.email
    if data.profession is not None: user.Profession = data.profession
    if data.avatar     is not None: user.Avatar     = data.avatar
    
   
    db.commit(); db.refresh(user)
    return user_out(user)