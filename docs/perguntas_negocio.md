# 📊 Perguntas de Negócio — SQL Avançado (`SeguroSmartphone`)

Consultas analíticas e operacionais desenvolvidas no Microsoft SQL Server contemplando **CTEs, JOINs, Subconsultas, Funções de Janela, Stored Procedure e Função Escalar**, divididas em ordem alfabética entre os integrantes do grupo.

---

## 1. Rentabilidade e Sinistralidade Líquida por Plano
**Responsável:** Jesli Damasio Martins

> **Pergunta:** Quais planos de seguro geram maior margem operacional líquida (prêmio arrecadado menos prejuízo líquido descontada a franquia), qual o ranking de lucratividade de cada plano e quais planos possuem taxa de sinistralidade acima da média geral da seguradora?

**Recursos SQL:** CTEs encadeadas (`ReceitaPorPlano`, `SinistrosPorPlano`, `ConsolidadoNegocio`), `INNER JOIN`, `LEFT JOIN`, Subconsulta escalar e Funções de Janela (`DENSE_RANK() OVER`, `AVG() OVER`).

```sql
USE SeguroSmartphone;
GO

WITH ReceitaPorPlano AS (
    SELECT
        p.cd_plano,
        p.nm_plano,
        p.pc_franquia,
        COUNT(DISTINCT a.cd_apolice) AS qtd_apolices,
        SUM(a.vl_premio_total) AS receita_premios
    FROM dbo.plano_seguro p
    INNER JOIN dbo.apolice a
        ON a.cd_plano = p.cd_plano
    WHERE a.st_apolice IN (1, 4)
    GROUP BY p.cd_plano, p.nm_plano, p.pc_franquia
),
SinistrosPorPlano AS (
    SELECT
        a.cd_plano,
        COUNT(s.cd_sinistro) AS qtd_sinistros,
        ISNULL(SUM(s.vl_prejuizo_estimado - s.vl_franquia_paga), 0) AS custo_liquido_indenizacao
    FROM dbo.apolice a
    LEFT JOIN dbo.sinistro s
        ON s.cd_apolice = a.cd_apolice
       AND s.st_sinistro <> 4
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
        CAST(
            (sp.custo_liquido_indenizacao / NULLIF(r.receita_premios, 0)) * 100
            AS DECIMAL(6,2)
        ) AS indice_sinistralidade_pct
    FROM ReceitaPorPlano r
    INNER JOIN SinistrosPorPlano sp
        ON sp.cd_plano = r.cd_plano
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
        WHEN c.indice_sinistralidade_pct > (
            SELECT AVG(c2.indice_sinistralidade_pct)
            FROM ConsolidadoNegocio c2
        ) THEN 'ALERTA: Sinistralidade acima da média'
        ELSE 'Saudável'
    END AS diagnostico_atuarial
FROM ConsolidadoNegocio c
ORDER BY ranking_lucratividade;
GO
```

---

## 2. Eficiência Operacional e SLA das Assistências Técnicas
**Responsável:** João Victor Santa Catarina

> **Pergunta:** Qual o desempenho de cada assistência técnica ativa em volume de atendimentos, ticket médio de reparo, tempo médio entre o aviso do cliente e a conclusão do sinistro (via histórico de auditoria), e como cada unidade se posiciona no ranking estadual (UF)?

**Recursos SQL:** CTEs (`ConclusaoSinistro`, `MetricasAssistencia`), múltiplos `LEFT JOIN`, Subconsulta correlacionada e Função de Janela (`RANK() OVER (PARTITION BY sg_uf ...)`).

