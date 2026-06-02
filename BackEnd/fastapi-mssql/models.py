from sqlalchemy import Column, Integer, String, Numeric, DateTime, ForeignKey,Text,Unicode, UnicodeText
from sqlalchemy.sql import func
from db import Base

class User(Base):
    __tablename__ = "Users"

    Id           = Column(Integer, primary_key=True, index=True)
    firstName    = Column(UnicodeText(100), nullable=False)
    lastName     = Column(Unicode(100), nullable=False)
    Email        = Column(Unicode(100), unique=True,index=True, nullable=False)
    PasswordHash = Column(Unicode(255), nullable=False)
    Profession   = Column(String(100), default="")
    Avatar       = Column(String(255), nullable=True)
    CreatedAt    = Column(DateTime, server_default=func.getdate())


class Category(Base):
    __tablename__ = "Categories"

    Id   = Column(Integer, primary_key=True, index=True)
    Name = Column(Unicode(100), nullable=False)
    Type = Column(Unicode(10), nullable=False)


class Transaction(Base):
    __tablename__ = "Transactions"

    Id          = Column(Integer, primary_key=True, index=True)
    UserId      = Column(Integer, ForeignKey("Users.Id"), nullable=False)
    CategoryId  = Column(Integer, ForeignKey("Categories.Id"), nullable=False)
    Amount      = Column(Numeric(10, 2), nullable=False)
    Type        = Column(Unicode(10), nullable=False)
    Description = Column(Unicode(255), default="")
    Date        = Column(DateTime, server_default=func.getdate())


class Card(Base):
    __tablename__ = "Cards"

    Id         = Column(Integer, primary_key=True, index=True)
    UserId     = Column(Integer, ForeignKey("Users.Id"), nullable=False)
    CardNumber = Column(Unicode(20), nullable=False)
    CardHolder = Column(Unicode(100), nullable=False)
    ExpiryDate = Column(Unicode(10), nullable=False)
    BankName   = Column(Unicode(100), default="")
    Color      = Column(String(100), default="from-green-400 to-emerald-600")
    
