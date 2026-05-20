from pydantic import BaseModel, ConfigDict
from typing import List, Optional

class MenuItemBase(BaseModel):
    name: str
    description: str
    price: float
    image: str

class MenuItemResponse(MenuItemBase):
    id: int
    restaurant_id: int

    model_config = ConfigDict(from_attributes=True)

class MenuItemCreate(MenuItemBase):
    restaurant_id: int

class MenuItemUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    image: Optional[str] = None

class RestaurantBase(BaseModel):
    name: str
    category: str
    rating: float
    reviews: int
    time: str
    price: str
    image: str
    is_promo: bool
    discount: Optional[str] = None

class RestaurantResponse(RestaurantBase):
    id: int

    model_config = ConfigDict(from_attributes=True)

class RestaurantDetailResponse(RestaurantResponse):
    menu_items: List[MenuItemResponse] = []

    model_config = ConfigDict(from_attributes=True)


class OrderItemCreate(BaseModel):
    menu_item_id: int
    name: str
    price: float
    quantity: int


class OrderCreate(BaseModel):
    restaurant_id: int
    customer_name: str
    total_cost: float
    items: List[OrderItemCreate]


class OrderItemResponse(OrderItemCreate):
    id: int
    order_id: int

    model_config = ConfigDict(from_attributes=True)


class OrderResponse(BaseModel):
    id: int
    restaurant_id: int
    customer_name: str
    total_cost: float
    status: str
    created_at: str
    items: List[OrderItemResponse]

    model_config = ConfigDict(from_attributes=True)

class OrderStatusUpdate(BaseModel):
    status: str

class UserCreate(BaseModel):
    name: str
    email: str
    password: str
    role: str

class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    role: str

    model_config = ConfigDict(from_attributes=True)

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"

class LoginRequest(BaseModel):
    email: str
    password: str
