from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import dataset, network, centrality, path, clusters

app = FastAPI(title="Airline Route Network Analysis API")

# 🔥 Enable CORS for all URLs
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],            # allows all domains
    allow_credentials=True,
    allow_methods=["*"],           # allows all HTTP methods (GET, POST, DELETE, PUT, etc.)
    allow_headers=["*"],           # allows all headers (Authorization, Content-Type, etc.)
)

# Routers
app.include_router(dataset.router)
app.include_router(network.router)
# app.include_router(centrality.router)
app.include_router(path.router)
# app.include_router(clusters.router)
