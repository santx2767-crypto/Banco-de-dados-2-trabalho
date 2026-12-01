# 🛡️ Protec Mobile — Sistema de Seguro para Smartphones

**Seu mundo conectado, protegido.**

Sistema de gerenciamento de seguros para smartphones, desenvolvido como projeto acadêmico da disciplina de Banco de Dados II, utilizando SQL Server, Python e React.

O sistema permite gerenciar clientes e acompanhar registros de sinistros relacionados aos aparelhos segurados, integrando uma aplicação web a um banco de dados relacional.

## 👨‍💻 Desenvolvedores

- **Jesli Damasio Martins**
- **João Victor Santa Catarina**
- **José Victor Cordova Fernandes**
- **Kalyel Soares Ribeiro**
- **Tiago Albuquerque Portella**



## 🗄️ Modelo Físico do Banco de Dados

O banco de dados foi desenvolvido no SQL Server e possui 12 tabelas principais, organizadas para representar as operações de uma empresa de seguros para smartphones.

O modelo contempla entidades como clientes, fabricantes, modelos de aparelhos, planos de seguro, coberturas, apólices, parcelas, assistências técnicas e sinistros.

**Modelo físico:**

<img width="1100" height="829" alt="Modelo_ER" src="https://github.com/user-attachments/assets/034a7f2a-10fe-4c3e-89ae-ac75306f0d72" />

[Visualizar modelo físico no GitHub](https://github.com/santx2767-crypto/Banco-de-dados-2-trabalho/blob/main/seguro_smartphone/modelo_fisico/Modelo_ER.jpeg)
## 📚 Dicionário de Dados

As informações sobre as tabelas, atributos, tipos de dados, chaves, restrições e índices estão documentadas na planilha:

- Dicionário de Dados — SeguroSmartphone (Excel) (https://github.com/user-attachments/files/35584448/Dicionario_Dados_SeguroSmartphone.xlsx)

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

## 📊 Perguntas de Negócio (SQL Avançado)

Consultas analíticas e operacionais desenvolvidas com CTEs, JOINs, Subconsultas, Funções de Janela, Stored Procedure e Função Escalar, disponíveis no script [`06_perguntas_negocio.sql`](seguro_smartphone/scripts/perguntas_negocio/06_perguntas_negocio.sql) e na [Documentação Online (MkDocs)](https://santx2767-crypto.github.io/Banco-de-dados-2-trabalho/perguntas_negocio/):

1. **Rentabilidade e Sinistralidade Líquida por Plano** — *Jesli Damasio Martins*
2. **Eficiência Operacional e SLA das Assistências Técnicas** — *João Victor Santa Catarina*
3. **Análise de Risco de Fraude / Sinistro Precoce e Reincidência** — *José Victor Cordova Fernandes*
4. **Abertura Automatizada de Sinistro e Liquidação Financeira** — *Kalyel Soares Ribeiro*
5. **Exposição Financeira e Inadimplência em Apólices Ativas (Curva ABC)** — *Tiago Albuquerque Portella*
6. **Simulação de Franquia e Exposição por Modelo de Smartphone** — *Tiago Albuquerque Portella*

A organização do projeto contempla os seguintes diretórios:

A organização do projeto contempla os seguintes diretórios:

- `seguro_smartphone/scripts/ddl/` — scripts de criação do banco, tabelas, índices e objetos.
- `seguro_smartphone/scripts/dml/` — scripts de inserção e manipulação dos dados.
- `seguro_smartphone/scripts/perguntas_negocio/` — consultas SQL avançadas respondendo às 6 perguntas de negócio (`06_perguntas_negocio.sql`).
- `sql/` — consultas auxiliares e testes de verificação dos dados.
- `dicionario_dados/` — documentação em Excel (`Dicionario_Dados_SeguroSmartphone.xlsx`) das tabelas e índices.
- `docs/` — documentação estática em Markdown (`.md`) publicada via MkDocs (`index.md`, `dicionario_dados.md`, `indices.md` e `perguntas_negocio.md`).
- `frontend/` — aplicação frontend do sistema.
- `.github/workflows/` — automação de deploy contínuo do site MkDocs no GitHub Pages.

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

**Link da documentação:** [Acessar Dicionário de Dados no MkDocs](https://santx2767-crypto.github.io/Banco-de-dados-2-trabalho/)

## 📑 Referências Bibliográficas

Adicionar as referências de livros, artigos, documentações oficiais, materiais acadêmicos e demais fontes utilizadas durante o desenvolvimento do projeto.

- [Documentação oficial do Microsoft SQL Server](https://learn.microsoft.com/pt-br/sql/sql-server/)
- [Documentação oficial do FastAPI](https://fastapi.tiangolo.com/)
- [Documentação oficial do React](https://react.dev/)
- [Documentação oficial do SQLAlchemy](https://docs.sqlalchemy.org/)

---

**Projeto acadêmico — Engenharia de Software | Banco de Dados II**

Desenvolvido para fins educacionais.
