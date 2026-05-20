import os
from contextlib import asynccontextmanager
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

import jwt
from passlib.context import CryptContext
from datetime import datetime, timedelta, timezone
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

import models
import schemas
from database import engine, Base, get_db, SessionLocal

# Create database tables (SQLite does this dynamically; MySQL requires the schema to exist)
try:
    Base.metadata.create_all(bind=engine)
except Exception as e:
    print(f"Error creating database tables on startup: {e}")

# Database Seeding Logic
def seed_database(db: Session):
    # Check if we already have restaurants in the database
    if db.query(models.Restaurant).count() > 0:
        return

    print("Seeding database with default restaurants and menus...")
    
    # Mock Restaurants Data matching landing profiles
    restaurants_data = [
        {
            "id": 1,
            "name": "The Burger Loft",
            "category": "Burgers & Fries",
            "rating": 4.8,
            "reviews": 120,
            "time": "15-25 min",
            "price": "$$",
            "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400",
            "is_promo": True,
            "discount": "Buy 1 Get 1 Free"
        },
        {
            "id": 2,
            "name": "Pizzeria Bella",
            "category": "Italian Pizza",
            "rating": 4.7,
            "reviews": 98,
            "time": "20-30 min",
            "price": "$$",
            "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400",
            "is_promo": False,
            "discount": None
        },
        {
            "id": 3,
            "name": "Golden Dragon Sushi",
            "category": "Japanese Sushi",
            "rating": 4.9,
            "reviews": 210,
            "time": "25-35 min",
            "price": "$$$",
            "image": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=400",
            "is_promo": True,
            "discount": "20% Off"
        },
        {
            "id": 4,
            "name": "Green & Lean Co.",
            "category": "Salads & Healthy",
            "rating": 4.6,
            "reviews": 84,
            "time": "10-20 min",
            "price": "$$",
            "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400",
            "is_promo": False,
            "discount": None
        },
        {
            "id": 5,
            "name": "Taco Fiesta",
            "category": "Mexican Street Food",
            "rating": 4.5,
            "reviews": 156,
            "time": "15-20 min",
            "price": "$",
            "image": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=400",
            "is_promo": True,
            "discount": "Free Drink"
        },
        {
            "id": 6,
            "name": "Le Parisien Bakery",
            "category": "French Desserts",
            "rating": 4.9,
            "reviews": 312,
            "time": "20-30 min",
            "price": "$$$",
            "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400",
            "is_promo": False,
            "discount": None
        }
    ]

    # Create Restaurants
    for r_data in restaurants_data:
        restaurant = models.Restaurant(**r_data)
        db.add(restaurant)
    
    db.commit()

    # Mock Menu Items
    menu_items_data = [
        # The Burger Loft (ID: 1)
        {"restaurant_id": 1, "name": "Classic Cheese Burger", "description": "Grilled Angus beef patty, cheddar cheese, lettuce, tomato, house burger sauce.", "price": 12.99, "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 1, "name": "Large Garlic Fries", "description": "Double fried crispy skin-on potatoes tossed in fresh minced garlic and parsley.", "price": 5.50, "image": "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 1, "name": "Truffle Swiss Burger", "description": "Angus beef, melted swiss cheese, sautéed wild mushrooms, rich white truffle aioli.", "price": 15.99, "image": "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 1, "name": "Diet Coke", "description": "Refreshing sugar-free soda served cold with a lime slice.", "price": 2.50, "image": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400"},

        # Pizzeria Bella (ID: 2)
        {"restaurant_id": 2, "name": "Truffle Mushroom Pizza", "description": "Creamy white base, mozzarella, roasted wild mushrooms, truffle oil glaze.", "price": 18.50, "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 2, "name": "Mozzarella Sticks", "description": "Crispy breaded mozzarella cheese sticks, served with house warm marinara.", "price": 8.99, "image": "https://images.unsplash.com/photo-1531749668029-2db88e4b76ce?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 2, "name": "Pepperoni Special Pizza", "description": "Crushed Italian tomatoes, fresh mozzarella, double spicy pepperoni, hot honey drizzle.", "price": 16.99, "image": "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 2, "name": "Tiramisu", "description": "Espresso-soaked ladyfingers, whipped mascarpone cream, dusted cocoa powder.", "price": 7.50, "image": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=400"},

        # Golden Dragon Sushi (ID: 3)
        {"restaurant_id": 3, "name": "Spicy Tuna Roll", "description": "Fresh tuna, spicy sriracha mayo, green onion, cucumber, wrapped in seasoned rice.", "price": 14.25, "image": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 3, "name": "Miso Soup", "description": "Traditional dashi broth with silken tofu, seaweed wakame, and scallions.", "price": 3.50, "image": "https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 3, "name": "Salmon Sashimi", "description": "6 pieces of sliced premium grade Atlantic salmon, served with fresh wasabi.", "price": 16.99, "image": "https://images.unsplash.com/photo-1534482421-64566f976cfa?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 3, "name": "Gyoza Dumplings", "description": "Pan-seared chicken and cabbage dumplings, sesame soy dipping sauce.", "price": 7.99, "image": "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=400"},

        # Green & Lean Co. (ID: 4)
        {"restaurant_id": 4, "name": "Avocado Quinoa Salad", "description": "Organic red quinoa, ripe Hass avocado, cherry tomatoes, cucumbers, honey-lemon vinaigrette.", "price": 13.50, "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 4, "name": "Green Detox Juice", "description": "Cold-pressed kale, spinach, green apple, cucumber, ginger, and lemon.", "price": 6.00, "image": "https://images.unsplash.com/photo-1610970881699-44a5587caaec?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 4, "name": "Grilled Chicken Wrap", "description": "Free-range chicken breast, spinach, feta cheese, hummus, in a whole wheat tortilla.", "price": 11.99, "image": "https://images.unsplash.com/photo-1626700051175-6518c4793fde?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 4, "name": "Acai Bowl", "description": "Blended organic acai berries, topped with toasted granola, chia, strawberries, and honey.", "price": 9.50, "image": "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=400"},

        # Taco Fiesta (ID: 5)
        {"restaurant_id": 5, "name": "Barbacoa Tacos (3x)", "description": "Slow-braised shredded beef, fresh cilantro, onions, lime, house-made corn tortillas.", "price": 11.99, "image": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 5, "name": "Chips & Fresh Guacamole", "description": "House-fried corn tortilla chips paired with fresh avocado guacamole, cilantro, and jalapeños.", "price": 6.50, "image": "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 5, "name": "Quesadilla Grande", "description": "Flour tortilla with melted Monterey Jack, grilled peppers, chicken breast, sour cream, and salsa.", "price": 10.99, "image": "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 5, "name": "Horchata", "description": "Traditional sweet rice milk flavored with cinnamon and vanilla, served iced.", "price": 3.50, "image": "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&q=80&w=400"},

        # Le Parisien Bakery (ID: 6)
        {"restaurant_id": 6, "name": "Chocolate Croissant", "description": "Buttery, flaky French puff pastry filled with premium semi-sweet dark chocolate.", "price": 4.50, "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 6, "name": "Strawberry Tartlet", "description": "Shortbread pastry crust, vanilla pastry cream, glazed fresh sweet strawberries.", "price": 6.50, "image": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 6, "name": "Macarons Box (6x)", "description": "Assorted fresh French macarons (raspberry, pistachio, chocolate, vanilla, lemon, caramel).", "price": 12.00, "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400"},
        {"restaurant_id": 6, "name": "Café au Lait", "description": "Freshly brewed French roast espresso combined with steamed whole milk.", "price": 3.75, "image": "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=400"}
    ]

    for m_data in menu_items_data:
        menu_item = models.MenuItem(**m_data)
        db.add(menu_item)
    
    db.commit()
    print("Database seeding completed.")

# Lifespan context manager for startup operations
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Perform database check and seed data
    db = SessionLocal()
    try:
        seed_database(db)
    except Exception as e:
        print(f"Error seeding database on startup: {e}")
    finally:
        db.close()
    yield

app = FastAPI(title="BiteSwift Backend API", lifespan=lifespan)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- AUTHENTICATION & JWT SETUP ---
SECRET_KEY = "supersecretkey" # hardcoded for MVP
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 # 24 hours

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        user_email: str = payload.get("sub")
        if user_email is None:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    
    user = db.query(models.User).filter(models.User.email == user_email).first()
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    return user

# --- AUTH ENDPOINTS ---
@app.post("/api/auth/register", response_model=schemas.UserResponse, status_code=status.HTTP_201_CREATED)
def register_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = get_password_hash(user.password)
    new_user = models.User(
        name=user.name,
        email=user.email,
        hashed_password=hashed_password,
        role=user.role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.post("/api/auth/login", response_model=schemas.TokenResponse)
def login_user(login_req: schemas.LoginRequest, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == login_req.email).first()
    if not user or not verify_password(login_req.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    
    access_token = create_access_token(data={"sub": user.email, "role": user.role, "name": user.name})
    return {"access_token": access_token, "token_type": "bearer"}

# Root info endpoint
@app.get("/")
def read_root():
    return {"name": "BiteSwift API Backend", "status": "online"}

# GET /api/restaurants
@app.get("/api/restaurants", response_model=List[schemas.RestaurantResponse])
def get_restaurants(db: Session = Depends(get_db)):
    restaurants = db.query(models.Restaurant).all()
    return restaurants

# GET /api/restaurants/{id}
@app.get("/api/restaurants/{restaurant_id}", response_model=schemas.RestaurantResponse)
def get_restaurant(restaurant_id: int, db: Session = Depends(get_db)):
    restaurant = db.query(models.Restaurant).filter(models.Restaurant.id == restaurant_id).first()
    if not restaurant:
        raise HTTPException(status_code=404, detail="Restaurant not found")
    return restaurant

# GET /api/restaurants/{id}/menu
@app.get("/api/restaurants/{restaurant_id}/menu", response_model=List[schemas.MenuItemResponse])
def get_restaurant_menu(restaurant_id: int, db: Session = Depends(get_db)):
    # Verify restaurant exists first
    restaurant = db.query(models.Restaurant).filter(models.Restaurant.id == restaurant_id).first()
    if not restaurant:
        raise HTTPException(status_code=404, detail="Restaurant not found")
    
    menu_items = db.query(models.MenuItem).filter(models.MenuItem.restaurant_id == restaurant_id).all()
    return menu_items


# POST /api/menu
@app.post("/api/menu", response_model=schemas.MenuItemResponse, status_code=201)
def create_menu_item(item: schemas.MenuItemCreate, db: Session = Depends(get_db)):
    restaurant = db.query(models.Restaurant).filter(models.Restaurant.id == item.restaurant_id).first()
    if not restaurant:
        raise HTTPException(status_code=404, detail="Restaurant not found")
    db_item = models.MenuItem(**item.model_dump())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

# PUT /api/menu/{item_id}
@app.put("/api/menu/{item_id}", response_model=schemas.MenuItemResponse)
def update_menu_item(item_id: int, item_update: schemas.MenuItemUpdate, db: Session = Depends(get_db)):
    db_item = db.query(models.MenuItem).filter(models.MenuItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Menu item not found")
    
    update_data = item_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_item, key, value)
        
    db.commit()
    db.refresh(db_item)
    return db_item

# DELETE /api/menu/{item_id}
@app.delete("/api/menu/{item_id}", status_code=204)
def delete_menu_item(item_id: int, db: Session = Depends(get_db)):
    db_item = db.query(models.MenuItem).filter(models.MenuItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Menu item not found")
    db.delete(db_item)
    db.commit()
    return None


# POST /api/orders - Submit Checkout details
@app.post("/api/orders", response_model=schemas.OrderResponse, status_code=201)
def create_order(order_data: schemas.OrderCreate, db: Session = Depends(get_db)):
    import datetime

    # Verify restaurant exists first
    restaurant = db.query(models.Restaurant).filter(models.Restaurant.id == order_data.restaurant_id).first()
    if not restaurant:
        raise HTTPException(status_code=404, detail="Restaurant not found")

    created_at_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    # Insert Order header
    db_order = models.Order(
        restaurant_id=order_data.restaurant_id,
        customer_name=order_data.customer_name,
        total_cost=order_data.total_cost,
        status="Placed",
        created_at=created_at_str
    )
    db.add(db_order)
    db.flush()  # Flush to generate order ID

    # Insert Order items snapshots
    for item in order_data.items:
        db_item = models.OrderItem(
            order_id=db_order.id,
            menu_item_id=item.menu_item_id,
            name=item.name,
            price=item.price,
            quantity=item.quantity
        )
        db.add(db_item)

    try:
        db.commit()
        db.refresh(db_order)
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Database transaction failed: {str(e)}")

    return db_order

# GET /api/restaurants/{restaurant_id}/orders
@app.get("/api/restaurants/{restaurant_id}/orders", response_model=List[schemas.OrderResponse])
def get_restaurant_orders(restaurant_id: int, db: Session = Depends(get_db)):
    restaurant = db.query(models.Restaurant).filter(models.Restaurant.id == restaurant_id).first()
    if not restaurant:
        raise HTTPException(status_code=404, detail="Restaurant not found")
    
    orders = db.query(models.Order).filter(models.Order.restaurant_id == restaurant_id).order_by(models.Order.id.desc()).all()
    return orders

# PATCH /api/orders/{order_id}/status
@app.patch("/api/orders/{order_id}/status", response_model=schemas.OrderResponse)
def update_order_status(order_id: int, status_update: schemas.OrderStatusUpdate, db: Session = Depends(get_db)):
    db_order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not db_order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    db_order.status = status_update.status
    db.commit()
    db.refresh(db_order)
    return db_order

# GET /api/orders/{order_id}
@app.get("/api/orders/{order_id}", response_model=schemas.OrderResponse)
def get_single_order(order_id: int, db: Session = Depends(get_db)):
    db_order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not db_order:
        raise HTTPException(status_code=404, detail="Order not found")
    return db_order
