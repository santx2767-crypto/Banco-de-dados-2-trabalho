# 📚 Dicionário de Dados — Modelo Físico (`SeguroSmartphone`)

## 1. `dbo.cliente`
Armazena os dados cadastrais dos clientes contratantes dos seguros de smartphones.

| Coluna | Tipo | Min / Max | Nulidade | Chave | Descrição e Validação do Tipo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cd_cliente` | `INT` | `1` – `2.147.483.647` (`IDENTITY`) | `NOT NULL` | **PK** | Identificador único do cliente. Adequado para grande volume cadastral. |
| `nm_cliente` | `VARCHAR(100)` | `3` – `100` chars | `NOT NULL` | — | Nome completo do cliente. Tamanho adequado sem desperdício. |
| `nr_cpf` | `CHAR(11)` | `11` chars fixos | `NOT NULL` | `UNIQUE` | CPF sem pontuação. `CHAR(11)` é exato para tamanho fixo. |
| `ds_email` | `VARCHAR(100)` | `5` – `100` chars | `NOT NULL` | — | E-mail de contato do cliente. |
| `nr_telefone` | `VARCHAR(15)` | `10` – `15` chars | `NOT NULL` | — | Telefone celular/fixo com DDD. |
| `dt_nascimento` | `DATE` | `0001-01-01` – `9999-12-31` | `NOT NULL` | — | Data de nascimento (3 bytes, sem hora). |
| `dt_cadastro` | `DATETIME` | `1753-01-01` – `9999-12-31` | `NOT NULL` | — | Data/hora de cadastro (`DEFAULT GETDATE()`). |

---

## 2. `dbo.fabricante`
Tabela de domínio com os fabricantes/marcas dos smartphones.

| Coluna | Tipo | Min / Max | Nulidade | Chave | Descrição e Validação do Tipo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cd_fabricante` | `TINYINT` | `1` – `255` (`IDENTITY`) | `NOT NULL` | **PK** | Identificador do fabricante (1 byte, ideal para domínio pequeno). |
| `nm_fabricante` | `VARCHAR(50)` | `2` – `50` chars | `NOT NULL` | `UNIQUE` | Nome comercial da marca (ex.: Apple, Samsung). |

---

## 3. `dbo.modelo_aparelho`
Catálogo de modelos de smartphones vinculados a cada fabricante e seus valores de referência.

| Coluna | Tipo | Min / Max | Nulidade | Chave | Descrição e Validação do Tipo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cd_modelo` | `SMALLINT` | `1` – `32.767` (`IDENTITY`) | `NOT NULL` | **PK** | Identificador do modelo (2 bytes, comporta até 32.767 modelos). |
| `cd_fabricante` | `TINYINT` | `1` – `255` | `NOT NULL` | **FK** | Referência a `dbo.fabricante(cd_fabricante)`. |
| `nm_modelo` | `VARCHAR(80)` | `2` – `80` chars | `NOT NULL` | — | Nome comercial do modelo (ex.: iPhone 15 Pro). |
| `vl_mercado_referencia` | `DECIMAL(10,2)` | `0,01` – `99.999.999,99` (`CHECK > 0`) | `NOT NULL` | — | Valor de referência de mercado com precisão monetária exata. |

---

## 4. `dbo.aparelho_segurado`
Registra os aparelhos individuais pertencentes aos clientes.

| Coluna | Tipo | Min / Max | Nulidade | Chave | Descrição e Validação do Tipo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cd_aparelho` | `INT` | `1` – `2.147.483.647` (`IDENTITY`) | `NOT NULL` | **PK** | Identificador único do aparelho segurado. |
| `cd_cliente` | `INT` | `1` – `2.147.483.647` | `NOT NULL` | **FK** | Proprietário do aparelho (`dbo.cliente`). |
| `cd_modelo` | `SMALLINT` | `1` – `32.767` | `NOT NULL` | **FK** | Modelo do aparelho (`dbo.modelo_aparelho`). |
| `nr_imei` | `CHAR(15)` | `15` chars fixos | `NOT NULL` | `UNIQUE` | IMEI internacional único (padrão fixo de 15 dígitos). |
| `nr_serie` | `VARCHAR(30)` | `0` – `30` chars | `NULL` | — | Número de série opcional do fabricante. |
| `dt_aquisicao` | `DATE` | `0001-01-01` – `9999-12-31` | `NOT NULL` | — | Data de emissão da nota fiscal de compra. |
| `vl_nota_fiscal` | `DECIMAL(10,2)` | `0,01` – `99.999.999,99` (`CHECK > 0`) | `NOT NULL` | — | Valor da nota fiscal do aparelho. |

---

## 5. `dbo.plano_seguro`
Planos comerciais de seguro, percentual padrão de franquia e status de disponibilidade.

