from fastapi import FastAPI

app = FastAPI(
    title="RICCE Genesis",
    version="0.1.0"
)

@app.get("/")
def root():
    return {
        "project": "RICCE Genesis",
        "status": "online",
        "message": "Bem-vindo ao RICCE Genesis"
    }