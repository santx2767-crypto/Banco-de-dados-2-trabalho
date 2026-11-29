from fastapi import FastAPI, HTTPException
from sqlalchemy import text

from app.database.connection import engine
from app.routes.cliente import router as cliente_router
from app.routes.sinistros import router as sinistros_router

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="SeguroSmartphone API",
    description="API para gerenciamento do sistema de seguros de smartphones.",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(cliente_router)
app.include_router(sinistros_router)


@app.get("/")
def inicio():
    return {
        "mensagem": "API SeguroSmartphone funcionando!",
        "status": "online"
    }


@app.get("/health")
def verificar_conexao():
    try:
        with engine.connect() as connection:
            resultado = connection.execute(
                text("""
                    SELECT
                        @@SERVERNAME AS servidor,
                        DB_NAME() AS banco
                """)
            ).mappings().one()

            return {
                "status": "conectado",
                "servidor": resultado["servidor"],
                "banco": resultado["banco"]
            }

    except Exception as erro:
        raise HTTPException(
            status_code=503,
            detail=f"Erro na conexão com o banco: {str(erro)}"
        )