| Coluna | Tipo | Min / Max | Nulidade | Chave | Descrição e Validação do Tipo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cd_plano` | `TINYINT` | `1` – `255` (`IDENTITY`) | `NOT NULL` | **PK** | Identificador do plano (1 byte, ideal para catálogo de planos). |
| `nm_plano` | `VARCHAR(50)` | `2` – `50` chars | `NOT NULL` | — | Nome comercial do plano (ex.: Básico, Premium). |
| `ds_descricao` | `VARCHAR(200)` | `5` – `200` chars | `NOT NULL` | — | Descrição resumida do plano. |
| `pc_franquia` | `DECIMAL(5,2)` | `0,00` – `100,00` (`DEFAULT 15.00`) | `NOT NULL` | — | Percentual de franquia (`CHECK BETWEEN 0 AND 100`). |
| `fl_ativo` | `BIT` | `0` ou `1` (`DEFAULT 1`) | `NOT NULL` | — | Flag booleana se o plano está ativo (`1=Sim`, `0=Não`). |

---

## 6. `dbo.cobertura`
Tipos de coberturas securitárias disponíveis (roubo, furto qualificado, quebra de tela, etc.).

| Coluna | Tipo | Min / Max | Nulidade | Chave | Descrição e Validação do Tipo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cd_cobertura` | `TINYINT` | `1` – `255` (`IDENTITY`) | `NOT NULL` | **PK** | Identificador da cobertura (1 byte). |
| `nm_cobertura` | `VARCHAR(60)` | `3` – `60` chars | `NOT NULL` | — | Nome da cobertura securitária. |
| `ds_cobertura` | `VARCHAR(255)` | `5` – `255` chars | `NOT NULL` | — | Detalhamento do evento coberto. |

---

## 7. `dbo.plano_cobertura`
Tabela associativa (`N:N`) entre planos e coberturas com limites de indenização.

| Coluna | Tipo | Min / Max | Nulidade | Chave | Descrição e Validação do Tipo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cd_plano` | `TINYINT` | `1` – `255` | `NOT NULL` | **PK / FK** | Referência a `dbo.plano_seguro(cd_plano)`. |
| `cd_cobertura` | `TINYINT` | `1` – `255` | `NOT NULL` | **PK / FK** | Referência a `dbo.cobertura(cd_cobertura)`. |
| `vl_limite_indenizacao` | `DECIMAL(10,2)` | `0,01` – `99.999.999,99` (`CHECK > 0`) | `NOT NULL` | — | Teto de indenização para a cobertura no plano. |

---

## 8. `dbo.apolice`
Contratos de seguro emitidos, relacionando cliente, aparelho, plano, vigência e valores.

| Coluna | Tipo | Min / Max | Nulidade | Chave | Descrição e Validação do Tipo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cd_apolice` | `INT` | `1` – `2.147.483.647` (`IDENTITY`) | `NOT NULL` | **PK** | Identificador único da apólice. |
| `cd_cliente` | `INT` | `1` – `2.147.483.647` | `NOT NULL` | **FK** | Cliente titular (`dbo.cliente`). |
| `cd_aparelho` | `INT` | `1` – `2.147.483.647` | `NOT NULL` | **FK** | Aparelho segurado (`dbo.aparelho_segurado`). |
| `cd_plano` | `TINYINT` | `1` – `255` | `NOT NULL` | **FK** | Plano contratado (`dbo.plano_seguro`). |
| `dt_emissao` | `DATETIME` | `1753-01-01` – `9999-12-31` | `NOT NULL` | — | Timestamp de emissão (`DEFAULT GETDATE()`). |
| `dt_inicio_vigencia` | `DATE` | `0001-01-01` – `9999-12-31` | `NOT NULL` | — | Data inicial da cobertura. |
| `dt_fim_vigencia` | `DATE` | `> dt_inicio_vigencia` | `NOT NULL` | — | Data final da cobertura (`CK_apolice_vigencia`). |
| `vl_franquia` | `DECIMAL(10,2)` | `0,00` – `99.999.999,99` (`DEFAULT 0`) | `NOT NULL` | — | Valor monetário da franquia da apólice. |
| `vl_premio_total` | `DECIMAL(10,2)` | `0,01` – `99.999.999,99` (`CHECK > 0`) | `NOT NULL` | — | Valor total do prêmio contratado. |
| `st_apolice` | `TINYINT` | `0` – `255` (`DEFAULT 1`) | `NOT NULL` | — | Status contratual (`1=Ativa`, `2=Suspensa`, `3=Cancelada`). |

---

## 9. `dbo.parcela_apolice`
Controle financeiro das parcelas de pagamento vinculadas a cada apólice.

