from fastapi import FastAPI

from app.api.router import api_router


def create_app() -> FastAPI:
    application = FastAPI(
        title="NSA API",
        version="0.1.0",
        description="API do Núcleo de Serviços Acadêmicos — fundação técnica.",
    )
    application.include_router(api_router, prefix="/api/v1")
    return application


app = create_app()
