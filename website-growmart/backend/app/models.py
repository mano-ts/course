from __future__ import annotations

from datetime import datetime
from typing import Optional
from uuid import uuid4

from sqlmodel import Field, SQLModel, Relationship


def new_id(prefix: str) -> str:
    return f"{prefix}_{uuid4().hex[:12]}"


class User(SQLModel, table=True):
    id: str = Field(default_factory=lambda: new_id("usr"), primary_key=True, index=True)
    email: str = Field(index=True, unique=True)
    name: Optional[str] = None
    password_hash: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

    orders: list["Order"] = Relationship(back_populates="user")


class Product(SQLModel, table=True):
    id: str = Field(primary_key=True, index=True)
    name: str
    description: str
    price_cents: int
    image_url: Optional[str] = None
    category: str = Field(index=True)
    in_stock: bool = True


class Order(SQLModel, table=True):
    id: str = Field(default_factory=lambda: new_id("ord"), primary_key=True, index=True)
    status: str = Field(default="pending_payment", index=True)
    total_cents: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow, index=True)

    user_id: Optional[str] = Field(default=None, foreign_key="user.id", index=True)
    guest_name: str
    guest_email: str
    guest_phone: Optional[str] = None
    address_line1: str
    address_line2: Optional[str] = None
    city: str
    region: Optional[str] = None
    postal_code: Optional[str] = None
    notes: Optional[str] = None

    user: Optional[User] = Relationship(back_populates="orders")
    items: list["OrderItem"] = Relationship(back_populates="order")


class OrderItem(SQLModel, table=True):
    id: str = Field(default_factory=lambda: new_id("item"), primary_key=True, index=True)
    order_id: str = Field(foreign_key="order.id", index=True)
    product_id: str = Field(foreign_key="product.id", index=True)
    quantity: int
    unit_price_cents: int
    line_total_cents: int

    order: Order = Relationship(back_populates="items")