| Coluna | Tipo | Min / Max | Nulidade | Chave | Descrição e Validação do Tipo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cd_parcela` | `INT` | `1` – `2.147.483.647` (`IDENTITY`) | `NOT NULL` | **PK** | Identificador único da parcela. |
| `cd_apolice` | `INT` | `1` – `2.147.483.647` | `NOT NULL` | **FK** | Apólice vinculada (`dbo.apolice`). |
| `nr_parcela` | `TINYINT` | `1` – `12` (`CHECK BETWEEN 1 AND 12`) | `NOT NULL` | — | Número sequencial da parcela (`1` a `12`). |
| `dt_vencimento` | `DATE` | `0001-01-01` – `9999-12-31` | `NOT NULL` | — | Data de vencimento da parcela. |
| `vl_parcela` | `DECIMAL(10,2)` | `0,01` – `99.999.999,99` (`CHECK > 0`) | `NOT NULL` | — | Valor monetário da parcela. |
| `dt_pagamento` | `DATE` | `0001-01-01` – `9999-12-31` | `NULL` | — | Data efetiva da baixa/pagamento (`NULL` se em aberto). |
| `st_pagamento` | `TINYINT` | `0` – `255` (`DEFAULT 0`) | `NOT NULL` | — | Status financeiro (`0=Pendente`, `1=Paga`, `2=Atrasada`). |

---

## 10. `dbo.assistencia_tecnica`
Cadastro das assistências técnicas credenciadas para reparo de smartphones.

| Coluna | Tipo | Min / Max | Nulidade | Chave | Descrição e Validação do Tipo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cd_assistencia` | `SMALLINT` | `1` – `32.767` (`IDENTITY`) | `NOT NULL` | **PK** | Identificador da assistência credenciada (2 bytes). |
| `nm_razao_social` | `VARCHAR(120)` | `3` – `120` chars | `NOT NULL` | — | Razão social da empresa credenciada. |
| `nr_cnpj` | `CHAR(14)` | `14` chars fixos | `NOT NULL` | `UNIQUE` | CNPJ apenas dígitos (`CHAR(14)` exato). |
| `nr_telefone` | `VARCHAR(15)` | `10` – `15` chars | `NOT NULL` | — | Telefone comercial de contato. |
| `ds_cidade` | `VARCHAR(60)` | `2` – `60` chars | `NOT NULL` | — | Município de localização. |
| `sg_uf` | `CHAR(2)` | `2` chars fixos | `NOT NULL` | — | Sigla do estado (`CHAR(2)` exato, ex.: `SC`). |
| `fl_ativa` | `BIT` | `0` ou `1` (`DEFAULT 1`) | `NOT NULL` | — | Indica se está ativa na rede credenciada. |

---

## 11. `dbo.sinistro`
Registro e acompanhamento das ocorrências de sinistro acionadas pelos clientes.

| Coluna | Tipo | Min / Max | Nulidade | Chave | Descrição e Validação do Tipo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cd_sinistro` | `INT` | `1` – `2.147.483.647` (`IDENTITY`) | `NOT NULL` | **PK** | Identificador único do sinistro. |
| `cd_apolice` | `INT` | `1` – `2.147.483.647` | `NOT NULL` | **FK** | Apólice acionada (`dbo.apolice`). |
| `cd_cobertura` | `TINYINT` | `1` – `255` | `NOT NULL` | **FK** | Cobertura acionada (`dbo.cobertura`). |
| `cd_assistencia` | `SMALLINT` | `1` – `32.767` | `NULL` | **FK** | Assistência designada (`NULL` em casos de roubo/furto). |
| `dt_ocorrencia` | `DATETIME` | `1753-01-01` – `9999-12-31` | `NOT NULL` | — | Data e hora exatas do sinistro. |
| `dt_aviso` | `DATETIME` | `1753-01-01` – `9999-12-31` | `NOT NULL` | — | Data e hora de comunicação (`DEFAULT GETDATE()`). |
| `ds_relato_ocorrencia` | `VARCHAR(1000)` | `5` – `1.000` chars | `NOT NULL` | — | Relato detalhado do ocorrido. |
| `vl_prejuizo_estimado` | `DECIMAL(10,2)` | `0,01` – `99.999.999,99` | `NOT NULL` | — | Valor estimado do prejuízo/reparo. |
| `vl_franquia_paga` | `DECIMAL(10,2)` | `0,00` – `99.999.999,99` (`DEFAULT 0`) | `NOT NULL` | — | Franquia paga pelo segurado. |
| `st_sinistro` | `TINYINT` | `0` – `255` (`DEFAULT 1`) | `NOT NULL` | — | Status (`1=Aberto`, `2=Em reparo`, `3=Concluído`, `4=Negado`). |

---

## 12. `dbo.historico_sinistro`
Tabela de auditoria alimentada pela trigger `trg_historico_sinistro` a cada mudança de status.

| Coluna | Tipo | Min / Max | Nulidade | Chave | Descrição e Validação do Tipo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cd_historico` | `INT` | `1` – `2.147.483.647` (`IDENTITY`) | `NOT NULL` | **PK** | Identificador único do registro de auditoria. |
| `cd_sinistro` | `INT` | `1` – `2.147.483.647` | `NOT NULL` | **FK** | Sinistro auditado (`dbo.sinistro`). |
| `st_anterior` | `TINYINT` | `0` – `255` | `NOT NULL` | — | Status anterior do sinistro. |
| `st_novo` | `TINYINT` | `0` – `255` | `NOT NULL` | — | Novo status aplicado ao sinistro. |
| `dt_mudanca` | `DATETIME` | `1753-01-01` – `9999-12-31` | `NOT NULL` | — | Timestamp da alteração (`DEFAULT GETDATE()`). |
| `ds_usuario` | `VARCHAR(50)` | `1` – `50` chars (`DEFAULT SUSER_NAME()`) | `NOT NULL` | — | Usuário do banco responsável pela operação. |
