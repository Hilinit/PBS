# transactions_router.py
 
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from db import get_db
from schemas import TxIn
from auth import get_current_user_id
import crud
 
router = APIRouter(tags=["transactions"])
 
def tx_out(tx, cat_name):
    return {
        "id":       tx.Id,
        "category": cat_name,
        "note":     tx.Description or "",
        "amount":   float(tx.Amount) if tx.Type == 'income' else -float(tx.Amount),
        "date":     tx.Date.strftime('%Y-%m-%d') if tx.Date else "",
    }
 
@router.get("/transactions/stats")
def get_stats(user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    return crud.get_stats(db, user_id)
 
@router.get("/categories")
def get_categories(db: Session = Depends(get_db)):
    return [{"id": c.Id, "name": c.Name, "type": c.Type} for c in crud.get_categories(db)]
 
@router.get("/transactions")
def get_all(user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    return [tx_out(tx, name) for tx, name in crud.get_transactions(db, user_id)]
 
@router.post("/transactions", status_code=201)
def add(data: TxIn, user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    cat = crud.get_category_by_name(db, data.category) or crud.get_category_by_name(db, 'Other')
    if not cat: raise HTTPException(404, "Category not found")
    tx = crud.create_transaction(db, user_id, data, cat.Id)
    return tx_out(tx, cat.Name)
 
@router.delete("/transactions/{tx_id}")
def delete(tx_id: int, user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    if not crud.delete_transaction(db, tx_id, user_id): raise HTTPException(404, "Not found")
    return {"ok": True}

