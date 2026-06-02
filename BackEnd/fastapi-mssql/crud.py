from sqlalchemy import func
from sqlalchemy.orm import Session
from models import User, Category, Transaction, Card
from schemas import RegisterIn, TxIn, CardIn
from auth import hash_password
from datetime import datetime


# ---------------- USER ----------------

def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.Email == email).first()

def get_user_by_id(db: Session, user_id: int):
    return db.query(User).filter(User.Id == user_id).first()

def create_user(db: Session, data: RegisterIn):
    user = User(
        firstName=data.firstName,
        lastName=data.lastName,
        Email=data.email,
        PasswordHash=hash_password(data.password),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

def user_to_dict(user: User):
    return {
        "id": user.Id,
        "firstName": user.firstName,
        "lastName": user.lastName,
        "email": user.Email,
    }

# ---------------- CATEGORY ----------------

def get_categories(db: Session):
    return db.query(Category).all()

def get_category_by_name(db: Session, name: str):
    return db.query(Category).filter(
        func.lower(Category.Name) == name.lower()
    ).first()

# ---------------- TRANSACTIONS ----------------

def get_transactions(db: Session, user_id: int):
    return (
        db.query(Transaction, Category.Name)
        .join(Category, Transaction.CategoryId == Category.Id)
        .filter(Transaction.UserId == user_id)
        .order_by(Transaction.Id.desc())
        .all()
    )

def create_transaction(db: Session, user_id: int, data: TxIn, category_id: int):
    tx = Transaction(
        UserId=user_id,
        CategoryId=category_id,
        Amount=abs(data.amount),
        Type="income" if data.amount > 0 else "expense",
        Description=data.note,
        Date=data.date,  
    )
    db.add(tx)
    db.commit()
    db.refresh(tx)
    return tx

def delete_transaction(db: Session, tx_id: int, user_id: int):
    tx = db.query(Transaction).filter(
        Transaction.Id == tx_id,
        Transaction.UserId == user_id
    ).first()

    if not tx:
        return False

    db.delete(tx)
    db.commit()
    return True

def get_stats(db: Session, user_id: int):
    income = db.query(func.sum(Transaction.Amount)).filter(
        Transaction.UserId == user_id,
        Transaction.Type == "income"
    ).scalar() or 0

    expense = db.query(func.sum(Transaction.Amount)).filter(
        Transaction.UserId == user_id,
        Transaction.Type == "expense"
    ).scalar() or 0

    return {
        "totalIncome": float(income),
        "totalExpense": float(expense),
        "balance": float(income) - float(expense)
    }

# ---------------- CARDS ----------------

def get_cards(db: Session, user_id: int):
    return db.query(Card).filter(Card.UserId == user_id).all()


def create_card(db: Session, user_id: int, data: CardIn):
    card = Card(
        UserId     = user_id,
        CardNumber = data.cardNumber,
        CardHolder = data.cardHolder,
        ExpiryDate = data.expiryDate,
        BankName   = data.bankName,
        Color      = data.color,
    )
    db.add(card)
    db.commit()
    db.refresh(card)
    return card


def delete_card(db: Session, card_id: int, user_id: int):
    card = db.query(Card).filter(
        Card.Id == card_id,
        Card.UserId == user_id
    ).first()

    if not card:
        return False

    db.delete(card)
    db.commit()
    return True

#-------------------------------------------------------


