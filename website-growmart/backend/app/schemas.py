from __future__ import annotations

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, EmailStr, Field


class ProductOut(BaseModel):
    id: str
    name: str
    description: str
    price_cents: int
    image_url: Optional[str] = None
    category: str
    in_stock: bool


class ProductListOut(BaseModel):
    items: list[ProductOut]


class AuthRegisterIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6)
    name: Optional[str] = None


class AuthLoginIn(BaseModel):
    email: EmailStr
    password: str


class TokenOut(BaseModel):
    access_token: str


class GuestInfoIn(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    address_line1: str
    address_line2: Optional[str] = None
    city: str
    region: Optional[str] = None
    postal_code: Optional[str] = None
    notes: Optional[str] = None


class OrderItemIn(BaseModel):
    product_id: str
    quantity: int = Field(gt=0)


class OrderCreateIn(BaseModel):
    guest: GuestInfoIn
    items: list[OrderItemIn] = Field(min_length=1)


class OrderOut(BaseModel):
    id: str
    status: str
    total_cents: int
    created_at: datetime


class OrderListOut(BaseModel):
    items: list[OrderOut]

