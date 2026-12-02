from pydantic import BaseModel, EmailStr, Field
from datetime import date
from typing import Optional, List, Any


class DashboardLoginRequest(BaseModel):
    email: EmailStr
    password: str


class DashboardLoginResponse(BaseModel):
    access_token: str
    token_type: str
    user_name: str
    user_email: str
    role: str
    business_name: str


class ExpenseCreate(BaseModel):
    category: str
    title: str = Field(..., min_length=2, max_length=160)
    amount: float = Field(..., gt=0)
    expense_date: Optional[date] = None
    notes: Optional[str] = None


class ExpenseResponse(BaseModel):
    id: str
    category: str
    title: str
    amount: float
    expense_date: str
    notes: Optional[str]


class InvestmentUpdateRequest(BaseModel):
    estimated_investment: float = Field(..., ge=0)
    investment_label: Optional[str] = "Monthly Operating Investment"


class InvestmentResponse(BaseModel):
    estimated_investment: float
    investment_label: str


class ExpenseCategorySummary(BaseModel):
    category: str
    total: float
    percentage: float


class FeedbackCreate(BaseModel):
    module: str = "hotel"
    guest_name: str
    rating: int = Field(default=5, ge=1, le=5)
    comment: str


class FeedbackResponse(BaseModel):
    id: str
    module: str
    guest_name: str
    rating: int
    comment: str
    created_at: str


class DashboardOverviewResponse(BaseModel):
    hotel_revenue: float
    restaurant_revenue: float
    room_service_revenue: float
    total_revenue: float
    total_expenses: float
    estimated_net_profit: float
    estimated_investment: float
    investment_label: str
    profit_margin_pct: float
    investment_recovery_pct: float
    net_vs_investment: float
    commission_saved: float

    total_rooms_inventory: int
    occupied_rooms: int
    occupancy_rate: float
    total_bookings: int
    group_banquet_count: int
    total_restaurant_orders: int
    pending_kitchen_orders: int
    pending_room_service: int
    scheduled_callbacks: int

    total_ai_requests: int
    average_rating: float
    total_reviews: int

    expense_breakdown: List[ExpenseCategorySummary]
    expenses: List[ExpenseResponse]
    feedbacks: List[FeedbackResponse]
    recent_bookings: List[Any]
    recent_orders: List[Any]
    recent_room_service: List[Any]
    recent_callbacks: List[Any]
