from fastapi import FastAPI, Request
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles

from api.routes.system import router as system_router
from api.routes.memory import router as memory_router
from api.routes.genesis import router as genesis_router

app = FastAPI(
    title="RICCE Genesis",
    version="2.0.0"
)

# Templates HTML
templates = Jinja2Templates(directory="templates")

# Ficheiros estáticos (CSS, JS e imagens)
app.mount("/static", StaticFiles(directory="static"), name="static")

# Rotas da API
app.include_router(system_router)
app.include_router(memory_router)
app.include_router(genesis_router)


@app.get("/")
async def home(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "request": request
        }
    )
