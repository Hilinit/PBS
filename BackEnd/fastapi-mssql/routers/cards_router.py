# cards_router.py
 
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from db import get_db
from schemas import CardIn
from auth import get_current_user_id
import crud
 
router = APIRouter(prefix="/cards", tags=["cards"])
 
def card_out(c):
    return {
        "id":         c.Id,
        "cardNumber": c.CardNumber,
        "cardHolder": c.CardHolder,
        "expiryDate": c.ExpiryDate,
        "bankName":   c.BankName or "",
        "color":      "from-green-400 to-emerald-600",
    }
 
@router.get("/")
def get_all(user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    return [card_out(c) for c in crud.get_cards(db, user_id)]
 
@router.post("/", status_code=201)
def add(data: CardIn, user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    return card_out(crud.create_card(db, user_id, data))
 
@router.delete("/{card_id}")
def delete(card_id: int, user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    if not crud.delete_card(db, card_id, user_id): raise HTTPException(404, "Not found")
    return {"ok": True}
 