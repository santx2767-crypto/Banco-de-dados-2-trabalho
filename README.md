# 🛡️ Protec Mobile — Sistema de Seguro para Smartphones

**Seu mundo conectado, protegido.**

Sistema de gerenciamento de seguros para smartphones, desenvolvido como projeto acadêmico da disciplina de Banco de Dados II, utilizando SQL Server, Python e React.

O sistema permite gerenciar clientes e acompanhar registros de sinistros relacionados aos aparelhos segurados, integrando uma aplicação web a um banco de dados relacional.

## 👨‍💻 Desenvolvedores

- Jesli Damasio Martins

- [Nome do integrante 2]
- [Nome do integrante 3]
- [Nome do integrante 4]
- [Nome do integrante 5]

## 🗄️ Modelo Físico do Banco de Dados



O banco de dados foi desenvolvido no SQL Server e possui 12 tabelas principais, organizadas para representar as operações de uma empresa de seguros para smartphones.

O modelo contempla entidades como clientes, fabricantes, modelos de aparelhos, planos de seguro, coberturas, apólices, parcelas, assistências técnicas e sinistros.

## 🗄️ Modelo Físico do Banco de Dados

O banco de dados foi desenvolvido no SQL Server e possui 12 tabelas principais, organizadas para representar as operações de uma empresa de seguros para smartphones.

O modelo contempla entidades como clientes, fabricantes, modelos de aparelhos, planos de seguro, coberturas, apólices, parcelas, assistências técnicas e sinistros.

**Modelo físico:**

![Modelo Físico do Banco de Dados](modelo_fisico/Modelo_ER.png)

[Visualizar modelo físico no GitHub](https://github.com/santx2767-crypto/Banco-de-dados-2-trabalho/blob/main/modelo_fisico/Modelo_ER.png)

## 📚 Dicionário de Dados

As informações sobre as tabelas, atributos, tipos de dados, chaves, restrições e índices estão documentadas na planilha:

- [Dicionário de Dados](dicionario_dados/)

## 🧰 Tecnologias Utilizadas

### Banco de Dados
- Microsoft SQL Server
- SQL (DDL e DML)

### Backend
- Python
- FastAPI
- SQLAlchemy
- PyODBC

### Frontend
- React
- JavaScript
- Vite
- CSS

## ⚙️ Objetos do Banco de Dados

O projeto utiliza recursos do SQL Server para implementar regras de negócio e otimizar as operações:

- **Função:** `fn_calcular_franquia` — calcula o valor da franquia do seguro.
- **Procedure:** `sp_registrar_sinistro` — realiza o registro de um sinistro com validações de negócio.
- **Trigger:** `trg_historico_sinistro` — registra automaticamente alterações de status dos sinistros no histórico.
- **Índices:** utilizados para otimizar consultas e melhorar o desempenho das operações.

## 📂 Estrutura do Projeto

A organização do projeto contempla os seguintes diretórios:

- `scripts/ddl/` — scripts de criação do banco, tabelas, índices e objetos.
- `scripts/dml/` — scripts de inserção e manipulação dos dados.
- `modelo_fisico/` — diagrama do modelo físico do banco.
- `dicionario_dados/` — documentação das tabelas e índices.
- `docs/` — documentação do projeto.
- `app/` — aplicação backend.
- `frontend/` — aplicação frontend.

## 🚀 Como executar o projeto

### 1. Banco de Dados

É necessário possuir o Microsoft SQL Server instalado e configurado.

1. Criar o banco de dados `SeguroSmartphone`.
2. Executar os scripts DDL para criação das tabelas, relacionamentos, restrições, índices e objetos.
3. Executar os scripts DML para popular as tabelas com os dados de exemplo.

### 2. Backend — Python / FastAPI

Acessar a pasta do backend e ativar o ambiente virtual.

No Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Instalar as dependências:

```powershell
pip install -r requirements.txt
```

Configurar a conexão com o SQL Server conforme as configurações do ambiente local.

Iniciar a API:

```powershell
uvicorn app.main:app --reload
```

A documentação interativa da API estará disponível em:

http://127.0.0.1:8000/docs

### 3. Frontend — React / Vite

Acessar a pasta do frontend:

```powershell
cd frontend
```

Instalar as dependências:

```powershell
npm install
```

Executar a aplicação:

```powershell
npm run dev
```

A aplicação estará disponível no endereço informado pelo Vite, normalmente:

http://localhost:5173

## 📖 Documentação

A documentação complementar do projeto será disponibilizada por meio do MkDocs.

**Link da documentação:** [Adicionar URL pública do MkDocs]

## 📑 Referências Bibliográficas

Adicionar as referências de livros, artigos, documentações oficiais, materiais acadêmicos e demais fontes utilizadas durante o desenvolvimento do projeto.

- [Documentação oficial do Microsoft SQL Server](https://learn.microsoft.com/pt-br/sql/sql-server/)
- [Documentação oficial do FastAPI](https://fastapi.tiangolo.com/)
- [Documentação oficial do React](https://react.dev/)
- [Documentação oficial do SQLAlchemy](https://docs.sqlalchemy.org/)

---

**Projeto acadêmico — Engenharia de Software | Banco de Dados II**

Desenvolvido para fins educacionais.
