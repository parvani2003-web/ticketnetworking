# from fastapi import FastAPI
# from .db.session import Base, engine
# from .api import routes_auth, routes_tickets
# from .models import user as user_model
# from .models import ticket as ticket_model

# from fastapi import FastAPI
# from .api import routes_auth, routes_tickets

# app = FastAPI()

# app.include_router(routes_auth.router)
# app.include_router(routes_tickets.router)
# # 
# # create tables
# Base.metadata.create_all(bind=engine)

# app = FastAPI(title="Network Ticketing App - Backend (Sprint 1)")

# app.include_router(routes_auth.router)
# app.include_router(routes_tickets.router)

# @app.get("/")
# def health():
#     return {"status": "ok", "app": "network_ticketing_backend"}

# from fastapi.middleware.cors import CORSMiddleware

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:5173"],  # or "*" for testing
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .db.session import Base, engine
from .api import routes_auth, routes_tickets
from .models import user as user_model
from .models import ticket as ticket_model

# ✅ Create app once only
app = FastAPI(title="Network Ticketing App - Backend (Sprint 1)")

# ✅ CORS middleware (must be added BEFORE routers)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Include routers
app.include_router(routes_auth.router)
app.include_router(routes_tickets.router)

# ✅ Create DB tables
Base.metadata.create_all(bind=engine)

@app.get("/")
def health():
    return {"status": "ok", "app": "network_ticketing_backend"}
