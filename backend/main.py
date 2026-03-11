from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select
from typing import Optional
from pydantic import BaseModel

from database import create_db, get_session
from models import Transaction

app = FastAPI(title="Finance Tracker API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    create_db()


class TransactionCreate(BaseModel):
    type: str
    amount: float
    category: str
    date: str
    note: Optional[str] = None


@app.get("/transactions")
def get_transactions(month: Optional[str] = None, session: Session = Depends(get_session)):
    """Get all transactions, optionally filtered by month (YYYY-MM)."""
    statement = select(Transaction).order_by(Transaction.date.desc())
    transactions = session.exec(statement).all()
    if month:
        transactions = [t for t in transactions if t.date.startswith(month)]
    return transactions


@app.post("/transactions", status_code=201)
def create_transaction(data: TransactionCreate, session: Session = Depends(get_session)):
    if data.amount <= 0:
        raise HTTPException(status_code=422, detail="Amount must be greater than 0")
    if data.type not in ("income", "expense"):
        raise HTTPException(status_code=422, detail="Type must be 'income' or 'expense'")

    transaction = Transaction(**data.model_dump())
    session.add(transaction)
    session.commit()
    session.refresh(transaction)
    return transaction


@app.delete("/transactions/{transaction_id}", status_code=204)
def delete_transaction(transaction_id: int, session: Session = Depends(get_session)):
    transaction = session.get(Transaction, transaction_id)
    if not transaction:
        raise HTTPException(status_code=404, detail="Transaction not found")
    session.delete(transaction)
    session.commit()


@app.get("/summary")
def get_summary(month: Optional[str] = None, session: Session = Depends(get_session)):
    """Return income, expense totals and per-category breakdown."""
    statement = select(Transaction)
    transactions = session.exec(statement).all()
    if month:
        transactions = [t for t in transactions if t.date.startswith(month)]

    total_income = sum(t.amount for t in transactions if t.type == "income")
    total_expense = sum(t.amount for t in transactions if t.type == "expense")

    breakdown: dict = {}
    for t in transactions:
        if t.category not in breakdown:
            breakdown[t.category] = {"income": 0.0, "expense": 0.0}
        breakdown[t.category][t.type] += t.amount

    return {
        "total_income": total_income,
        "total_expense": total_expense,
        "net_balance": total_income - total_expense,
        "breakdown": breakdown,
    }
