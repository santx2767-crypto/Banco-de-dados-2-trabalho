# Protec Mobile — Sistema de Seguro para Smartphones

**Centro Universitário UNISATC**  
**Curso:** Engenharia de Software – 3ª fase  
**Disciplina:** Banco de Dados II  
**Professor:** Jorge Luiz da Silva  
**Data:** 01/12/2026 — Criciúma/SC  

---

## Equipe e Repositório

* **Repositório GitHub:** [santx2767-crypto/Banco-de-dados-2-trabalho](https://github.com/santx2767-crypto/Banco-de-dados-2-trabalho)
* **Documentação Online (MkDocs):** [https://santx2767-crypto.github.io/Banco-de-dados-2-trabalho/](https://santx2767-crypto.github.io/Banco-de-dados-2-trabalho/)

### Integrantes
* **Jesli Damasio Martins** — [GitHub](https://github.com/JesliDamasio)
* **João Victor Santa Catarina** — [GitHub](https://github.com/santx2767-crypto)
* **José Victor Cordova Fernandes** — [GitHub](https://github.com/jvictorcf05)
* **Kalyel Soares Ribeiro** — [GitHub](https://github.com/KalyelSR)
* **Tiago Albuquerque Portella** — [GitHub](https://github.com/TiagoPortella)

---

## Modelo ER Físico

![Modelo ER Físico](img/modelo_er.png)

---

## Dicionário de Dados

### 1. `dbo.cliente`
Tabela responsável por armazenar os dados cadastrais dos clientes contratantes dos seguros de smartphones.

| Nome da Coluna | Tipo do Dado | Valor Mín. e Máx. | Nulidade | PK | FK | Descrição |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `cd_cliente` | `int` | 1 – 2.147.483.647 (`IDENTITY 1,1`) | NOT NULL | X | | Código identificador único do cliente (auto-incremento). |
| `nm_cliente` | `varchar(100)` | 3 – 100 caracteres | NOT NULL | | | Nome completo do cliente. |
| `nr_cpf` | `char(11)` | 11 caracteres fixos (exato) | NOT NULL | | | Número do CPF do cliente (apenas dígitos, sem pontuação). Restrição `UNIQUE`. |
| `ds_email` | `varchar(100)` | 5 – 100 caracteres | NOT NULL | | | Endereço de e-mail principal de contato do cliente. |
| `nr_telefone` | `varchar(15)` | 10 – 15 caracteres | NOT NULL | | | Número de telefone celular ou fixo do cliente (com DDD/DDI). |
| `dt_nascimento` | `date` | 0001-01-01 – 9999-12-31 | NOT NULL | | | Data de nascimento do cliente para validação de maioridade. |
| `dt_cadastro` | `datetime` | 1753-01-01 – 9999-12-31 | NOT NULL | | | Data e hora de registro do cliente no sistema (`DEFAULT GETDATE()`). |

**Índices:**
* `PK__cliente__...` — Clustered | Unique | Coluna: `cd_cliente`
* `UQ__cliente__nr_cpf` — NonClustered | Unique | Coluna: `nr_cpf`

---

### 2. `dbo.fabricante`
Tabela de domínio responsável por armazenar os fabricantes/marcas dos smartphones segurados.

| Nome da Coluna | Tipo do Dado | Valor Mín. e Máx. | Nulidade | PK | FK | Descrição |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `cd_fabricante` | `tinyint` | 1 – 255 (`IDENTITY 1,1`) | NOT NULL | X | | Código identificador único do fabricante. |
| `nm_fabricante` | `varchar(50)` | 2 – 50 caracteres | NOT NULL | | | Nome comercial do fabricante (ex.: Apple, Samsung, Motorola). Restrição `UNIQUE`. |

**Índices:**
* `PK__fabricante__...` — Clustered | Unique | Coluna: `cd_fabricante`
* `UQ__fabricante__nm_fabricante` — NonClustered | Unique | Coluna: `nm_fabricante`

---

### 3. `dbo.modelo_aparelho`
Tabela responsável por armazenar os modelos de smartphones vinculados a cada fabricante e seus valores de referência.

| Nome da Coluna | Tipo do Dado | Valor Mín. e Máx. | Nulidade | PK | FK | Descrição |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `cd_modelo` | `smallint` | 1 – 32.767 (`IDENTITY 1,1`) | NOT NULL | X | | Código identificador único do modelo de aparelho. |
| `cd_fabricante` | `tinyint` | 1 – 255 | NOT NULL | | X | Chave estrangeira que referencia o fabricante do modelo (`dbo.fabricante`). |
| `nm_modelo` | `varchar(80)` | 2 – 80 caracteres | NOT NULL | | | Nome comercial do modelo do smartphone (ex.: iPhone 15 Pro, Galaxy S24). |
| `vl_mercado_referencia` | `decimal(10,2)` | 0,01 – 99.999.999,99 (`CHECK > 0`) | NOT NULL | | | Valor médio de mercado utilizado como referência para cálculo de franquia e indenização. |

**Índices:**
* `PK__modelo_aparelho__...` — Clustered | Unique | Coluna: `cd_modelo`

---

### 4. `dbo.aparelho_segurado`
Tabela responsável por armazenar os aparelhos individuais pertencentes aos clientes e elegíveis para cobertura de seguro.

| Nome da Coluna | Tipo do Dado | Valor Mín. e Máx. | Nulidade | PK | FK | Descrição |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `cd_aparelho` | `int` | 1 – 2.147.483.647 (`IDENTITY 1,1`) | NOT NULL | X | | Código identificador único do aparelho segurado. |
| `cd_cliente` | `int` | 1 – 2.147.483.647 | NOT NULL | | X | Chave estrangeira que identifica o cliente proprietário do aparelho (`dbo.cliente`). |
| `cd_modelo` | `smallint` | 1 – 32.767 | NOT NULL | | X | Chave estrangeira que identifica o modelo do smartphone (`dbo.modelo_aparelho`). |
| `nr_imei` | `char(15)` | 15 caracteres fixos (exato) | NOT NULL | | | Número de identificação internacional (IMEI) exclusivo do aparelho. Constraint `UNIQUE`. |
| `nr_serie` | `varchar(30)` | 0 – 30 caracteres | NULL | | | Número de série do fabricante do aparelho (opcional). |
| `dt_aquisicao` | `date` | 0001-01-01 – 9999-12-31 | NOT NULL | | | Data de compra constante na nota fiscal do aparelho. |
| `vl_nota_fiscal` | `decimal(10,2)` | 0,01 – 99.999.999,99 (`CHECK > 0`) | NOT NULL | | | Valor pago pelo aparelho conforme nota fiscal. |

**Índices:**
* `PK__aparelho_segurado__...` — Clustered | Unique | Coluna: `cd_aparelho`
* `UQ__aparelho_segurado__nr_imei` — NonClustered | Unique | Coluna: `nr_imei`
* `idx_aparelho_modelo` — NonClustered | Coluna: `cd_modelo`

---

### 5. `dbo.plano_seguro`
Tabela responsável por armazenar os planos de seguro comercializados, percentual padrão de franquia e status de disponibilidade.

| Nome da Coluna | Tipo do Dado | Valor Mín. e Máx. | Nulidade | PK | FK | Descrição |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `cd_plano` | `tinyint` | 1 – 255 (`IDENTITY 1,1`) | NOT NULL | X | | Código identificador único do plano de seguro. |
| `nm_plano` | `varchar(50)` | 2 – 50 caracteres | NOT NULL | | | Nome comercial do plano de seguro (ex.: Básico, Intermediário, Premium). |
| `ds_descricao` | `varchar(200)` | 5 – 200 caracteres | NOT NULL | | | Descrição resumida das características e público-alvo do plano. |
| `pc_franquia` | `decimal(5,2)` | 0,00 – 100,00 (`CHECK 0..100`, `DEFAULT 15.00`) | NOT NULL | | | Percentual de franquia aplicado sobre o valor do aparelho em caso de sinistro. |
| `fl_ativo` | `bit` | 0 ou 1 (`DEFAULT 1`) | NOT NULL | | | Indicador booleano se o plano está ativo para novas contratações (`1`=Ativo, `0`=Inativo). |

**Índices:**
* `PK__plano_seguro__...` — Clustered | Unique | Coluna: `cd_plano`

---

### 6. `dbo.cobertura`
Tabela responsável por armazenar os tipos de coberturas securitárias disponíveis (ex.: roubo, furto, quebra de tela).

| Nome da Coluna | Tipo do Dado | Valor Mín. e Máx. | Nulidade | PK | FK | Descrição |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `cd_cobertura` | `tinyint` | 1 – 255 (`IDENTITY 1,1`) | NOT NULL | X | | Código identificador único da cobertura. |
| `nm_cobertura` | `varchar(60)` | 3 – 60 caracteres | NOT NULL | | | Nome resumido da cobertura securitária. |
| `ds_cobertura` | `varchar(255)` | 5 – 255 caracteres | NOT NULL | | | Descrição detalhada do evento coberto e condições básicas. |

**Índices:**
* `PK__cobertura__...` — Clustered | Unique | Coluna: `cd_cobertura`

---

### 7. `dbo.plano_cobertura`
Tabela associativa (N:N) que vincula cada plano de seguro às suas respectivas coberturas e limites máximos de indenização.

| Nome da Coluna | Tipo do Dado | Valor Mín. e Máx. | Nulidade | PK | FK | Descrição |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `cd_plano` | `tinyint` | 1 – 255 | NOT NULL | X | X | Chave primária composta e estrangeira referenciando o plano de seguro (`dbo.plano_seguro`). |
| `cd_cobertura` | `tinyint` | 1 – 255 | NOT NULL | X | X | Chave primária composta e estrangeira referenciando a cobertura (`dbo.cobertura`). |
| `vl_limite_indenizacao` | `decimal(10,2)` | 0,01 – 99.999.999,99 (`CHECK > 0`) | NOT NULL | | | Valor máximo de indenização pago pela seguradora para aquela cobertura dentro do plano. |

**Índices:**
* `PK_plano_cobertura` — Clustered | Unique | Colunas: `cd_plano, cd_cobertura`

---

### 8. `dbo.apolice`
Tabela principal de contratos de seguro (apólices), relacionando cliente, aparelho segurado, plano, vigência, valores e status.

| Nome da Coluna | Tipo do Dado | Valor Mín. e Máx. | Nulidade | PK | FK | Descrição |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `cd_apolice` | `int` | 1 – 2.147.483.647 (`IDENTITY 1,1`) | NOT NULL | X | | Código identificador único da apólice de seguro. |
| `cd_cliente` | `int` | 1 – 2.147.483.647 | NOT NULL | | X | Chave estrangeira do cliente titular da apólice (`dbo.cliente`). |
| `cd_aparelho` | `int` | 1 – 2.147.483.647 | NOT NULL | | X | Chave estrangeira do aparelho coberto pela apólice (`dbo.aparelho_segurado`). |
| `cd_plano` | `tinyint` | 1 – 255 | NOT NULL | | X | Chave estrangeira do plano contratado (`dbo.plano_seguro`). |
| `dt_emissao` | `datetime` | 1753-01-01 – 9999-12-31 | NOT NULL | | | Data e hora de emissão da apólice (`DEFAULT GETDATE()`). |
| `dt_inicio_vigencia` | `date` | 0001-01-01 – 9999-12-31 | NOT NULL | | | Data de início da cobertura da apólice. |
| `dt_fim_vigencia` | `date` | 0001-01-01 – 9999-12-31 (`CHECK > início`) | NOT NULL | | | Data de término da vigência da apólice (validada por `CK_apolice_vigencia`). |
| `vl_franquia` | `decimal(10,2)` | 0,00 – 99.999.999,99 (`DEFAULT 0`) | NOT NULL | | | Valor monetário calculado da franquia aplicável à apólice. |
| `vl_premio_total` | `decimal(10,2)` | 0,01 – 99.999.999,99 (`CHECK > 0`) | NOT NULL | | | Valor total do prêmio (custo total do seguro) contratado na apólice. |
| `st_apolice` | `tinyint` | 0 – 255 (`DEFAULT 1`) | NOT NULL | | | Código de status da apólice (`1`=Ativa, `2`=Suspensa, `3`=Cancelada, `4`=Encerrada). |

**Índices:**
* `PK__apolice__...` — Clustered | Unique | Coluna: `cd_apolice`
* `idx_apolice_plano` — NonClustered | Coluna: `cd_plano`
* `idx_apolice_status_aparelho` — NonClustered | Colunas: `st_apolice, cd_aparelho`

---

### 9. `dbo.parcela_apolice`
Tabela responsável pelo controle financeiro das parcelas de pagamento vinculadas a cada apólice.

| Nome da Coluna | Tipo do Dado | Valor Mín. e Máx. | Nulidade | PK | FK | Descrição |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `cd_parcela` | `int` | 1 – 2.147.483.647 (`IDENTITY 1,1`) | NOT NULL | X | | Código identificador único da parcela. |
| `cd_apolice` | `int` | 1 – 2.147.483.647 | NOT NULL | | X | Chave estrangeira da apólice à qual a parcela pertence (`dbo.apolice`). |
| `nr_parcela` | `tinyint` | 1 – 12 (`CHECK BETWEEN 1 AND 12`) | NOT NULL | | | Número sequencial da parcela dentro do parcelamento da apólice (1 a 12). |
| `dt_vencimento` | `date` | 0001-01-01 – 9999-12-31 | NOT NULL | | | Data prevista para vencimento da parcela. |
| `vl_parcela` | `decimal(10,2)` | 0,01 – 99.999.999,99 (`CHECK > 0`) | NOT NULL | | | Valor monetário da parcela. |
| `dt_pagamento` | `date` | 0001-01-01 – 9999-12-31 | NULL | | | Data efetiva da quitação da parcela (nulo enquanto estiver em aberto). |
| `st_pagamento` | `tinyint` | 0 – 255 (`DEFAULT 0`) | NOT NULL | | | Status do pagamento da parcela (`0`=Pendente, `1`=Paga, `2`=Atrasada, `3`=Cancelada). |

**Índices:**
* `PK__parcela_apolice__...` — Clustered | Unique | Coluna: `cd_parcela`
* `idx_parcela_status` — NonClustered | Coluna: `st_pagamento`

---

### 10. `dbo.assistencia_tecnica`
Tabela de cadastro das assistências técnicas credenciadas para atendimento e reparo de aparelhos sinistrados.

| Nome da Coluna | Tipo do Dado | Valor Mín. e Máx. | Nulidade | PK | FK | Descrição |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `cd_assistencia` | `smallint` | 1 – 32.767 (`IDENTITY 1,1`) | NOT NULL | X | | Código identificador único da assistência técnica credenciada. |
| `nm_razao_social` | `varchar(120)` | 3 – 120 caracteres | NOT NULL | | | Razão social da empresa de assistência técnica. |
| `nr_cnpj` | `char(14)` | 14 caracteres fixos (exato) | NOT NULL | | | Número do CNPJ da assistência técnica (apenas dígitos). Constraint `UNIQUE`. |
| `nr_telefone` | `varchar(15)` | 10 – 15 caracteres | NOT NULL | | | Telefone comercial de contato da assistência técnica. |
| `ds_cidade` | `varchar(60)` | 2 – 60 caracteres | NOT NULL | | | Nome do município onde a assistência técnica está localizada. |
| `sg_uf` | `char(2)` | 2 caracteres fixos (exato) | NOT NULL | | | Sigla da Unidade Federativa (estado) da assistência técnica (ex.: SC, SP, RS). |
| `fl_ativa` | `bit` | 0 ou 1 (`DEFAULT 1`) | NOT NULL | | | Indicador se a assistência técnica está ativa na rede credenciada (`1`=Ativa, `0`=Inativa). |

**Índices:**
* `PK__assistencia_tecnica__...` — Clustered | Unique | Coluna: `cd_assistencia`
* `UQ__assistencia_tecnica__nr_cnpj` — NonClustered | Unique | Coluna: `nr_cnpj`

---

### 11. `dbo.sinistro`
Tabela responsável pelo registro e acompanhamento das ocorrências de sinistro acionadas pelos segurados.

| Nome da Coluna | Tipo do Dado | Valor Mín. e Máx. | Nulidade | PK | FK | Descrição |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `cd_sinistro` | `int` | 1 – 2.147.483.647 (`IDENTITY 1,1`) | NOT NULL | X | | Código identificador único do sinistro. |
| `cd_apolice` | `int` | 1 – 2.147.483.647 | NOT NULL | | X | Chave estrangeira da apólice acionada no sinistro (`dbo.apolice`). |
| `cd_cobertura` | `tinyint` | 1 – 255 | NOT NULL | | X | Chave estrangeira da cobertura acionada no sinistro (`dbo.cobertura`). |
| `cd_assistencia` | `smallint` | 1 – 32.767 | NULL | | X | Chave estrangeira opcional da assistência técnica designada (`dbo.assistencia_tecnica`). |
| `dt_ocorrencia` | `datetime` | 1753-01-01 – 9999-12-31 | NOT NULL | | | Data e hora em que o evento/sinistro ocorreu. |
| `dt_aviso` | `datetime` | 1753-01-01 – 9999-12-31 | NOT NULL | | | Data e hora em que o cliente comunicou o sinistro à seguradora (`DEFAULT GETDATE()`). |
| `ds_relato_ocorrencia` | `varchar(1000)` | 5 – 1.000 caracteres | NOT NULL | | | Descrição detalhada relatada pelo cliente sobre como ocorreu o sinistro. |
| `vl_prejuizo_estimado` | `decimal(10,2)` | 0,01 – 99.999.999,99 | NOT NULL | | | Valor estimado do prejuízo ou reparo decorrente do sinistro. |
| `vl_franquia_paga` | `decimal(10,2)` | 0,00 – 99.999.999,99 (`DEFAULT 0`) | NOT NULL | | | Valor de franquia efetivamente pago pelo segurado no atendimento do sinistro. |
| `st_sinistro` | `tinyint` | 0 – 255 (`DEFAULT 1`) | NOT NULL | | | Status atual do sinistro (`1`=Aberto/Em análise, `2`=Em reparo, `3`=Concluído/Indenizado, `4`=Negado). |

**Índices:**
* `PK__sinistro__...` — Clustered | Unique | Coluna: `cd_sinistro`
* `idx_sinistro_apolice_data` — NonClustered | Colunas: `cd_apolice, dt_ocorrencia`
* `idx_sinistro_assistencia_status` — NonClustered | Colunas: `cd_assistencia, st_sinistro`
* `idx_sinistro_data_apolice` — NonClustered | Colunas: `dt_ocorrencia, cd_apolice`

---

### 12. `dbo.historico_sinistro`
Tabela de auditoria alimentada automaticamente pela trigger `trg_historico_sinistro` para registrar mudanças de status dos sinistros.

| Nome da Coluna | Tipo do Dado | Valor Mín. e Máx. | Nulidade | PK | FK | Descrição |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `cd_historico` | `int` | 1 – 2.147.483.647 (`IDENTITY 1,1`) | NOT NULL | X | | Código identificador único do registro de histórico. |
| `cd_sinistro` | `int` | 1 – 2.147.483.647 | NOT NULL | | X | Chave estrangeira do sinistro auditado (`dbo.sinistro`). |
| `st_anterior` | `tinyint` | 0 – 255 | NOT NULL | | | Código do status do sinistro antes da atualização. |
| `st_novo` | `tinyint` | 0 – 255 | NOT NULL | | | Código do novo status atribuído ao sinistro após a atualização. |
| `dt_mudanca` | `datetime` | 1753-01-01 – 9999-12-31 | NOT NULL | | | Data e hora exatas em que a alteração de status ocorreu (`DEFAULT GETDATE()`). |
| `ds_usuario` | `varchar(50)` | 1 – 50 caracteres (`DEFAULT SUSER_NAME()`) | NOT NULL | | | Login/usuário do banco de dados responsável pela alteração do registro. |

**Índices:**
* `PK__historico_sinistro__...` — Clustered | Unique | Coluna: `cd_historico`

---

## Scripts DDL (Criação do Banco, Tabelas, Function, Procedure e Trigger)

```sql
-- Arquivo: seguro_smartphone/scripts/DDL/00_criar_banco.sql
IF DB_ID('SeguroSmartphone') IS NULL
BEGIN
    CREATE DATABASE SeguroSmartphone;
END;
GO
USE SeguroSmartphone;
GO

-- Arquivo: seguro_smartphone/scripts/DDL/01_criar_tabelas.sql
CREATE TABLE dbo.cliente
(
    cd_cliente INT IDENTITY(1,1) PRIMARY KEY,
    nm_cliente VARCHAR(100) NOT NULL,
    nr_cpf CHAR(11) NOT NULL UNIQUE,
    ds_email VARCHAR(100) NOT NULL,
    nr_telefone VARCHAR(15) NOT NULL,
    dt_nascimento DATE NOT NULL,
    dt_cadastro DATETIME NOT NULL DEFAULT GETDATE()
);
GO

CREATE TABLE dbo.fabricante
(
    cd_fabricante TINYINT IDENTITY(1,1) PRIMARY KEY,
    nm_fabricante VARCHAR(50) NOT NULL UNIQUE
);
GO

CREATE TABLE dbo.modelo_aparelho
(
    cd_modelo SMALLINT IDENTITY(1,1) PRIMARY KEY,
    cd_fabricante TINYINT NOT NULL,
    nm_modelo VARCHAR(80) NOT NULL,
    vl_mercado_referencia DECIMAL(10,2) NOT NULL,
    CONSTRAINT FK_modelo_fabricante FOREIGN KEY (cd_fabricante) REFERENCES dbo.fabricante(cd_fabricante),
    CONSTRAINT CK_modelo_valor CHECK (vl_mercado_referencia > 0)
);
GO

CREATE TABLE dbo.aparelho_segurado
(
    cd_aparelho INT IDENTITY(1,1) PRIMARY KEY,
    cd_cliente INT NOT NULL,
    cd_modelo SMALLINT NOT NULL,
    nr_imei CHAR(15) NOT NULL UNIQUE,
    nr_serie VARCHAR(30) NULL,
    dt_aquisicao DATE NOT NULL,
    vl_nota_fiscal DECIMAL(10,2) NOT NULL,
    CONSTRAINT FK_aparelho_cliente FOREIGN KEY (cd_cliente) REFERENCES dbo.cliente(cd_cliente),
    CONSTRAINT FK_aparelho_modelo FOREIGN KEY (cd_modelo) REFERENCES dbo.modelo_aparelho(cd_modelo),
    CONSTRAINT CK_aparelho_valor CHECK (vl_nota_fiscal > 0)
);
GO
CREATE NONCLUSTERED INDEX idx_aparelho_modelo ON dbo.aparelho_segurado(cd_modelo);
GO

CREATE TABLE dbo.plano_seguro
(
    cd_plano TINYINT IDENTITY(1,1) PRIMARY KEY,
    nm_plano VARCHAR(50) NOT NULL,
    ds_descricao VARCHAR(200) NOT NULL,
    pc_franquia DECIMAL(5,2) NOT NULL DEFAULT 15.00,
    fl_ativo BIT NOT NULL DEFAULT 1,
    CONSTRAINT CK_plano_franquia CHECK (pc_franquia BETWEEN 0 AND 100)
);
GO

CREATE TABLE dbo.cobertura
(
    cd_cobertura TINYINT IDENTITY(1,1) PRIMARY KEY,
    nm_cobertura VARCHAR(60) NOT NULL,
    ds_cobertura VARCHAR(255) NOT NULL
);
GO

CREATE TABLE dbo.plano_cobertura
(
    cd_plano TINYINT NOT NULL,
    cd_cobertura TINYINT NOT NULL,
    vl_limite_indenizacao DECIMAL(10,2) NOT NULL,
    CONSTRAINT PK_plano_cobertura PRIMARY KEY (cd_plano, cd_cobertura),
    CONSTRAINT FK_plano_cobertura_plano FOREIGN KEY (cd_plano) REFERENCES dbo.plano_seguro(cd_plano),
    CONSTRAINT FK_plano_cobertura_cobertura FOREIGN KEY (cd_cobertura) REFERENCES dbo.cobertura(cd_cobertura),
    CONSTRAINT CK_plano_cobertura_limite CHECK (vl_limite_indenizacao > 0)
);
GO

CREATE TABLE dbo.apolice
(
    cd_apolice INT IDENTITY(1,1) PRIMARY KEY,
    cd_cliente INT NOT NULL,
    cd_aparelho INT NOT NULL,
    cd_plano TINYINT NOT NULL,
    dt_emissao DATETIME NOT NULL DEFAULT GETDATE(),
    dt_inicio_vigencia DATE NOT NULL,
    dt_fim_vigencia DATE NOT NULL,
    vl_franquia DECIMAL(10,2) NOT NULL DEFAULT 0,
    vl_premio_total DECIMAL(10,2) NOT NULL,
    st_apolice TINYINT NOT NULL DEFAULT 1,
    CONSTRAINT FK_apolice_cliente FOREIGN KEY (cd_cliente) REFERENCES dbo.cliente(cd_cliente),
    CONSTRAINT FK_apolice_aparelho FOREIGN KEY (cd_aparelho) REFERENCES dbo.aparelho_segurado(cd_aparelho),
    CONSTRAINT FK_apolice_plano FOREIGN KEY (cd_plano) REFERENCES dbo.plano_seguro(cd_plano),
    CONSTRAINT CK_apolice_vigencia CHECK (dt_fim_vigencia > dt_inicio_vigencia),
    CONSTRAINT CK_apolice_premio CHECK (vl_premio_total > 0)
);
GO
CREATE NONCLUSTERED INDEX idx_apolice_plano ON dbo.apolice(cd_plano);
GO
CREATE NONCLUSTERED INDEX idx_apolice_status_aparelho ON dbo.apolice(st_apolice, cd_aparelho);
GO

CREATE TABLE dbo.parcela_apolice
(
    cd_parcela INT IDENTITY(1,1) PRIMARY KEY,
    cd_apolice INT NOT NULL,
    nr_parcela TINYINT NOT NULL,
    dt_vencimento DATE NOT NULL,
    vl_parcela DECIMAL(10,2) NOT NULL,
    dt_pagamento DATE NULL,
    st_pagamento TINYINT NOT NULL DEFAULT 0,
    CONSTRAINT FK_parcela_apolice FOREIGN KEY (cd_apolice) REFERENCES dbo.apolice(cd_apolice),
    CONSTRAINT CK_parcela_numero CHECK (nr_parcela BETWEEN 1 AND 12),
    CONSTRAINT CK_parcela_valor CHECK (vl_parcela > 0)
);
GO
CREATE NONCLUSTERED INDEX idx_parcela_status ON dbo.parcela_apolice(st_pagamento);
GO

CREATE TABLE dbo.assistencia_tecnica
(
    cd_assistencia SMALLINT IDENTITY(1,1) PRIMARY KEY,
    nm_razao_social VARCHAR(120) NOT NULL,
    nr_cnpj CHAR(14) NOT NULL UNIQUE,
    nr_telefone VARCHAR(15) NOT NULL,
    ds_cidade VARCHAR(60) NOT NULL,
    sg_uf CHAR(2) NOT NULL,
    fl_ativa BIT NOT NULL DEFAULT 1
);
GO

CREATE TABLE dbo.sinistro
(
    cd_sinistro INT IDENTITY(1,1) PRIMARY KEY,
    cd_apolice INT NOT NULL,
    cd_cobertura TINYINT NOT NULL,
    cd_assistencia SMALLINT NULL,
    dt_ocorrencia DATETIME NOT NULL,
    dt_aviso DATETIME NOT NULL DEFAULT GETDATE(),
    ds_relato_ocorrencia VARCHAR(1000) NOT NULL,
    vl_prejuizo_estimado DECIMAL(10,2) NOT NULL,
    vl_franquia_paga DECIMAL(10,2) NOT NULL DEFAULT 0,
    st_sinistro TINYINT NOT NULL DEFAULT 1,
    CONSTRAINT FK_sinistro_apolice FOREIGN KEY (cd_apolice) REFERENCES dbo.apolice(cd_apolice),
    CONSTRAINT FK_sinistro_cobertura FOREIGN KEY (cd_cobertura) REFERENCES dbo.cobertura(cd_cobertura),
    CONSTRAINT FK_sinistro_assistencia FOREIGN KEY (cd_assistencia) REFERENCES dbo.assistencia_tecnica(cd_assistencia)
);
GO
CREATE NONCLUSTERED INDEX idx_sinistro_apolice_data ON dbo.sinistro(cd_apolice, dt_ocorrencia);
GO
CREATE NONCLUSTERED INDEX idx_sinistro_assistencia_status ON dbo.sinistro(cd_assistencia, st_sinistro);
GO
CREATE NONCLUSTERED INDEX idx_sinistro_data_apolice ON dbo.sinistro(dt_ocorrencia, cd_apolice);
GO

CREATE TABLE dbo.historico_sinistro
(
    cd_historico INT IDENTITY(1,1) PRIMARY KEY,
    cd_sinistro INT NOT NULL,
    st_anterior TINYINT NOT NULL,
    st_novo TINYINT NOT NULL,
    dt_mudanca DATETIME NOT NULL DEFAULT GETDATE(),
    ds_usuario VARCHAR(50) NOT NULL DEFAULT SUSER_NAME(),
    CONSTRAINT FK_historico_sinistro FOREIGN KEY (cd_sinistro) REFERENCES dbo.sinistro(cd_sinistro)
);
GO

-- Function: dbo.fn_calcular_franquia
CREATE OR ALTER FUNCTION dbo.fn_calcular_franquia
(
    @vl_mercado DECIMAL(10,2),
    @pc_franquia DECIMAL(5,2)
)
RETURNS DECIMAL(10,2)
AS
BEGIN
    DECLARE @vl_franquia DECIMAL(10,2);
    SET @vl_franquia = (@vl_mercado * @pc_franquia) / 100.0;
    RETURN @vl_franquia;
END;
GO

-- Procedure: dbo.sp_registrar_sinistro
CREATE OR ALTER PROCEDURE dbo.sp_registrar_sinistro
(
    @cd_apolice INT,
    @cd_cobertura TINYINT,
    @cd_assistencia SMALLINT = NULL,
    @dt_ocorrencia DATETIME,
    @ds_relato_ocorrencia VARCHAR(1000),
    @vl_prejuizo_estimado DECIMAL(10,2)
)
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;
    DECLARE @novo_sinistro TABLE (cd_sinistro INT);
    BEGIN TRY
        BEGIN TRANSACTION;

        IF NOT EXISTS (SELECT 1 FROM dbo.apolice WHERE cd_apolice = @cd_apolice AND st_apolice = 1)
            THROW 50001, 'A apolice nao existe ou nao esta ativa.', 1;

        IF NOT EXISTS (
            SELECT 1 FROM dbo.apolice
            WHERE cd_apolice = @cd_apolice
              AND CAST(@dt_ocorrencia AS DATE) BETWEEN dt_inicio_vigencia AND dt_fim_vigencia
        )
            THROW 50002, 'A data da ocorrencia esta fora da vigencia da apolice.', 1;

        IF NOT EXISTS (
            SELECT 1 FROM dbo.apolice a
            INNER JOIN dbo.plano_cobertura pc ON pc.cd_plano = a.cd_plano
            WHERE a.cd_apolice = @cd_apolice AND pc.cd_cobertura = @cd_cobertura
        )
            THROW 50003, 'A cobertura nao pertence ao plano contratado.', 1;

        IF @cd_assistencia IS NOT NULL AND NOT EXISTS (
            SELECT 1 FROM dbo.assistencia_tecnica WHERE cd_assistencia = @cd_assistencia AND fl_ativa = 1
        )
            THROW 50004, 'A assistencia tecnica nao existe ou esta inativa.', 1;

        IF @vl_prejuizo_estimado IS NULL OR @vl_prejuizo_estimado <= 0
            THROW 50005, 'O valor do prejuizo deve ser maior que zero.', 1;

        IF @ds_relato_ocorrencia IS NULL OR LTRIM(RTRIM(@ds_relato_ocorrencia)) = ''
            THROW 50006, 'O relato da ocorrencia e obrigatorio.', 1;

        INSERT INTO dbo.sinistro (
            cd_apolice, cd_cobertura, cd_assistencia, dt_ocorrencia, ds_relato_ocorrencia, vl_prejuizo_estimado
        )
        OUTPUT INSERTED.cd_sinistro INTO @novo_sinistro
        VALUES (
            @cd_apolice, @cd_cobertura, @cd_assistencia, @dt_ocorrencia, @ds_relato_ocorrencia, @vl_prejuizo_estimado
        );

        COMMIT TRANSACTION;
        SELECT cd_sinistro FROM @novo_sinistro;
    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
        THROW;
    END CATCH;
END;
GO

-- Trigger: dbo.trg_historico_sinistro
CREATE OR ALTER TRIGGER dbo.trg_historico_sinistro
ON dbo.sinistro
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO dbo.historico_sinistro (cd_sinistro, st_anterior, st_novo)
    SELECT i.cd_sinistro, d.st_sinistro, i.st_sinistro
    FROM inserted i
    INNER JOIN deleted d ON d.cd_sinistro = i.cd_sinistro
    WHERE i.st_sinistro <> d.st_sinistro;
END;
GO
```

---

## Script DML (Carga Inicial de Dados)

```sql
USE SeguroSmartphone;
GO

/* 1. FABRICANTES */
INSERT INTO dbo.fabricante (nm_fabricante)
SELECT v.nm_fabricante
FROM (VALUES
    ('Apple'), ('Samsung'), ('Motorola'), ('Xiaomi'), ('Huawei'),
    ('LG'), ('Sony'), ('Asus'), ('Realme'), ('Oppo'),
    ('OnePlus'), ('Nokia'), ('Google'), ('TCL'), ('Infinix'),
    ('Tecno'), ('ZTE'), ('Honor'), ('Lenovo'), ('Meizu')
) AS v(nm_fabricante)
WHERE NOT EXISTS (SELECT 1 FROM dbo.fabricante f WHERE f.nm_fabricante = v.nm_fabricante);
GO

/* 2. CLIENTES */
INSERT INTO dbo.cliente (nm_cliente, nr_cpf, ds_email, nr_telefone, dt_nascimento)
SELECT v.nm_cliente, v.nr_cpf, v.ds_email, v.nr_telefone, v.dt_nascimento
FROM (VALUES
    ('Joao Silva', '00000000001', 'joao@email.example', '48990000001', '1995-03-12'),
    ('Maria Santos', '00000000002', 'maria@email.example', '48990000002', '1992-07-21'),
    ('Pedro Oliveira', '00000000003', 'pedro@email.example', '48990000003', '1998-11-05'),
    ('Ana Costa', '00000000004', 'ana@email.example', '48990000004', '1990-01-18'),
    ('Lucas Pereira', '00000000005', 'lucas@email.example', '48990000005', '1997-09-23'),
    ('Julia Ferreira', '00000000006', 'julia@email.example', '48990000006', '1994-05-14'),
    ('Gabriel Almeida', '00000000007', 'gabriel@email.example', '48990000007', '1999-12-30'),
    ('Beatriz Rodrigues', '00000000008', 'beatriz@email.example', '48990000008', '1993-04-09'),
    ('Rafael Martins', '00000000009', 'rafael@email.example', '48990000009', '1996-08-17'),
    ('Camila Souza', '00000000010', 'camila@email.example', '48990000010', '1991-02-25'),
    ('Felipe Lima', '00000000011', 'felipe@email.example', '48990000011', '1998-06-11'),
    ('Larissa Gomes', '00000000012', 'larissa@email.example', '48990000012', '1995-10-03'),
    ('Bruno Ribeiro', '00000000013', 'bruno@email.example', '48990000013', '1992-12-19'),
    ('Mariana Carvalho', '00000000014', 'mariana@email.example', '48990000014', '1997-03-27'),
    ('Thiago Lopes', '00000000015', 'thiago@email.example', '48990000015', '1994-09-08'),
    ('Amanda Fernandes', '00000000016', 'amanda@email.example', '48990000016', '1990-07-16'),
    ('Diego Barbosa', '00000000017', 'diego@email.example', '48990000017', '1996-01-29'),
    ('Isabela Rocha', '00000000018', 'isabela@email.example', '48990000018', '1993-11-22'),
    ('Vinicius Dias', '00000000019', 'vinicius@email.example', '48990000019', '1999-05-06'),
    ('Leticia Nunes', '00000000020', 'leticia@email.example', '48990000020', '1991-08-31')
) AS v(nm_cliente, nr_cpf, ds_email, nr_telefone, dt_nascimento)
WHERE NOT EXISTS (SELECT 1 FROM dbo.cliente c WHERE c.nr_cpf = v.nr_cpf);
GO

/* 3. COBERTURAS */
INSERT INTO dbo.cobertura (nm_cobertura, ds_cobertura)
SELECT v.nm_cobertura, v.ds_cobertura
FROM (VALUES
    ('Roubo', 'Cobertura contra roubo mediante comprovação.'),
    ('Furto qualificado', 'Cobertura contra furto qualificado.'),
    ('Danos acidentais', 'Danos causados por acidentes.'),
    ('Danos por liquidos', 'Danos causados por contato com líquidos.'),
    ('Quebra de tela', 'Reparo ou substituição de tela quebrada.'),
    ('Danos eletricos', 'Danos causados por variações elétricas.'),
    ('Oxidacao', 'Danos internos causados por oxidação.'),
    ('Queda acidental', 'Danos decorrentes de quedas acidentais.'),
    ('Falha de bateria', 'Problemas de funcionamento da bateria.'),
    ('Defeito de fabrica', 'Defeitos de fabricação cobertos pelo plano.'),
    ('Danos na camera', 'Danos nos módulos de câmera.'),
    ('Danos no conector', 'Danos no conector de carregamento.'),
    ('Danos no alto-falante', 'Falhas nos alto-falantes do aparelho.'),
    ('Danos no microfone', 'Falhas no microfone do aparelho.'),
    ('Danos na placa', 'Danos na placa principal do aparelho.'),
    ('Furto simples', 'Cobertura contra furto simples, conforme contrato.'),
    ('Perda total', 'Indenização em caso de perda total coberta.'),
    ('Danos no display', 'Danos no painel de exibição.'),
    ('Danos nos botoes', 'Danos nos botões físicos do aparelho.'),
    ('Substituicao do aparelho', 'Substituição do aparelho conforme condições contratuais.')
) AS v(nm_cobertura, ds_cobertura)
WHERE NOT EXISTS (SELECT 1 FROM dbo.cobertura c WHERE c.nm_cobertura = v.nm_cobertura);
GO

/* 4. PLANOS DE SEGURO */
INSERT INTO dbo.plano_seguro (nm_plano, ds_descricao, pc_franquia, fl_ativo)
SELECT v.nm_plano, v.ds_descricao, v.pc_franquia, v.fl_ativo
FROM (VALUES
    ('Basico', 'Protecao essencial para smartphones.', 15.00, 1),
    ('Intermediario', 'Protecao contra acidentes e danos.', 15.00, 1),
    ('Premium', 'Cobertura ampliada para o aparelho.', 10.00, 1),
    ('Completo', 'Protecao abrangente contra diversos eventos.', 10.00, 1),
    ('Essencial', 'Plano economico com coberturas essenciais.', 20.00, 1),
    ('Protecao Total', 'Plano com ampla cobertura de danos.', 10.00, 1),
    ('Smart Plus', 'Protecao adicional para smartphones.', 12.00, 1),
    ('Smart Max', 'Cobertura ampliada para aparelhos premium.', 8.00, 1),
    ('Economico', 'Plano de baixo custo.', 20.00, 1),
    ('Familiar', 'Plano destinado a clientes com varios aparelhos.', 15.00, 1),
    ('Executivo', 'Protecao para aparelhos de alto valor.', 10.00, 1),
    ('Premium Plus', 'Cobertura premium com protecao adicional.', 8.00, 1),
    ('Digital', 'Plano simplificado de contratacao digital.', 18.00, 1),
    ('Conectado', 'Protecao para uso diario intenso.', 15.00, 1),
    ('Avancado', 'Cobertura para danos acidentais e roubo.', 12.00, 1),
    ('Gold', 'Plano especial com cobertura ampliada.', 10.00, 1),
    ('Silver', 'Plano intermediario com boa cobertura.', 15.00, 1),
    ('Bronze', 'Plano de entrada para smartphones.', 20.00, 1),
    ('Corporativo', 'Protecao para aparelhos empresariais.', 10.00, 1),
    ('Flexivel', 'Plano com protecao adaptada ao cliente.', 15.00, 1)
) AS v(nm_plano, ds_descricao, pc_franquia, fl_ativo)
WHERE NOT EXISTS (SELECT 1 FROM dbo.plano_seguro p WHERE p.nm_plano = v.nm_plano);
GO

/* 5. ASSISTÊNCIAS TÉCNICAS */
INSERT INTO dbo.assistencia_tecnica (nm_razao_social, nr_cnpj, nr_telefone, ds_cidade, sg_uf, fl_ativa)
SELECT v.nm_razao_social, v.nr_cnpj, v.nr_telefone, v.ds_cidade, v.sg_uf, v.fl_ativa
FROM (VALUES
    ('Assistencia Tech Sul', '00000000000001', '48991110001', 'Criciuma', 'SC', 1),
    ('Smart Repair', '00000000000002', '48991110002', 'Tubarão', 'SC', 1),
    ('Mobile Center', '00000000000003', '48991110003', 'Ararangua', 'SC', 1),
    ('Conserta Phone', '00000000000004', '48991110004', 'Icara', 'SC', 1),
    ('Tech Solutions', '00000000000005', '48991110005', 'Florianopolis', 'SC', 1),
    ('Repara Smart', '00000000000006', '48991110006', 'Joinville', 'SC', 1),
    ('Cell Assist', '0000000000007', '48991110007', 'Blumenau', 'SC', 1),
    ('Digital Service', '00000000000008', '48991110008', 'Lages', 'SC', 1),
    ('Phone Care', '00000000000009', '48991110009', 'Chapeco', 'SC', 1),
    ('Smart Fix', '00000000000010', '48991110010', 'Tubarão', 'SC', 1),
    ('Tecno Celular', '00000000000011', '48991110011', 'Criciuma', 'SC', 1),
    ('Center Mobile', '00000000000012', '48991110012', 'Sao Jose', 'SC', 1),
    ('Master Phone', '00000000000013', '48991110013', 'Palhoca', 'SC', 1),
    ('Help Smartphone', '00000000000014', '48991110014', 'Itajai', 'SC', 1),
    ('Reparo Express', '00000000000015', '48991110015', 'Balneario Camboriu', 'SC', 1),
    ('Phone Expert', '00000000000016', '48991110016', 'Brusque', 'SC', 1),
    ('Smart Doctor', '00000000000017', '48991110017', 'Tubarao', 'SC', 1),
    ('Tecno Repair', '00000000000018', '48991110018', 'Sao Bento do Sul', 'SC', 1),
    ('Mobile Tech', '00000000000019', '48991110019', 'Rio do Sul', 'SC', 1),
    ('Assist Phone', '00000000000020', '48991110020', 'Jaragua do Sul', 'SC', 1)
) AS v(nm_razao_social, nr_cnpj, nr_telefone, ds_cidade, sg_uf, fl_ativa)
WHERE NOT EXISTS (SELECT 1 FROM dbo.assistencia_tecnica a WHERE a.nr_cnpj = v.nr_cnpj);
GO

/* 6. MODELOS DE APARELHO */
INSERT INTO dbo.modelo_aparelho (cd_fabricante, nm_modelo, vl_mercado_referencia)
SELECT f.cd_fabricante, v.nm_modelo, v.vl_mercado_referencia
FROM (VALUES
    ('Apple', 'iPhone 15', 4500.00), ('Apple', 'iPhone 15 Pro', 6200.00),
    ('Samsung', 'Galaxy S24', 4200.00), ('Samsung', 'Galaxy A55', 2200.00),
    ('Motorola', 'Moto G84', 1600.00), ('Motorola', 'Edge 50 Pro', 3500.00),
    ('Xiaomi', 'Redmi Note 13', 1400.00), ('Xiaomi', 'Poco X6 Pro', 2300.00),
    ('Huawei', 'Pura 70', 5000.00), ('LG', 'K62', 1200.00),
    ('Sony', 'Xperia 10 V', 2800.00), ('Asus', 'Zenfone 10', 4000.00),
    ('Realme', 'Realme 12 Pro', 2500.00), ('Oppo', 'Reno 11', 2700.00),
    ('OnePlus', 'OnePlus 12', 5500.00), ('Nokia', 'G42', 1300.00),
    ('Google', 'Pixel 8', 3800.00), ('TCL', 'TCL 40', 1100.00),
    ('Infinix', 'Note 30', 1500.00), ('Honor', 'Honor 90', 2900.00)
) AS v(nm_fabricante, nm_modelo, vl_mercado_referencia)
INNER JOIN dbo.fabricante f ON f.nm_fabricante = v.nm_fabricante
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.modelo_aparelho m WHERE m.cd_fabricante = f.cd_fabricante AND m.nm_modelo = v.nm_modelo
);
GO

/* 7. APARELHOS SEGURADOS */
INSERT INTO dbo.aparelho_segurado (cd_cliente, cd_modelo, nr_imei, nr_serie, dt_aquisicao, vl_nota_fiscal)
SELECT c.cd_cliente, m.cd_modelo, v.nr_imei, v.nr_serie, v.dt_aquisicao, v.vl_nota_fiscal
FROM (VALUES
    ('00000000001', 'iPhone 15', '990000000000001', 'SER-IPH15-001', '2025-01-10', 4500.00),
    ('00000000002', 'Galaxy S24', '990000000000002', 'SER-S24-002', '2025-02-15', 4200.00),
    ('00000000003', 'Moto G84', '990000000000003', 'SER-G84-003', '2025-03-20', 1600.00),
    ('00000000004', 'Redmi Note 13', '990000000000004', 'SER-RN13-004', '2025-04-05', 1400.00),
    ('00000000005', 'iPhone 15 Pro', '990000000000005', 'SER-IP15P-005', '2025-01-22', 6200.00),
    ('00000000006', 'Galaxy A55', '990000000000006', 'SER-A55-006', '2025-02-11', 2200.00),
    ('00000000007', 'Edge 50 Pro', '990000000000007', 'SER-E50P-007', '2025-03-08', 3500.00),
    ('00000000008', 'Poco X6 Pro', '990000000000008', 'SER-PX6P-008', '2025-04-17', 2300.00),
    ('00000000009', 'Pura 70', '990000000000009', 'SER-PURA-009', '2025-01-30', 5000.00),
    ('00000000010', 'K62', '990000000000010', 'SER-K62-010', '2025-02-25', 1200.00),
    ('00000000011', 'Xperia 10 V', '990000000000011', 'SER-XP10-011', '2025-03-14', 2800.00),
    ('00000000012', 'Zenfone 10', '990000000000012', 'SER-ZF10-012', '2025-04-09', 4000.00),
    ('00000000013', 'Realme 12 Pro', '990000000000013', 'SER-R12P-013', '2025-01-19', 2500.00),
    ('00000000014', 'Reno 11', '990000000000014', 'SER-REN11-014', '2025-02-28', 2700.00),
    ('00000000015', 'OnePlus 12', '990000000000015', 'SER-OP12-015', '2025-03-12', 5500.00),
    ('00000000016', 'G42', '990000000000016', 'SER-G42-016', '2025-04-21', 1300.00),
    ('00000000017', 'Pixel 8', '990000000000017', 'SER-PX8-017', '2025-01-25', 3800.00),
    ('00000000018', 'TCL 40', '990000000000018', 'SER-TCL40-018', '2025-02-19', 1100.00),
    ('00000000019', 'Note 30', '990000000000019', 'SER-N30-019', '2025-03-27', 1500.00),
    ('00000000020', 'Honor 90', '990000000000020', 'SER-H90-020', '2025-04-13', 2900.00)
) AS v(nr_cpf, nm_modelo, nr_imei, nr_serie, dt_aquisicao, vl_nota_fiscal)
INNER JOIN dbo.cliente c ON c.nr_cpf = v.nr_cpf
INNER JOIN dbo.modelo_aparelho m ON m.nm_modelo = v.nm_modelo
WHERE NOT EXISTS (SELECT 1 FROM dbo.aparelho_segurado a WHERE a.nr_imei = v.nr_imei);
GO

/* 8. PLANO_COBERTURA */
INSERT INTO dbo.plano_cobertura (cd_plano, cd_cobertura, vl_limite_indenizacao)
SELECT p.cd_plano, c.cd_cobertura, v.vl_limite_indenizacao
FROM (VALUES
    ('Basico', 'Roubo', 3000.00), ('Basico', 'Furto qualificado', 3000.00),
    ('Intermediario', 'Roubo', 4000.00), ('Intermediario', 'Danos acidentais', 2500.00),
    ('Intermediario', 'Quebra de tela', 1500.00), ('Premium', 'Roubo', 6000.00),
    ('Premium', 'Furto qualificado', 6000.00), ('Premium', 'Danos por liquidos', 3000.00),
    ('Premium', 'Quebra de tela', 2500.00), ('Completo', 'Roubo', 7000.00),
    ('Completo', 'Danos acidentais', 4000.00), ('Completo', 'Danos por liquidos', 3500.00),
    ('Completo', 'Perda total', 7000.00), ('Essencial', 'Roubo', 2000.00),
    ('Essencial', 'Furto qualificado', 2000.00), ('Protecao Total', 'Roubo', 8000.00),
    ('Protecao Total', 'Danos acidentais', 5000.00), ('Smart Plus', 'Quebra de tela', 2000.00),
    ('Smart Max', 'Danos por liquidos', 4000.00), ('Gold', 'Substituicao do aparelho', 6000.00)
) AS v(nm_plano, nm_cobertura, vl_limite_indenizacao)
INNER JOIN dbo.plano_seguro p ON p.nm_plano = v.nm_plano
INNER JOIN dbo.cobertura c ON c.nm_cobertura = v.nm_cobertura
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.plano_cobertura pc WHERE pc.cd_plano = p.cd_plano AND pc.cd_cobertura = c.cd_cobertura
);
GO

/* 9. APÓLICES */
INSERT INTO dbo.apolice (cd_cliente, cd_aparelho, cd_plano, dt_inicio_vigencia, dt_fim_vigencia, vl_franquia, vl_premio_total, st_apolice)
SELECT c.cd_cliente, a.cd_aparelho, p.cd_plano, v.dt_inicio, v.dt_fim, v.vl_franquia, v.vl_premio, v.st_apolice
FROM (VALUES
    ('00000000001', '990000000000001', 'Premium', '2025-05-01', '2026-05-01', 450.00, 900.00, 1),
    ('00000000002', '990000000000002', 'Completo', '2025-05-02', '2026-05-02', 420.00, 850.00, 1),
    ('00000000003', '990000000000003', 'Basico', '2025-05-03', '2026-05-03', 240.00, 480.00, 1),
    ('00000000004', '990000000000004', 'Essencial', '2025-05-04', '2026-05-04', 210.00, 420.00, 1),
    ('00000000005', '990000000000005', 'Protecao Total', '2025-05-05', '2026-05-05', 620.00, 1200.00, 1),
    ('00000000006', '990000000000006', 'Intermediario', '2025-05-06', '2026-05-06', 220.00, 500.00, 1),
    ('00000000007', '990000000000007', 'Smart Max', '2025-05-07', '2026-05-07', 350.00, 750.00, 1),
    ('00000000008', '990000000000008', 'Smart Plus', '2025-05-08', '2026-05-08', 230.00, 550.00, 1),
    ('00000000009', '990000000000009', 'Gold', '2025-05-09', '2026-05-09', 500.00, 1000.00, 1),
    ('00000000010', '990000000000010', 'Bronze', '2025-05-10', '2026-05-10', 120.00, 300.00, 1),
    ('00000000011', '990000000000011', 'Silver', '2025-05-11', '2026-05-11', 280.00, 600.00, 1),
    ('00000000012', '990000000000012', 'Executivo', '2025-05-12', '2026-05-12', 400.00, 850.00, 1),
    ('00000000013', '990000000000013', 'Avancado', '2025-05-13', '2026-05-13', 250.00, 550.00, 1),
    ('00000000014', '990000000000014', 'Digital', '2025-05-14', '2026-05-14', 270.00, 580.00, 1),
    ('00000000015', '990000000000015', 'Premium Plus', '2025-05-15', '2026-05-15', 550.00, 1100.00, 1),
    ('00000000016', '990000000000016', 'Economico', '2025-05-16', '2026-05-16', 130.00, 320.00, 1),
    ('00000000017', '990000000000017', 'Corporativo', '2025-05-17', '2026-05-17', 380.00, 800.00, 1),
    ('00000000018', '990000000000018', 'Familiar', '2025-05-18', '2026-05-18', 110.00, 280.00, 1),
    ('00000000019', '990000000000019', 'Flexivel', '2025-05-19', '2026-05-19', 150.00, 350.00, 1),
    ('00000000020', '990000000000020', 'Gold', '2025-05-20', '2026-05-20', 290.00, 650.00, 1)
) AS v(nr_cpf, nr_imei, nm_plano, dt_inicio, dt_fim, vl_franquia, vl_premio, st_apolice)
INNER JOIN dbo.cliente c ON c.nr_cpf = v.nr_cpf
INNER JOIN dbo.aparelho_segurado a ON a.nr_imei = v.nr_imei
INNER JOIN dbo.plano_seguro p ON p.nm_plano = v.nm_plano
WHERE NOT EXISTS (SELECT 1 FROM dbo.apolice ap WHERE ap.cd_aparelho = a.cd_aparelho);
GO

/* 10. PARCELAS DAS APÓLICES */
INSERT INTO dbo.parcela_apolice (cd_apolice, nr_parcela, dt_vencimento, vl_parcela, dt_pagamento, st_pagamento)
SELECT ap.cd_apolice, v.nr_parcela, v.dt_vencimento, v.vl_parcela, v.dt_pagamento, v.st_pagamento
FROM (VALUES
    ('00000000001', 1, '2025-06-01', 75.00, '2025-05-30', 1),
    ('00000000002', 1, '2025-06-02', 70.83, '2025-06-02', 1),
    ('00000000003', 1, '2025-06-03', 40.00, NULL, 0),
    ('00000000004', 1, '2025-06-04', 35.00, NULL, 0),
    ('00000000005', 1, '2025-06-05', 100.00, '2025-06-05', 1),
    ('00000000006', 1, '2025-06-06', 41.67, NULL, 0),
    ('00000000007', 1, '2025-06-07', 62.50, '2025-06-07', 1),
    ('00000000008', 1, '2025-06-08', 45.83, NULL, 0),
    ('00000000009', 1, '2025-06-09', 83.33, '2025-06-09', 1),
    ('00000000010', 1, '2025-06-10', 25.00, NULL, 0),
    ('00000000011', 1, '2025-06-11', 50.00, '2025-06-11', 1),
    ('00000000012', 1, '2025-06-12', 70.83, NULL, 0),
    ('00000000013', 1, '2025-06-13', 45.83, '2025-06-13', 1),
    ('00000000014', 1, '2025-06-14', 48.33, NULL, 0),
    ('00000000015', 1, '2025-06-15', 91.67, '2025-06-15', 1),
    ('00000000016', 1, '2025-06-16', 26.67, NULL, 0),
    ('00000000017', 1, '2025-06-17', 66.67, '2025-06-17', 1),
    ('00000000018', 1, '2025-06-18', 23.33, NULL, 0),
    ('00000000019', 1, '2025-06-19', 29.17, '2025-06-19', 1),
    ('00000000020', 1, '2025-06-20', 54.17, NULL, 0)
) AS v(nr_cpf, nr_parcela, dt_vencimento, vl_parcela, dt_pagamento, st_pagamento)
INNER JOIN dbo.cliente c ON c.nr_cpf = v.nr_cpf
INNER JOIN dbo.aparelho_segurado a ON a.cd_cliente = c.cd_cliente
INNER JOIN dbo.apolice ap ON ap.cd_aparelho = a.cd_aparelho
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.parcela_apolice pa WHERE pa.cd_apolice = ap.cd_apolice AND pa.nr_parcela = v.nr_parcela
);
GO

/* 11. SINISTROS */
INSERT INTO dbo.sinistro (cd_apolice, cd_cobertura, cd_assistencia, dt_ocorrencia, ds_relato_ocorrencia, vl_prejuizo_estimado, vl_franquia_paga, st_sinistro)
SELECT ap.cd_apolice, co.cd_cobertura, at.cd_assistencia, v.dt_ocorrencia, v.ds_relato, v.vl_prejuizo, v.vl_franquia, v.st_sinistro
FROM (VALUES
    ('00000000001', 'Roubo', 'Assistencia Tech Sul', '2025-06-10T14:30:00', 'Aparelho roubado durante deslocamento.', 4500.00, 450.00, 3),
    ('00000000002', 'Quebra de tela', 'Smart Repair', '2025-06-12T10:15:00', 'Tela danificada apos queda.', 1200.00, 420.00, 2),
    ('00000000003', 'Danos acidentais', 'Mobile Center', '2025-06-15T16:20:00', 'Aparelho sofreu impacto no solo.', 800.00, 240.00, 1),
    ('00000000004', 'Roubo', NULL, '2025-06-18T20:00:00', 'Aparelho roubado em via publica.', 1400.00, 210.00, 3),
    ('00000000005', 'Furto qualificado', NULL, '2025-06-20T11:40:00', 'Aparelho furtado apos arrombamento.', 6200.00, 620.00, 2),
    ('00000000006', 'Danos por liquidos', 'Repara Smart', '2025-06-22T09:30:00', 'Contato acidental com liquido.', 900.00, 220.00, 1),
    ('00000000007', 'Quebra de tela', 'Tech Solutions', '2025-06-25T13:10:00', 'Display trincado apos queda.', 1500.00, 350.00, 3),
    ('00000000008', 'Danos acidentais', 'Cell Assist', '2025-06-27T17:45:00', 'Aparelho caiu durante utilizacao.', 1000.00, 230.00, 2),
    ('00000000009', 'Roubo', NULL, '2025-06-29T22:10:00', 'Roubo registrado mediante boletim.', 5000.00, 500.00, 4),
    ('00000000010', 'Furto qualificado', NULL, '2025-07-01T08:20:00', 'Aparelho furtado em estabelecimento.', 1200.00, 120.00, 1),
    ('00000000011', 'Danos eletricos', 'Phone Care', '2025-07-03T12:00:00', 'Aparelho apresentou falha eletrica.', 1100.00, 280.00, 2),
    ('00000000012', 'Danos na camera', 'Smart Fix', '2025-07-05T15:30:00', 'Camera traseira deixou de funcionar.', 700.00, 400.00, 3),
    ('00000000013', 'Quebra de tela', 'Tecno Celular', '2025-07-08T18:15:00', 'Tela quebrada em acidente domestico.', 1300.00, 250.00, 1),
    ('00000000014', 'Danos no conector', 'Center Mobile', '2025-07-10T10:00:00', 'Conector de carregamento danificado.', 500.00, 270.00, 2),
    ('00000000015', 'Roubo', NULL, '2025-07-12T21:30:00', 'Roubo do aparelho durante viagem.', 5500.00, 550.00, 3),
    ('00000000016', 'Falha de bateria', 'Master Phone', '2025-07-14T09:45:00', 'Bateria apresentou defeito.', 450.00, 130.00, 1),
    ('00000000017', 'Danos na placa', 'Help Smartphone', '2025-07-16T14:00:00', 'Falha na placa principal.', 1800.00, 380.00, 2),
    ('00000000018', 'Danos no alto-falante', 'Reparo Express', '2025-07-18T11:25:00', 'Alto-falante parou de funcionar.', 350.00, 110.00, 3),
    ('00000000019', 'Danos no display', 'Phone Expert', '2025-07-20T16:40:00', 'Display apresentou falha apos impacto.', 600.00, 150.00, 1),
    ('00000000020', 'Substituicao do aparelho', 'Smart Doctor', '2025-07-22T19:00:00', 'Aparelho apresentou perda total.', 1500.00, 290.00, 2)
) AS v(nr_cpf, nm_cobertura, nm_assistencia, dt_ocorrencia, ds_relato, vl_prejuizo, vl_franquia, st_sinistro)
INNER JOIN dbo.cliente c ON c.nr_cpf = v.nr_cpf
INNER JOIN dbo.apolice ap ON ap.cd_cliente = c.cd_cliente
INNER JOIN dbo.cobertura co ON co.nm_cobertura = v.nm_cobertura
LEFT JOIN dbo.assistencia_tecnica at ON at.nm_razao_social = v.nm_assistencia
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.sinistro s WHERE s.cd_apolice = ap.cd_apolice AND s.dt_ocorrencia = v.dt_ocorrencia
);
GO
```

---

## Consultas Avançadas Baseadas em Regras de Negócio

### Consulta 1 — Margem Operacional e Sinistralidade por Plano
**Pergunta:** Quais planos de seguro geram maior margem operacional líquida (prêmio arrecadado menos prejuízo líquido descontada a franquia), qual o ranking de lucratividade de cada plano e quais possuem sinistralidade acima da média geral da seguradora?  
**Responsável:** Jesli Damasio Martins

```sql
WITH ReceitaPorPlano AS (
    SELECT
        p.cd_plano,
        p.nm_plano,
        p.pc_franquia,
        COUNT(DISTINCT a.cd_apolice) AS qtd_apolices,
        SUM(a.vl_premio_total) AS receita_premios
    FROM dbo.plano_seguro p
    INNER JOIN dbo.apolice a ON a.cd_plano = p.cd_plano
    WHERE a.st_apolice IN (1, 4)
    GROUP BY p.cd_plano, p.nm_plano, p.pc_franquia
),
SinistrosPorPlano AS (
    SELECT
        a.cd_plano,
        COUNT(s.cd_sinistro) AS qtd_sinistros,
        ISNULL(SUM(s.vl_prejuizo_estimado - s.vl_franquia_paga), 0) AS custo_liquido_indenizacao
    FROM dbo.apolice a
    LEFT JOIN dbo.sinistro s ON s.cd_apolice = a.cd_apolice AND s.st_sinistro <> 4
    GROUP BY a.cd_plano
),
ConsolidadoNegocio AS (
    SELECT
        r.cd_plano,
        r.nm_plano,
        r.qtd_apolices,
        sp.qtd_sinistros,
        r.receita_premios,
        sp.custo_liquido_indenizacao,
        (r.receita_premios - sp.custo_liquido_indenizacao) AS margem_operacional,
        CAST((sp.custo_liquido_indenizacao / NULLIF(r.receita_premios, 0)) * 100 AS DECIMAL(6,2)) AS indice_sinistralidade_pct
    FROM ReceitaPorPlano r
    INNER JOIN SinistrosPorPlano sp ON sp.cd_plano = r.cd_plano
)
SELECT
    DENSE_RANK() OVER (ORDER BY c.margem_operacional DESC) AS ranking_lucratividade,
    c.nm_plano,
    c.qtd_apolices,
    c.qtd_sinistros,
    c.receita_premios,
    c.custo_liquido_indenizacao,
    c.margem_operacional,
    c.indice_sinistralidade_pct,
    CAST(AVG(c.indice_sinistralidade_pct) OVER () AS DECIMAL(6,2)) AS media_geral_sinistralidade_pct,
    CASE
        WHEN c.indice_sinistralidade_pct > (SELECT AVG(c2.indice_sinistralidade_pct) FROM ConsolidadoNegocio c2)
            THEN 'ALERTA: Sinistralidade acima da média'
        ELSE 'Saudável'
    END AS diagnostico_atuarial
FROM ConsolidadoNegocio c
ORDER BY ranking_lucratividade;
GO
```

---

### Consulta 2 — Desempenho e SLA das Assistências Técnicas por Estado (UF)
**Pergunta:** Qual o desempenho de cada assistência técnica ativa em volume de atendimentos, ticket médio de reparo, tempo médio entre o aviso do cliente e a conclusão do sinistro, e como cada unidade se posiciona no ranking estadual (UF)?  
**Responsável:** João Victor Santa Catarina

```sql
WITH ConclusaoSinistro AS (
    SELECT h.cd_sinistro, MIN(h.dt_mudanca) AS dt_conclusao
    FROM dbo.historico_sinistro h
    WHERE h.st_novo = 3
    GROUP BY h.cd_sinistro
),
MetricasAssistencia AS (
    SELECT
        at.cd_assistencia,
        at.nm_razao_social,
        at.ds_cidade,
        at.sg_uf,
        COUNT(s.cd_sinistro) AS total_atendimentos,
        SUM(CASE WHEN s.st_sinistro = 3 THEN 1 ELSE 0 END) AS atendimentos_concluidos,
        CAST(ISNULL(AVG(s.vl_prejuizo_estimado), 0) AS DECIMAL(10,2)) AS ticket_medio_reparo,
        CAST(ISNULL(AVG(DATEDIFF(HOUR, s.dt_aviso, cs.dt_conclusao) / 24.0), 0) AS DECIMAL(6,1)) AS tempo_medio_dias_sla
    FROM dbo.assistencia_tecnica at
    LEFT JOIN dbo.sinistro s ON s.cd_assistencia = at.cd_assistencia
    LEFT JOIN ConclusaoSinistro cs ON cs.cd_sinistro = s.cd_sinistro
    WHERE at.fl_ativa = 1
    GROUP BY at.cd_assistencia, at.nm_razao_social, at.ds_cidade, at.sg_uf
)
SELECT
    m.sg_uf,
    RANK() OVER (PARTITION BY m.sg_uf ORDER BY m.atendimentos_concluidos DESC, m.tempo_medio_dias_sla ASC) AS ranking_no_estado,
    m.nm_razao_social,
    m.ds_cidade,
    m.total_atendimentos,
    m.atendimentos_concluidos,
    m.ticket_medio_reparo,
    m.tempo_medio_dias_sla,
    (SELECT COUNT(*) FROM dbo.sinistro s_pend WHERE s_pend.cd_assistencia = m.cd_assistencia AND s_pend.st_sinistro IN (1, 2)) AS fila_atual_aberta
FROM MetricasAssistencia m
ORDER BY m.sg_uf, ranking_no_estado;
GO
```

---

### Consulta 3 — Detecção de Sinistros Precoces e Reincidência de Clientes
**Pergunta:** Quais clientes acionaram o seguro em menos de 45 dias após o início da vigência (risco de sinistro precoce) ou possuem múltiplos sinistros, e qual o intervalo em dias entre ocorrências consecutivas do mesmo segurado?  
**Responsável:** José Victor Cordova Fernandes

```sql
WITH HistoricoOcorrenciasCliente AS (
    SELECT
        c.cd_cliente,
        c.nm_cliente,
        c.nr_cpf,
        a.cd_apolice,
        a.dt_inicio_vigencia,
        s.cd_sinistro,
        s.dt_ocorrencia,
        cob.nm_cobertura,
        s.vl_prejuizo_estimado,
        DATEDIFF(DAY, a.dt_inicio_vigencia, CAST(s.dt_ocorrencia AS DATE)) AS dias_desde_contratacao,
        LAG(s.dt_ocorrencia) OVER (PARTITION BY c.cd_cliente ORDER BY s.dt_ocorrencia) AS dt_sinistro_anterior,
        COUNT(s.cd_sinistro) OVER (PARTITION BY c.cd_cliente) AS total_sinistros_cliente
    FROM dbo.cliente c
    INNER JOIN dbo.apolice a ON a.cd_cliente = c.cd_cliente
    INNER JOIN dbo.sinistro s ON s.cd_apolice = a.cd_apolice
    INNER JOIN dbo.cobertura cob ON cob.cd_cobertura = s.cd_cobertura
)
SELECT
    h.cd_cliente,
    h.nm_cliente,
    h.nr_cpf,
    h.cd_apolice,
    h.cd_sinistro,
    h.nm_cobertura,
    h.dt_ocorrencia,
    h.dias_desde_contratacao,
    ISNULL(DATEDIFF(DAY, h.dt_sinistro_anterior, h.dt_ocorrencia), 0) AS dias_entre_sinistros,
    h.total_sinistros_cliente,
    h.vl_prejuizo_estimado,
    CASE
        WHEN h.dias_desde_contratacao <= 45 AND h.total_sinistros_cliente > 1 THEN 'CRÍTICO: Sinistro Precoce + Reincidência'
        WHEN h.dias_desde_contratacao <= 45 THEN 'ALTO: Sinistro em <= 45 dias de vigência'
        WHEN h.total_sinistros_cliente > 1 THEN 'MÉDIO: Cliente Reincidente'
        ELSE 'Normal'
    END AS classificacao_risco
FROM HistoricoOcorrenciasCliente h
WHERE h.dias_desde_contratacao <= 45
   OR h.total_sinistros_cliente > 1
   OR h.vl_prejuizo_estimado > (SELECT AVG(vl_prejuizo_estimado) * 1.5 FROM dbo.sinistro)
ORDER BY h.total_sinistros_cliente DESC, h.dias_desde_contratacao ASC;
GO
```

---

### Consulta 4 — Registro Automatizado de Sinistro e Cálculo Financeiro de Indenização
**Pergunta:** Como automatizar o registro de um novo sinistro validando vigência e cobertura contratada, e retornar imediatamente o resumo financeiro com teto de indenização, franquia calculada e valor líquido a pagar?  
**Responsável:** Kalyel Soares Ribeiro

```sql
EXEC dbo.sp_registrar_sinistro
    @cd_apolice = 1,
    @cd_cobertura = 1,
    @cd_assistencia = 1,
    @dt_ocorrencia = '2025-07-10T10:30:00',
    @ds_relato_ocorrencia = 'Aparelho subtraído mediante roubo em via pública conforme B.O.',
    @vl_prejuizo_estimado = 4200.00;
GO

WITH UltimoSinistro AS (
    SELECT TOP 1 s.cd_sinistro, s.cd_apolice, s.cd_cobertura, s.dt_ocorrencia, s.vl_prejuizo_estimado
    FROM dbo.sinistro s
    ORDER BY s.cd_sinistro DESC
)
SELECT
    us.cd_sinistro,
    c.nm_cliente,
    m.nm_modelo,
    p.nm_plano,
    cob.nm_cobertura,
    us.vl_prejuizo_estimado,
    pc.vl_limite_indenizacao AS teto_cobertura_plano,
    dbo.fn_calcular_franquia(m.vl_mercado_referencia, p.pc_franquia) AS franquia_devida_cliente,
    CASE
        WHEN us.vl_prejuizo_estimado > pc.vl_limite_indenizacao
            THEN pc.vl_limite_indenizacao - dbo.fn_calcular_franquia(m.vl_mercado_referencia, p.pc_franquia)
        ELSE us.vl_prejuizo_estimado - dbo.fn_calcular_franquia(m.vl_mercado_referencia, p.pc_franquia)
    END AS valor_liquido_indenizacao_seguradora
FROM UltimoSinistro us
INNER JOIN dbo.apolice a ON a.cd_apolice = us.cd_apolice
INNER JOIN dbo.cliente c ON c.cd_cliente = a.cd_cliente
INNER JOIN dbo.aparelho_segurado aps ON aps.cd_aparelho = a.cd_aparelho
INNER JOIN dbo.modelo_aparelho m ON m.cd_modelo = aps.cd_modelo
INNER JOIN dbo.plano_seguro p ON p.cd_plano = a.cd_plano
INNER JOIN dbo.cobertura cob ON cob.cd_cobertura = us.cd_cobertura
INNER JOIN dbo.plano_cobertura pc ON pc.cd_plano = a.cd_plano AND pc.cd_cobertura = us.cd_cobertura;
GO
```

---

### Consulta 5 — Análise de Inadimplência (Curva ABC/Pareto) e Cruzamento com Sinistros
**Pergunta:** Quais clientes possuem parcelas vencidas e não pagas em apólices ativas, qual o percentual acumulado da inadimplência (Curva ABC/Pareto) e se algum desses inadimplentes já possui sinistro registrado?  
**Responsável:** Tiago Albuquerque Portella

```sql
WITH InadimplenciaCliente AS (
    SELECT
        c.cd_cliente,
        c.nm_cliente,
        c.nr_telefone,
        a.cd_apolice,
        COUNT(pa.cd_parcela) AS qtd_parcelas_vencidas,
        SUM(pa.vl_parcela) AS valor_total_em_atraso,
        MAX(DATEDIFF(DAY, pa.dt_vencimento, GETDATE())) AS maior_atraso_dias
    FROM dbo.cliente c
    INNER JOIN dbo.apolice a ON a.cd_cliente = c.cd_cliente
    INNER JOIN dbo.parcela_apolice pa ON pa.cd_apolice = a.cd_apolice
    WHERE a.st_apolice = 1
      AND pa.st_pagamento IN (0, 2)
      AND pa.dt_vencimento < CAST(GETDATE() AS DATE)
    GROUP BY c.cd_cliente, c.nm_cliente, c.nr_telefone, a.cd_apolice
)
SELECT
    i.cd_cliente,
    i.nm_cliente,
    i.nr_telefone,
    i.cd_apolice,
    i.qtd_parcelas_vencidas,
    i.maior_atraso_dias,
    i.valor_total_em_atraso,
    CAST(
        (SUM(i.valor_total_em_atraso) OVER (ORDER BY i.valor_total_em_atraso DESC ROWS UNBOUNDED PRECEDING)
        / NULLIF(SUM(i.valor_total_em_atraso) OVER (), 0)) * 100
        AS DECIMAL(6,2)
    ) AS pct_acumulado_pareto,
    CASE
        WHEN EXISTS (SELECT 1 FROM dbo.sinistro s WHERE s.cd_apolice = i.cd_apolice)
            THEN 'SIM — Bloquear indenização até quitação'
        ELSE 'Não possui sinistro'
    END AS risco_sinistro_inadimplente
FROM InadimplenciaCliente i
ORDER BY i.valor_total_em_atraso DESC;
GO
```

---

### Consulta 6 — Exposição Financeira da Carteira e Franquia Média por Modelo
**Pergunta:** Considerando o valor de referência de cada modelo e a função `dbo.fn_calcular_franquia`, qual a franquia média por aparelho segurado nos planos ativos e quais modelos concentram maior exposição financeira?  
**Responsável:** Tiago Albuquerque Portella

```sql
WITH ExposicaoModelos AS (
    SELECT
        f.nm_fabricante,
        m.cd_modelo,
        m.nm_modelo,
        m.vl_mercado_referencia,
        COUNT(aps.cd_aparelho) AS qtd_aparelhos_segurados,
        SUM(aps.vl_nota_fiscal) AS capital_total_segurado,
        AVG(dbo.fn_calcular_franquia(m.vl_mercado_referencia, p.pc_franquia)) AS franquia_media_calculada
    FROM dbo.fabricante f
    INNER JOIN dbo.modelo_aparelho m ON m.cd_fabricante = f.cd_fabricante
    INNER JOIN dbo.aparelho_segurado aps ON aps.cd_modelo = m.cd_modelo
    INNER JOIN dbo.apolice a ON a.cd_aparelho = aps.cd_aparelho
    INNER JOIN dbo.plano_seguro p ON p.cd_plano = a.cd_plano
    WHERE a.st_apolice = 1
    GROUP BY f.nm_fabricante, m.cd_modelo, m.nm_modelo, m.vl_mercado_referencia
)
SELECT
    e.nm_fabricante,
    e.nm_modelo,
    e.qtd_aparelhos_segurados,
    e.vl_mercado_referencia,
    CAST(e.franquia_media_calculada AS DECIMAL(10,2)) AS franquia_media_fn,
    e.capital_total_segurado,
    CAST(PERCENT_RANK() OVER (ORDER BY e.capital_total_segurado ASC) * 100 AS DECIMAL(5,1)) AS percentil_exposicao_carteira
FROM ExposicaoModelos e
WHERE e.capital_total_segurado >= (SELECT AVG(vl_nota_fiscal) FROM dbo.aparelho_segurado)
ORDER BY e.capital_total_segurado DESC;
GO
```
