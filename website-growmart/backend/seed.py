from sqlmodel import Session, select

from app.db import engine, init_db
from app.models import Product
from app.seed_data import SEED_PRODUCTS


def main():
    init_db()
    with Session(engine) as db:
        existing = db.exec(select(Product).limit(1)).first()
        if existing:
            print("Products already exist. Nothing to seed.")
            return
        for p in SEED_PRODUCTS:
            db.add(p)
        db.commit()
        print(f"Seeded {len(SEED_PRODUCTS)} products.")


if __name__ == "__main__":
    main()

