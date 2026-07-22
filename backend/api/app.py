from fastapi import FastAPI
from api.routes.system import router as system_router

app = FastAPI(
    title="RICCE Genesis",
    version="0.3.0"
)

app.include_router(system_router)

@app.get("/")
def root():
    return {
        "project": "RICCE Genesis",
        "status": "online"
    }