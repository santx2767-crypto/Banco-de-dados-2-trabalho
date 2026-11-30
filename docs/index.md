# 🛡️ Protec Mobile — Documentação do Banco de Dados

Documentação técnica do modelo físico do banco **`SeguroSmartphone`**, desenvolvido no Microsoft SQL Server para a disciplina de Banco de Dados II.

## Visão Geral da Arquitetura

- **SGBD:** Microsoft SQL Server
- **Total de Tabelas:** 12 entidades normalizadas
- **Total de Índices:** 22 índices (12 *Clustered* e 10 *Non-Clustered*)
- **Objetos Programáveis:**
  - **Função:** `fn_calcular_franquia`
  - **Procedure:** `sp_registrar_sinistro`
  - **Trigger:** `trg_historico_sinistro`

## Navegação

- **[Dicionário de Dados](dicionario_dados.md):** Detalhamento de todas as 12 tabelas, atributos, nulidade, chaves (`PK`/`FK`), limites (`min` e `max`) e validação dos tipos de dados.
- **[Índices do Modelo Físico](indices.md):** Mapeamento completo dos índices *Clustered*, *Non-Clustered* e *Unique*.
