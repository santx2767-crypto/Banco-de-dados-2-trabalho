
import { useEffect, useState } from "react";
import {
    FilePlus2,
    ClipboardList,
    Clock,
    Search,
    ShieldCheck,
    AlertCircle,
} from "lucide-react";

import {
    listarOpcoesSinistro,
    cadastrarSinistro,
    listarSinistros,
} from "../services/sinistrosService";
import "../styles/Sinistros.css";

export default function Sinistros() {
    const [busca, setBusca] = useState("");
    const [formularioAberto, setFormularioAberto] = useState(false);
    const [opcoes, setOpcoes] = useState({
        apolices: [],
        assistencias: [],
    });

    const [sinistros, setSinistros] = useState([]);
    const [carregandoSinistros, setCarregandoSinistros] = useState(false);
    const [erroLista, setErroLista] = useState("");

    const [carregandoOpcoes, setCarregandoOpcoes] = useState(false);
    const [erroOpcoes, setErroOpcoes] = useState("");
    const [apoliceSelecionada, setApoliceSelecionada] = useState("");
    const apoliceAtual = opcoes.apolices.find(
        (apolice) =>
            String(apolice.cd_apolice) === apoliceSelecionada
    );
    const [coberturaSelecionada, setCoberturaSelecionada] = useState("");
    const [assistenciaSelecionada, setAssistenciaSelecionada] = useState("");
    const [dataOcorrencia, setDataOcorrencia] = useState("");
    const [descricaoOcorrencia, setDescricaoOcorrencia] = useState("");
    const [prejuizoEstimado, setPrejuizoEstimado] = useState("");

    const [salvando, setSalvando] = useState(false);
    const [mensagemSucesso, setMensagemSucesso] = useState("");
    const [erroCadastro, setErroCadastro] = useState("");
    const coberturasDisponiveis = apoliceAtual?.coberturas || [];

    async function carregarSinistros() {
        try {
            setCarregandoSinistros(true);
            setErroLista("");

            const dados = await listarSinistros();

            setSinistros(dados);
        } catch (error) {
            console.error("Erro ao carregar sinistros:", error);
            setErroLista(error.message);
        } finally {
            setCarregandoSinistros(false);
        }
    }

    async function handleCadastrarSinistro() {
        setErroCadastro("");
        setMensagemSucesso("");

        if (
            !apoliceSelecionada ||
            !coberturaSelecionada ||
            !dataOcorrencia ||
            !descricaoOcorrencia.trim() ||
            !prejuizoEstimado
        ) {
            setErroCadastro("Preencha todos os campos obrigatórios.");
            return;
        }

        const dados = {
            cd_apolice: Number(apoliceSelecionada),
            cd_cobertura: Number(coberturaSelecionada),
            cd_assistencia: assistenciaSelecionada
                ? Number(assistenciaSelecionada)
                : null,
            dt_ocorrencia: dataOcorrencia,
            ds_relato_ocorrencia: descricaoOcorrencia.trim(),
            vl_prejuizo_estimado: Number(prejuizoEstimado),
        };
        console.log("Dados enviados para API:", dados);
        try {
            setSalvando(true);

            const resultado = await cadastrarSinistro(dados);

            setMensagemSucesso(
                `${resultado.mensagem} Código: ${resultado.cd_sinistro}`
            );

            setApoliceSelecionada("");
            setCoberturaSelecionada("");
            setAssistenciaSelecionada("");
            setDataOcorrencia("");
            setDescricaoOcorrencia("");
            setPrejuizoEstimado("");
            await carregarSinistros();
        } catch (error) {
            console.error("Erro ao cadastrar sinistro:", error);
            setErroCadastro(error.message);
        } finally {
            setSalvando(false);
        }
    }


    useEffect(() => {
        async function carregarOpcoes() {
            try {
                setCarregandoOpcoes(true);
                setErroOpcoes("");

                const dados = await listarOpcoesSinistro();

                setOpcoes(dados);
            } catch (error) {
                console.error("Erro ao carregar opções:", error);
                setErroOpcoes(error.message);
            } finally {
                setCarregandoOpcoes(false);
            }
        }

        carregarOpcoes();
        carregarSinistros();
    }, []);
    const sinistrosFiltrados = sinistros.filter((sinistro) =>
        [
            sinistro.cd_sinistro,
            sinistro.cd_apolice,
            sinistro.nm_cliente,
            sinistro.nm_aparelho,
            sinistro.nm_cobertura,
        ]
            .join(" ")
            .toLowerCase()
            .includes(busca.toLowerCase())
    );
    const totalSinistros = sinistros.length;

    const totalEmAnalise = sinistros.filter(
        (s) => Number(s.st_sinistro) === 1
    ).length;

    const totalAprovados = sinistros.filter(
        (s) => Number(s.st_sinistro) === 2
    ).length;

    const totalRejeitados = sinistros.filter(
        (s) => Number(s.st_sinistro) === 3
    ).length;

    const totalFinalizados = sinistros.filter(
        (s) => Number(s.st_sinistro) === 4
    ).length;

    const totalPendentes = sinistros.filter(
        (s) => Number(s.st_sinistro) === 5
    ).length;
    return (

        <div className="sinistros-page">
            <div className="sinistros-header">
                <div>
                    <span className="sinistros-tag">
                        <ShieldCheck size={15} />
                        PROTEC MOBILE
                    </span>

                    <h1>Gestão de Sinistros</h1>

                    <p>
                        Registre e acompanhe ocorrências dos dispositivos segurados.
                    </p>
                </div>

                <button className="btn-novo-sinistro"
                    onClick={() => setFormularioAberto(true)}
                >
                    <FilePlus2 size={18} />
                    Novo sinistro
                </button>
            </div>


            {formularioAberto && (
                <div className="sinistro-formulario">
                    <div className="formulario-header">
                        <div>
                            <h2>Registrar novo sinistro</h2>
                            <p>Informe os dados da ocorrência para iniciar o atendimento.</p>
                        </div>

                        <button
                            className="fechar-formulario"
                            onClick={() => setFormularioAberto(false)}
                        >
                            ×
                        </button>
                    </div>
                    {mensagemSucesso && (
                        <div className="mensagem-sucesso">
                            <ShieldCheck size={18} />
                            {mensagemSucesso}
                        </div>
                    )}

                    {erroCadastro && (
                        <div className="mensagem-erro">
                            <AlertCircle size={18} />
                            {erroCadastro}
                        </div>
                    )}
                    <div className="formulario-grid">

                        <div className="campo-sinistro">
                            <label>Apólice</label>

                            <select
                                value={apoliceSelecionada}
                                onChange={(e) => setApoliceSelecionada(e.target.value)}
                            >
                                <option value="">
                                    {carregandoOpcoes
                                        ? "Carregando apólices..."
                                        : "Selecione a apólice"}
                                </option>

                                {opcoes.apolices.map((apolice) => (
                                    <option
                                        key={apolice.cd_apolice}
                                        value={apolice.cd_apolice}
                                    >
                                        #{apolice.cd_apolice} - {apolice.nm_cliente} -
                                        {` ${apolice.nm_fabricante} ${apolice.nm_modelo}`}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="campo-sinistro">
                            <label>Cobertura</label>

                            <select
                                value={coberturaSelecionada}
                                onChange={(e) => setCoberturaSelecionada(e.target.value)}
                                disabled={!apoliceSelecionada}
                            >
                                <option value="">
                                    {!apoliceSelecionada
                                        ? "Selecione uma apólice primeiro"
                                        : "Selecione a cobertura"}
                                </option>

                                {coberturasDisponiveis.map((cobertura) => (
                                    <option
                                        key={cobertura.cd_cobertura}
                                        value={cobertura.cd_cobertura}
                                    >
                                        {cobertura.nm_cobertura}
                                    </option>
                                ))}
                            </select>
                        </div>


                        <div className="campo-sinistro">
                            <label>Assistência técnica (opcional)</label>

                            <select
                                value={assistenciaSelecionada}
                                onChange={(e) => setAssistenciaSelecionada(e.target.value)}
                            >
                                <option value="">Nenhuma assistência</option>

                                {opcoes.assistencias.map((assistencia) => (
                                    <option
                                        key={assistencia.cd_assistencia}
                                        value={assistencia.cd_assistencia}
                                    >
                                        {assistencia.nm_razao_social} - {assistencia.ds_cidade}/{assistencia.sg_uf}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="campo-sinistro">
                            <label>Data da ocorrência</label>
                            <input
                                type="datetime-local"
                                value={dataOcorrencia}
                                onChange={(e) => setDataOcorrencia(e.target.value)}
                            />
                        </div>

                        <div className="campo-sinistro campo-completo">
                            <label>Descrição da ocorrência</label>
                            <textarea
                                rows="4"
                                placeholder="Descreva o que aconteceu com o aparelho..."
                                value={descricaoOcorrencia}
                                onChange={(e) => setDescricaoOcorrencia(e.target.value)}
                            />
                        </div>

                        <div className="campo-sinistro">
                            <label>Prejuízo estimado (R$)</label>
                            <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                placeholder="Ex.: 1500.00"
                                value={prejuizoEstimado}
                                onChange={(e) => setPrejuizoEstimado(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="formulario-acoes">
                        <button
                            className="btn-cancelar-sinistro"
                            onClick={() => setFormularioAberto(false)}
                        >
                            Cancelar
                        </button>

                        <button
                            className="btn-novo-sinistro"
                            onClick={handleCadastrarSinistro}
                            disabled={salvando}
                        >
                            {salvando ? "Registrando..." : "Registrar ocorrência"}
                        </button>
                    </div>
                </div>
            )}


            <div className="sinistros-resumo">

                <div className="sinistro-card">
                    <div className="sinistro-card-icon azul">
                        <ClipboardList size={21} />
                    </div>
                    <div>
                        <span>Total de sinistros</span>
                        <h2>{totalSinistros}</h2>
                    </div>
                </div>

                <div className="sinistro-card">
                    <div className="sinistro-card-icon amarelo">
                        <Clock size={21} />
                    </div>
                    <div>
                        <span>Em análise</span>
                        <h2>{totalEmAnalise}</h2>
                    </div>
                </div>

                <div className="sinistro-card">
                    <div className="sinistro-card-icon verde">
                        <ShieldCheck size={21} />
                    </div>
                    <div>
                        <span>Aprovados</span>
                        <h2>{totalAprovados}</h2>
                    </div>
                </div>

                <div className="sinistro-card">
                    <div className="sinistro-card-icon vermelho">
                        <AlertCircle size={21} />
                    </div>
                    <div>
                        <span>Rejeitados</span>
                        <h2>{totalRejeitados}</h2>
                    </div>
                </div>

                <div className="sinistro-card">
                    <div className="sinistro-card-icon preto">
                        <ShieldCheck size={21} />
                    </div>
                    <div>
                        <span>Finalizados</span>
                        <h2>{totalFinalizados}</h2>
                    </div>
                </div>

                <div className="sinistro-card">
                    <div className="sinistro-card-icon laranja">
                        <AlertCircle size={21} />
                    </div>
                    <div>
                        <span>Pendentes</span>
                        <h2>{totalPendentes}</h2>
                    </div>
                </div>

            </div>
            <div className="sinistros-lista">
                <div className="sinistros-lista-header">
                    <div>
                        <h2>Sinistros registrados</h2>
                        <p>Acompanhe as ocorrências cadastradas no sistema.</p>
                    </div>

                    <div className="sinistros-busca">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Buscar sinistro..."
                            value={busca}
                            onChange={(e) => setBusca(e.target.value)}
                        />
                    </div>
                </div>


                {carregandoSinistros ? (
                    <div className="sinistros-vazio">
                        <p>Carregando sinistros...</p>
                    </div>
                ) : erroLista ? (
                    <div className="sinistros-vazio">
                        <AlertCircle size={38} />
                        <h3>Erro ao carregar sinistros</h3>
                        <p>{erroLista}</p>
                    </div>
                ) : sinistrosFiltrados.length === 0 ? (
                    <div className="sinistros-vazio">
                        <ClipboardList size={38} />
                        <h3>Nenhum sinistro encontrado</h3>
                        <p>
                            {busca
                                ? "Tente pesquisar por outro termo."
                                : "Os sinistros cadastrados aparecerão aqui."}
                        </p>
                    </div>
                ) : (
                    <div className="tabela-sinistros-container">
                        <table className="tabela-sinistros">
                            <thead>
                                <tr>
                                    <th>Código</th>
                                    <th>Cliente / Aparelho</th>
                                    <th>Cobertura</th>
                                    <th>Ocorrência</th>
                                    <th>Prejuízo</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {sinistrosFiltrados.map((sinistro) => (
                                    <tr key={sinistro.cd_sinistro}>
                                        <td>
                                            <strong>#{sinistro.cd_sinistro}</strong>
                                        </td>

                                        <td>
                                            <div className="sinistro-cliente">
                                                <strong>{sinistro.nm_cliente}</strong>
                                                <span>{sinistro.nm_aparelho}</span>
                                                <small>Apólice #{sinistro.cd_apolice}</small>
                                            </div>
                                        </td>

                                        <td>{sinistro.nm_cobertura}</td>

                                        <td>
                                            {new Date(sinistro.dt_ocorrencia).toLocaleString("pt-BR")}
                                        </td>

                                        <td>
                                            {Number(sinistro.vl_prejuizo_estimado).toLocaleString(
                                                "pt-BR",
                                                {
                                                    style: "currency",
                                                    currency: "BRL",
                                                }
                                            )}
                                        </td>

                                        <td>
                                            <span className={`status-sinistro status-${sinistro.st_sinistro}`}>
                                                {Number(sinistro.st_sinistro) === 1 ? "Em análise"
                                                    : Number(sinistro.st_sinistro) === 2 ? "Aprovado"
                                                        : Number(sinistro.st_sinistro) === 3 ? "Rejeitado"
                                                            : Number(sinistro.st_sinistro) === 4 ? "Finalizado"
                                                                : Number(sinistro.st_sinistro) === 5 ? "Pendente"
                                                                    : "Desconhecido"}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

            </div>
        </div>
    );
}
