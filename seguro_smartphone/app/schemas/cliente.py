
from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field


class ClienteCreate(BaseModel):
    nm_cliente: str = Field(min_length=1, max_length=100)
    nr_cpf: str = Field(pattern=r"^\d{11}$")
    ds_email: str = Field(min_length=1, max_length=100)
    nr_telefone: str = Field(min_length=1, max_length=15)
    dt_nascimento: date


class ClienteUpdate(BaseModel):
    nm_cliente: str = Field(min_length=1, max_length=100)
    nr_cpf: str = Field(pattern=r"^\d{11}$")
    ds_email: str = Field(min_length=1, max_length=100)
    nr_telefone: str = Field(min_length=1, max_length=15)
    dt_nascimento: date


class ClienteResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    cd_cliente: int
    nm_cliente: str
    nr_cpf: str
    ds_email: str
    nr_telefone: str
    dt_nascimento: date
    dt_cadastro: datetime