```sql
USE SeguroSmartphone;
GO

WITH ConclusaoSinistro AS (
    SELECT
        h.cd_sinistro,
        MIN(h.dt_mudanca) AS dt_conclusao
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
        CAST(
            ISNULL(AVG(DATEDIFF(HOUR, s.dt_aviso, cs.dt_conclusao) / 24.0), 0)
            AS DECIMAL(6,1)
        ) AS tempo_medio_dias_sla
    FROM dbo.assistencia_tecnica at
    LEFT JOIN dbo.sinistro s
        ON s.cd_assistencia = at.cd_assistencia
    LEFT JOIN ConclusaoSinistro cs
        ON cs.cd_sinistro = s.cd_sinistro
    WHERE at.fl_ativa = 1
    GROUP BY at.cd_assistencia, at.nm_razao_social, at.ds_cidade, at.sg_uf
)
SELECT
    m.sg_uf,
    RANK() OVER (
        PARTITION BY m.sg_uf
        ORDER BY m.atendimentos_concluidos DESC, m.tempo_medio_dias_sla ASC
    ) AS ranking_no_estado,
    m.nm_razao_social,
    m.ds_cidade,
    m.total_atendimentos,
    m.atendimentos_concluidos,
    m.ticket_medio_reparo,
    m.tempo_medio_dias_sla,
    (
        SELECT COUNT(*)
        FROM dbo.sinistro s_pend
        WHERE s_pend.cd_assistencia = m.cd_assistencia
          AND s_pend.st_sinistro IN (1, 2)
    ) AS fila_atual_aberta
FROM MetricasAssistencia m
ORDER BY m.sg_uf, ranking_no_estado;
GO
```

---

## 3. Análise de Risco de Fraude / Sinistro Precoce e Reincidência
**Responsável:** José Victor Cordova Fernandes

> **Pergunta:** Quais clientes acionaram o seguro em menos de 45 dias após o início da vigência da apólice (risco de sinistro precoce) ou possuem múltiplos sinistros registrados, e qual o intervalo em dias entre ocorrências consecutivas do mesmo segurado?

**Recursos SQL:** CTE (`HistoricoOcorrenciasCliente`), Multi-`JOIN`, Subconsulta escalar e Funções de Janela (`LAG() OVER`, `COUNT() OVER`).

```sql
USE SeguroSmartphone;
GO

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
        LAG(s.dt_ocorrencia) OVER (
            PARTITION BY c.cd_cliente
            ORDER BY s.dt_ocorrencia
        ) AS dt_sinistro_anterior,
        COUNT(s.cd_sinistro) OVER (
            PARTITION BY c.cd_cliente
        ) AS total_sinistros_cliente
    FROM dbo.cliente c
    INNER JOIN dbo.apolice a
        ON a.cd_cliente = c.cd_cliente
    INNER JOIN dbo.sinistro s
        ON s.cd_apolice = a.cd_apolice
    INNER JOIN dbo.cobertura cob
        ON cob.cd_cobertura = s.cd_cobertura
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
        WHEN h.dias_desde_contratacao <= 45 AND h.total_sinistros_cliente > 1
            THEN 'CRÍTICO: Sinistro Precoce + Reincidência'
        WHEN h.dias_desde_contratacao <= 45
            THEN 'ALTO: Sinistro em <= 45 dias de vigência'
        WHEN h.total_sinistros_cliente > 1
            THEN 'MÉDIO: Cliente Reincidente'
        ELSE 'Normal'
    END AS classificacao_risco
FROM HistoricoOcorrenciasCliente h
WHERE h.dias_desde_contratacao <= 45
   OR h.total_sinistros_cliente > 1
   OR h.vl_prejuizo_estimado > (
       SELECT AVG(vl_prejuizo_estimado) * 1.5
       FROM dbo.sinistro
   )
ORDER BY h.total_sinistros_cliente DESC, h.dias_desde_contratacao ASC;
GO
```

---

## 4. Abertura Automatizada de Sinistro e Liquidação Financeira
**Responsável:** Kalyel Soares Ribeiro

> **Pergunta:** Como garantir operacionalmente que um novo sinistro só seja registrado se a apólice estiver ativa, dentro da vigência e com cobertura contratada no plano, retornando imediatamente o resumo financeiro (teto de indenização, franquia calculada e valor líquido a pagar)?

**Recursos SQL:** Stored Procedure (`dbo.sp_registrar_sinistro`), Função Escalar (`dbo.fn_calcular_franquia`), CTE (`UltimoSinistro`) e Multi-`JOIN`.

