from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional
from datetime import date

ALLOWED_DOMAINS = [ "gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "icloud.com", "mail.ru", "protonmail.com", "yandex.com", "aol.com", "zoho.com",]

def find_suggestion(domain: str) -> str | None:
    for allowed in ALLOWED_DOMAINS:
        if domain[0] == allowed[0] or domain[:2] == allowed[:2]:
            return allowed
    return None

def check_email_domain(v: str) -> str:
    domain = v.split("@")[1].lower()
    if domain not in ALLOWED_DOMAINS:
        suggestion = find_suggestion(domain)
        if suggestion:
            raise ValueError(f"'{domain}' kimi yazılmış domen düzgün formatda deyil . '{suggestion}' nəzərdə tuturdunuz?")
        raise ValueError(f"'{domain}' domeninə icazə verilmir.")
    return v


class RegisterIn(BaseModel):
    firstName: str
    lastName:  str
    email:     EmailStr
    password:  str

    @field_validator("email")
    @classmethod
    def validate_email_domain(cls, v: str) -> str:
        return check_email_domain(v)


class LoginIn(BaseModel):
    email:    EmailStr
    password: str

    @field_validator("email")
    @classmethod
    def validate_email_domain(cls, v: str) -> str:
        return check_email_domain(v)


class ProfileIn(BaseModel):
    firstName:  Optional[str] = None
    lastName:   Optional[str] = None
    email:      Optional[str] = None
    profession: Optional[str] = None
    avatar:     Optional[str] = None


class TxIn(BaseModel):
    category: str
    note:     str = ""
    amount:   float
    date:     str


class CardIn(BaseModel):
    cardNumber: str
    cardHolder: str
    expiryDate: str
    bankName:   str = ""
    color:      str