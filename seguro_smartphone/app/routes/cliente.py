
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.cliente import Cliente
from app.schemas.cliente import ClienteCreate, ClienteResponse

from app.schemas.cliente import (
    ClienteCreate,
    ClienteUpdate,
    ClienteResponse
)


router = APIRouter(
    prefix="/clientes",
    tags=["Clientes"]
)


# LISTAR CLIENTES
@router.get("/", response_model=list[ClienteResponse])
def listar_clientes(db: Session = Depends(get_db)):
    clientes = db.scalars(
        select(Cliente).order_by(Cliente.cd_cliente)
    ).all()

    return clientes


# CADASTRAR CLIENTE
@router.post(
    "/",
    response_model=ClienteResponse,
    status_code=status.HTTP_201_CREATED
)
def cadastrar_cliente(
    dados: ClienteCreate,
    db: Session = Depends(get_db)
):
    cliente = Cliente(**dados.model_dump())

    try:
        db.add(cliente)
        db.commit()
        db.refresh(cliente)

        return cliente

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Este CPF já está cadastrado."
        )

#Buscar cliente
@router.get("/{id}", response_model=ClienteResponse)
def buscar_cliente(id: int, db: Session = Depends(get_db)):
    cliente = db.get(Cliente, id)

    if cliente is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cliente não encontrado."
        )

#atualizar cliente
    return cliente
@router.put("/{id}", response_model=ClienteResponse)
def atualizar_cliente(
    id: int,
    dados: ClienteUpdate,
    db: Session = Depends(get_db)
):
    cliente = db.get(Cliente, id)

    if cliente is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cliente não encontrado."
        )

    for campo, valor in dados.model_dump().items():
        setattr(cliente, campo, valor)

    try:
        db.commit()
        db.refresh(cliente)
        return cliente

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Este CPF já está cadastrado para outro cliente."
        )

#Delete Clientes
@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
def excluir_cliente(
    id: int,
    db: Session = Depends(get_db)
):
    cliente = db.get(Cliente, id)

    if cliente is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cliente não encontrado."
        )

    try:
        db.delete(cliente)
        db.commit()

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Não é possível excluir este cliente porque existem aparelhos ou apólices vinculados a ele."
        )