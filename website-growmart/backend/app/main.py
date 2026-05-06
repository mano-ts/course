from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select

from app.db import init_db
from app.deps import get_db, get_current_user, require_user
from app.models import Order, OrderItem, Product, User
from app.schemas import (
    AuthLoginIn,
    AuthRegisterIn,
    OrderCreateIn,
    OrderListOut,
    OrderOut,
    ProductListOut,
    ProductOut,
    TokenOut,
)
from app.security import create_access_token, hash_password, verify_password
from app.seed_data import SEED_PRODUCTS

app = FastAPI(title="GrowMart API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    init_db()


def ensure_seed_products(db: Session) -> None:
    existing = db.exec(select(Product).limit(1)).first()
    if existing:
        return
    for p in SEED_PRODUCTS:
        db.add(p)
    db.commit()


@app.get("/products", response_model=ProductListOut)
def list_products(
    q: str | None = None,
    category: str | None = None,
    db: Session = Depends(get_db),
):
    ensure_seed_products(db)

    stmt = select(Product)
    if category:
        stmt = stmt.where(Product.category.ilike(f"%{category}%"))
    if q:
        like = f"%{q}%"
        stmt = stmt.where((Product.name.ilike(like)) | (Product.description.ilike(like)) | (Product.category.ilike(like)))
    items = db.exec(stmt).all()
    return {"items": [ProductOut.model_validate(i) for i in items]}


@app.get("/products/{product_id}", response_model=ProductOut)
def get_product(product_id: str, db: Session = Depends(get_db)):
    ensure_seed_products(db)
    p = db.exec(select(Product).where(Product.id == product_id)).first()
    if not p:
        raise HTTPException(status_code=404, detail="Product not found")
    return ProductOut.model_validate(p)


@app.post("/auth/register", response_model=TokenOut)
def register(body: AuthRegisterIn, db: Session = Depends(get_db)):
    existing = db.exec(select(User).where(User.email == body.email)).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    user = User(email=body.email, name=body.name, password_hash=hash_password(body.password))
    db.add(user)
    db.commit()
    db.refresh(user)
    return {"access_token": create_access_token(sub=user.id, email=user.email)}


@app.post("/auth/login", response_model=TokenOut)
def login(body: AuthLoginIn, db: Session = Depends(get_db)):
    user = db.exec(select(User).where(User.email == body.email)).first()
    if not user or not verify_password(body.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    return {"access_token": create_access_token(sub=user.id, email=user.email)}


@app.get("/me")
def me(user: User | None = Depends(get_current_user)):
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return {"id": user.id, "email": user.email, "name": user.name}


@app.post("/orders", response_model=OrderOut)
def create_order(
    body: OrderCreateIn,
    db: Session = Depends(get_db),
    user: User | None = Depends(get_current_user),
):
    ensure_seed_products(db)

    product_ids = [i.product_id for i in body.items]
    products = db.exec(select(Product).where(Product.id.in_(product_ids))).all()
    by_id = {p.id: p for p in products}

    missing = [pid for pid in product_ids if pid not in by_id]
    if missing:
        raise HTTPException(status_code=400, detail=f"Unknown products: {', '.join(missing)}")

    total = 0
    order = Order(
        user_id=user.id if user else None,
        guest_name=body.guest.name,
        guest_email=body.guest.email,
        guest_phone=body.guest.phone,
        address_line1=body.guest.address_line1,
        address_line2=body.guest.address_line2,
        city=body.guest.city,
        region=body.guest.region,
        postal_code=body.guest.postal_code,
        notes=body.guest.notes,
    )
    db.add(order)
    db.commit()
    db.refresh(order)

    for item in body.items:
        p = by_id[item.product_id]
        unit = int(p.price_cents)
        line_total = unit * int(item.quantity)
        total += line_total
        db.add(
            OrderItem(
                order_id=order.id,
                product_id=p.id,
                quantity=int(item.quantity),
                unit_price_cents=unit,
                line_total_cents=line_total,
            )
        )

    order.total_cents = total
    db.add(order)
    db.commit()
    db.refresh(order)
    return OrderOut(id=order.id, status=order.status, total_cents=order.total_cents, created_at=order.created_at)


@app.get("/orders/me", response_model=OrderListOut)
def my_orders(user: User = Depends(require_user), db: Session = Depends(get_db)):
    stmt = select(Order).where(Order.user_id == user.id).order_by(Order.created_at.desc())
    items = db.exec(stmt).all()
    return {"items": [OrderOut(id=o.id, status=o.status, total_cents=o.total_cents, created_at=o.created_at) for o in items]}

