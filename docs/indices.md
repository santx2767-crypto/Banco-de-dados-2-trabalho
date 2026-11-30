# ⚡ Índices do Modelo Físico (`SeguroSmartphone`)

Mapeamento completo dos **22 índices** presentes no modelo físico (12 *Clustered*, 3 *Non-Clustered Unique* e 7 *Non-Clustered* explícitos).

| # | Tabela | Nome do Índice | Tipo | Unique | Colunas Indexadas | Origem / Finalidade |
| :- | :--- | :--- | :--- | :---: | :--- | :--- |
| 1 | `cliente` | `PK_cliente` | **Clustered** | Sim | `cd_cliente` | Chave primária (`PRIMARY KEY`). |
| 2 | `cliente` | `UQ_cliente_nr_cpf` | **NonClustered** | Sim | `nr_cpf` | Restrição `UNIQUE` no CPF. |
| 3 | `fabricante` | `PK_fabricante` | **Clustered** | Sim | `cd_fabricante` | Chave primária (`PRIMARY KEY`). |
| 4 | `fabricante` | `UQ_fabricante_nm` | **NonClustered** | Sim | `nm_fabricante` | Restrição `UNIQUE` no nome do fabricante. |
| 5 | `modelo_aparelho` | `PK_modelo_aparelho` | **Clustered** | Sim | `cd_modelo` | Chave primária (`PRIMARY KEY`). |
| 6 | `aparelho_segurado` | `PK_aparelho_segurado` | **Clustered** | Sim | `cd_aparelho` | Chave primária (`PRIMARY KEY`). |
| 7 | `aparelho_segurado` | `UQ_aparelho_imei` | **NonClustered** | Sim | `nr_imei` | Restrição `UNIQUE` no IMEI do aparelho. |
| 8 | `aparelho_segurado` | `idx_aparelho_modelo` | **NonClustered** | Não | `cd_modelo` | Índice explícito para joins/filtros por modelo. |
| 9 | `plano_seguro` | `PK_plano_seguro` | **Clustered** | Sim | `cd_plano` | Chave primária (`PRIMARY KEY`). |
| 10 | `cobertura` | `PK_cobertura` | **Clustered** | Sim | `cd_cobertura` | Chave primária (`PRIMARY KEY`). |
| 11 | `plano_cobertura` | `PK_plano_cobertura` | **Clustered** | Sim | `cd_plano, cd_cobertura` | Chave primária composta (`PRIMARY KEY`). |
| 12 | `apolice` | `PK_apolice` | **Clustered** | Sim | `cd_apolice` | Chave primária (`PRIMARY KEY`). |
| 13 | `apolice` | `idx_apolice_plano` | **NonClustered** | Não | `cd_plano` | Índice explícito para consultas por plano. |
| 14 | `apolice` | `idx_apolice_status_aparelho` | **NonClustered** | Não | `st_apolice, cd_aparelho` | Índice composto para busca de apólices ativas por aparelho. |
| 15 | `parcela_apolice` | `PK_parcela_apolice` | **Clustered** | Sim | `cd_parcela` | Chave primária (`PRIMARY KEY`). |
| 16 | `parcela_apolice` | `idx_parcela_status` | **NonClustered** | Não | `st_pagamento` | Índice explícito para filtro de parcelas pendentes/pagas. |
| 17 | `assistencia_tecnica` | `PK_assistencia_tecnica` | **Clustered** | Sim | `cd_assistencia` | Chave primária (`PRIMARY KEY`). |
| 18 | `assistencia_tecnica` | `UQ_assistencia_cnpj` | **NonClustered** | Sim | `nr_cnpj` | Restrição `UNIQUE` no CNPJ da assistência. |
| 19 | `sinistro` | `PK_sinistro` | **Clustered** | Sim | `cd_sinistro` | Chave primária (`PRIMARY KEY`). |
| 20 | `sinistro` | `idx_sinistro_apolice_data` | **NonClustered** | Não | `cd_apolice, dt_ocorrencia` | Índice composto para histórico de sinistros por apólice. |
| 21 | `sinistro` | `idx_sinistro_assistencia_status` | **NonClustered** | Não | `cd_assistencia, st_sinistro` | Índice composto para fila de atendimento das assistências. |
| 22 | `sinistro` | `idx_sinistro_data_apolice` | **NonClustered** | Não | `dt_ocorrencia, cd_apolice` | Índice composto para relatórios por período de ocorrência. |