```sql
USE SeguroSmartphone;
GO

EXEC dbo.sp_registrar_sinistro
    @cd_apolice = 1,
    @cd_cobertura = 1,
    @cd_assistencia = 1,
    @dt_ocorrencia = '2025-07-10T10:30:00',
    @ds_relato_ocorrencia = 'Aparelho subtraído mediante roubo em via pública conforme B.O.',
    @vl_prejuizo_estimado = 4200.00;
GO

WITH UltimoSinistro AS (
    SELECT TOP 1
        s.cd_sinistro,
        s.cd_apolice,
        s.cd_cobertura,
        s.dt_ocorrencia,
        s.vl_prejuizo_estimado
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
INNER JOIN dbo.apolice a
    ON a.cd_apolice = us.cd_apolice
INNER JOIN dbo.cliente c
    ON c.cd_cliente = a.cd_cliente
INNER JOIN dbo.aparelho_segurado aps
    ON aps.cd_aparelho = a.cd_aparelho
INNER JOIN dbo.modelo_aparelho m
    ON m.cd_modelo = aps.cd_modelo
INNER JOIN dbo.plano_seguro p
    ON p.cd_plano = a.cd_plano
INNER JOIN dbo.cobertura cob
    ON cob.cd_cobertura = us.cd_cobertura
INNER JOIN dbo.plano_cobertura pc
    ON pc.cd_plano = a.cd_plano
   AND pc.cd_cobertura = us.cd_cobertura;
GO
```

---

## 5. Exposição Financeira e Inadimplência em Apólices Ativas (Curva ABC)
**Responsável:** Tiago Albuquerque Portella (1/2)

> **Pergunta:** Quais clientes possuem parcelas vencidas e não pagas em apólices ativas, qual o saldo devedor individual, qual o percentual acumulado da inadimplência (Curva ABC / Pareto) e se algum desses inadimplentes já acionou sinistro?

**Recursos SQL:** CTE (`InadimplenciaCliente`), Multi-`INNER JOIN`, Subconsulta correlacionada com `EXISTS` e Função de Janela acumulada (`SUM() OVER`).

```sql
USE SeguroSmartphone;
GO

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
    INNER JOIN dbo.apolice a
        ON a.cd_cliente = c.cd_cliente
    INNER JOIN dbo.parcela_apolice pa
        ON pa.cd_apolice = a.cd_apolice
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
        WHEN EXISTS (
            SELECT 1
            FROM dbo.sinistro s
            WHERE s.cd_apolice = i.cd_apolice
        ) THEN 'SIM — Bloquear indenização até quitação'
        ELSE 'Não possui sinistro'
    END AS risco_sinistro_inadimplente
FROM InadimplenciaCliente i
ORDER BY i.valor_total_em_atraso DESC;
GO
```

---

## 6. Simulação de Franquia e Exposição por Modelo de Smartphone
**Responsável:** Tiago Albuquerque Portella (2/2)

> **Pergunta:** Considerando o valor de referência de mercado de cada modelo de smartphone e a função `dbo.fn_calcular_franquia`, qual a franquia média por aparelho segurado nos planos ativos e quais modelos representam o topo de exposição financeira da carteira?

**Recursos SQL:** Função Escalar (`dbo.fn_calcular_franquia`), CTE (`ExposicaoModelos`), Multi-`INNER JOIN`, Subconsulta escalar e Função de Janela (`PERCENT_RANK() OVER`).

```sql
USE SeguroSmartphone;
GO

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
    INNER JOIN dbo.modelo_aparelho m
        ON m.cd_fabricante = f.cd_fabricante
    INNER JOIN dbo.aparelho_segurado aps
        ON aps.cd_modelo = m.cd_modelo
    INNER JOIN dbo.apolice a
        ON a.cd_aparelho = aps.cd_aparelho
    INNER JOIN dbo.plano_seguro p
        ON p.cd_plano = a.cd_plano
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
    CAST(
        PERCENT_RANK() OVER (ORDER BY e.capital_total_segurado ASC) * 100
        AS DECIMAL(5,1)
    ) AS percentil_exposicao_carteira
FROM ExposicaoModelos e
WHERE e.capital_total_segurado >= (
    SELECT AVG(vl_nota_fiscal)
    FROM dbo.aparelho_segurado
)
ORDER BY e.capital_total_segurado DESC;
GO
```
