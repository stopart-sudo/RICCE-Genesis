from fastapi import FastAPI, Request
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles

from api.routes.system import router as system_router
from api.routes.memory import router as memory_router
from api.routes.genesis import router as genesis_router
from api.routes.dialogue import router as dialogue_router

app = FastAPI(
    title="RICCE Genesis",
    version="2.0.0"
)

templates = Jinja2Templates(directory="templates")
app.mount("/static", StaticFiles(directory="static"), name="static")

app.include_router(system_router)
app.include_router(memory_router)
app.include_router(genesis_router)
app.include_router(dialogue_router)


@app.get("/")
async def home(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={"request": request}
    )
