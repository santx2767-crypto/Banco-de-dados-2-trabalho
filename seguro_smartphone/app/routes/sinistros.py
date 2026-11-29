
from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from app.database.session import get_db

from app.models.apolice import Apolice
from app.models.aparelho_segurado import AparelhoSegurado
from app.models.modelo_aparelho import ModeloAparelho
from app.models.plano_seguro import PlanoSeguro
from app.models.plano_cobertura import PlanoCobertura
from app.models.assistencia_tecnica import AssistenciaTecnica
from app.models.sinistro import Sinistro

from datetime import datetime
from decimal import Decimal

from fastapi import HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import text


router = APIRouter(
    prefix="/sinistros",
    tags=["Sinistros"]
)
class SinistroCreate(BaseModel):
    cd_apolice: int
    cd_cobertura: int
    cd_assistencia: int | None = None
    dt_ocorrencia: datetime
    ds_relato_ocorrencia: str = Field(min_length=1, max_length=1000)
    vl_prejuizo_estimado: Decimal = Field(gt=0)

@router.get("/opcoes")
def listar_opcoes_sinistro(db: Session = Depends(get_db)):

    consulta_apolices = (
        select(Apolice)
        .where(Apolice.st_apolice == 1)
        .options(
            joinedload(Apolice.cliente),
            joinedload(Apolice.aparelho)
                .joinedload(AparelhoSegurado.modelo)
                .joinedload(ModeloAparelho.fabricante),
            joinedload(Apolice.plano)
                .joinedload(PlanoSeguro.coberturas)
                .joinedload(PlanoCobertura.cobertura)
        )
        .order_by(Apolice.cd_apolice)
    )
    

    apolices = db.scalars(consulta_apolices).unique().all()

    consulta_assistencias = (
    select(AssistenciaTecnica)
    .where(AssistenciaTecnica.fl_ativa == True)
    .order_by(AssistenciaTecnica.nm_razao_social)
)
    

    assistencias = db.scalars(consulta_assistencias).all()

    resultado_apolices = []

    for apolice in apolices:

        aparelho = apolice.aparelho
        modelo = aparelho.modelo
        fabricante = modelo.fabricante
        plano = apolice.plano

        coberturas = []

        for item in plano.coberturas:
            cobertura = item.cobertura

            coberturas.append({
                "cd_cobertura": cobertura.cd_cobertura,
                "nm_cobertura": cobertura.nm_cobertura,
                "ds_cobertura": cobertura.ds_cobertura,
                "vl_limite_indenizacao": float(
                    item.vl_limite_indenizacao
                )
            })

        resultado_apolices.append({
            "cd_apolice": apolice.cd_apolice,
            "cd_cliente": apolice.cd_cliente,
            "nm_cliente": apolice.cliente.nm_cliente,
            "cd_aparelho": apolice.cd_aparelho,
            "nm_fabricante": fabricante.nm_fabricante,
            "nm_modelo": modelo.nm_modelo,
            "cd_plano": apolice.cd_plano,
            "nm_plano": plano.nm_plano,
            "pc_franquia": float(plano.pc_franquia),
            "vl_mercado_referencia": float(
                modelo.vl_mercado_referencia
            ),
            "dt_inicio_vigencia": apolice.dt_inicio_vigencia.isoformat(),
            "dt_fim_vigencia": apolice.dt_fim_vigencia.isoformat(),
            "coberturas": coberturas
        })

    resultado_assistencias = [
        {
            "cd_assistencia": assistencia.cd_assistencia,
            "nm_razao_social": assistencia.nm_razao_social,
            "nr_telefone": assistencia.nr_telefone,
            "ds_cidade": assistencia.ds_cidade,
            "sg_uf": assistencia.sg_uf
        }
        for assistencia in assistencias
    ]

    return {
        "apolices": resultado_apolices,
        "assistencias": resultado_assistencias
    }
@router.post("/")
def cadastrar_sinistro(
    dados: SinistroCreate,
    db: Session = Depends(get_db)
):
    try:
        resultado = db.execute(
            text("""
                EXEC dbo.sp_registrar_sinistro
                    @cd_apolice = :cd_apolice,
                    @cd_cobertura = :cd_cobertura,
                    @cd_assistencia = :cd_assistencia,
                    @dt_ocorrencia = :dt_ocorrencia,
                    @ds_relato_ocorrencia = :ds_relato_ocorrencia,
                    @vl_prejuizo_estimado = :vl_prejuizo_estimado
            """),
            {
                "cd_apolice": dados.cd_apolice,
                "cd_cobertura": dados.cd_cobertura,
                "cd_assistencia": dados.cd_assistencia,
                "dt_ocorrencia": dados.dt_ocorrencia,
                "ds_relato_ocorrencia": dados.ds_relato_ocorrencia,
                "vl_prejuizo_estimado": dados.vl_prejuizo_estimado
            }
        )

        cd_sinistro = resultado.scalar_one()

        db.commit()

        return {
            "mensagem": "Sinistro registrado com sucesso!",
            "cd_sinistro": cd_sinistro
        }

    except Exception as erro:
        db.rollback()

        raise HTTPException(
            status_code=400,
            detail=str(getattr(erro, "orig", erro))
        )

@router.get("/")
def listar_sinistros(db: Session = Depends(get_db)):

    consulta = (
        select(Sinistro)
        .options(
            joinedload(Sinistro.apolice)
                .joinedload(Apolice.cliente),

            joinedload(Sinistro.apolice)
                .joinedload(Apolice.aparelho)
                .joinedload(AparelhoSegurado.modelo)
                .joinedload(ModeloAparelho.fabricante),

            joinedload(Sinistro.apolice)
                .joinedload(Apolice.plano),

            joinedload(Sinistro.cobertura),

            joinedload(Sinistro.assistencia)
        )
        .order_by(Sinistro.cd_sinistro.desc())
    )

    sinistros = db.scalars(consulta).unique().all()

    resultado = []

    for sinistro in sinistros:
        apolice = sinistro.apolice
        aparelho = apolice.aparelho
        modelo = aparelho.modelo
        fabricante = modelo.fabricante

        resultado.append({
            "cd_sinistro": sinistro.cd_sinistro,
            "cd_apolice": apolice.cd_apolice,
            "nm_cliente": apolice.cliente.nm_cliente,
            "nm_aparelho": f"{fabricante.nm_fabricante} {modelo.nm_modelo}",
            "nm_plano": apolice.plano.nm_plano,
            "nm_cobertura": sinistro.cobertura.nm_cobertura,
            "nm_assistencia": (
                sinistro.assistencia.nm_razao_social
                if sinistro.assistencia else None
            ),
            "dt_ocorrencia": sinistro.dt_ocorrencia.isoformat(),
            "dt_aviso": sinistro.dt_aviso.isoformat(),
            "ds_relato_ocorrencia": sinistro.ds_relato_ocorrencia,
            "vl_prejuizo_estimado": float(sinistro.vl_prejuizo_estimado),
            "vl_franquia_paga": float(sinistro.vl_franquia_paga),
            "st_sinistro": sinistro.st_sinistro
        })

    return resultado
