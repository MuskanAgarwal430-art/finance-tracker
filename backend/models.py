from typing import Optional
from sqlmodel import Field, SQLModel


class Transaction(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    type: str  # "income" or "expense"
    amount: float
    category: str
    date: str  # ISO format: YYYY-MM-DD
    note: Optional[str] = None
