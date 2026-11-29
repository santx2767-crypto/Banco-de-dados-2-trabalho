
import { useEffect, useState } from "react";
import {
  Users,
  RefreshCw,
  AlertCircle,
  Plus,
  Search,
} from "lucide-react";
import {
  listarClientes,
  cadastrarCliente,
  atualizarCliente,
  excluirCliente,
} from "../services/clientesService";

export default function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");

  const [modalAberto, setModalAberto] = useState(false);
  const [clienteEditando, setClienteEditando] = useState(null);
  const [clienteExcluindo, setClienteExcluindo] = useState(null);

  const [formulario, setFormulario] = useState({
    nm_cliente: "",
    nr_cpf: "",
    ds_email: "",
    nr_telefone: "",
    dt_nascimento: "",
  });

  const [salvando, setSalvando] = useState(false);
  const [erroCadastro, setErroCadastro] = useState("");

  async function carregarClientes() {
    try {
      setCarregando(true);
      setErro("");

      const dados = await listarClientes();
      setClientes(dados);
    } catch (error) {
      setErro(error.message || "Erro ao carregar clientes.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarClientes();
  }, []);
  function editarCliente(cliente) {
    setClienteEditando(cliente);

    setFormulario({
      nm_cliente: cliente.nm_cliente || "",
      nr_cpf: cliente.nr_cpf || "",
      ds_email: cliente.ds_email || "",
      nr_telefone: cliente.nr_telefone || "",
      dt_nascimento: cliente.dt_nascimento
        ? cliente.dt_nascimento.substring(0, 10)
        : "",
    });

    setErroCadastro("");
    setModalAberto(true);
  }
  function removerCliente(cliente) {
    setClienteExcluindo(cliente);
  }
  async function confirmarExclusao() {
    if (!clienteExcluindo) return;

    try {
      await excluirCliente(clienteExcluindo.cd_cliente);

      setClienteExcluindo(null);
      await carregarClientes();
    } catch (error) {
      alert(error.message || "Erro ao excluir cliente.");
    }
  }
  //   salva clientes 
  async function salvarCliente(event) {
    event.preventDefault();

    try {
      setSalvando(true);
      setErroCadastro("");

      if (clienteEditando) {
        await atualizarCliente(clienteEditando.cd_cliente, formulario);
      } else {
        await cadastrarCliente(formulario);
      }

      setFormulario({
        nm_cliente: "",
        nr_cpf: "",
        ds_email: "",
        nr_telefone: "",
        dt_nascimento: "",
      });

      setModalAberto(false);
      setClienteEditando(null);
      await carregarClientes();
    } catch (error) {
      setErroCadastro(error.message);
    } finally {
      setSalvando(false);
    }
  }
  const clientesFiltrados = clientes.filter((cliente) => {
    const termo = busca.toLowerCase().trim();

    return (
      cliente.nm_cliente?.toLowerCase().includes(termo) ||
      cliente.nr_cpf?.includes(termo) ||
      cliente.ds_email?.toLowerCase().includes(termo)
    );
  });
  function formatarData(data) {
    if (!data) return "-";

    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
  }

  return (
    <section className="clientes-page">
      <div className="clientes-header">
        <div>
          <h1>Clientes</h1>
          <p>Gerencie os clientes cadastrados no sistema.</p>
          <button
            className="btn-novo-cliente"
            onClick={() => {
              setErroCadastro("");
              setModalAberto(true);
            }}
          >
            <Plus size={18} />
            Novo cliente
          </button>
        </div>

        <button
          className="btn-atualizar"
          onClick={carregarClientes}
          disabled={carregando}
        >
          <RefreshCw size={17} />
          Atualizar
        </button>
      </div>
      <div className="clientes-filtros">
        <div className="campo-busca">
          <Search size={19} className="icone-busca" />
          <input
            type="text"
            placeholder="Buscar por nome, CPF ou e-mail..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
      </div>
      <div className="clientes-resumo">
        <div className="clientes-resumo-icon">
          <Users size={24} />
        </div>

        <div>
          <span>Total de clientes</span>
          <strong>{clientes.length}</strong>
        </div>
      </div>

      <div className="clientes-tabela-container">
        {carregando ? (
          <p className="clientes-mensagem">
            Carregando clientes...
          </p>
        ) : erro ? (
          <div className="clientes-erro">
            <AlertCircle size={20} />
            <span>{erro}</span>
            <button onClick={carregarClientes}>Tentar novamente</button>
          </div>
        ) : clientes.length === 0 ? (
          <p className="clientes-mensagem">
            Nenhum cliente cadastrado.
          </p>
        ) : clientesFiltrados.length === 0 ? (
          <div className="clientes-mensagem">
            <Search size={24} />
            <p>Nenhum cliente encontrado.</p>
            <span>
              Não encontramos resultados para "{busca}".
            </span>
          </div>
        ) : (
          <div className="clientes-tabela-scroll">
            <table className="clientes-tabela">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nome</th>
                  <th>CPF</th>
                  <th>E-mail</th>
                  <th>Telefone</th>
                  <th>Nascimento</th>
                  <th>Ações</th>
                </tr>
              </thead>

              <tbody>
                {clientesFiltrados.map((cliente) => (
                  <tr key={cliente.cd_cliente}>
                    <td>#{cliente.cd_cliente}</td>
                    <td>{cliente.nm_cliente}</td>
                    <td>{cliente.nr_cpf}</td>
                    <td>{cliente.ds_email}</td>
                    <td>{cliente.nr_telefone}</td>
                    <td>{formatarData(cliente.dt_nascimento)}</td>
                    <td>
                      <div className="acoes-cliente">
                        <button
                          type="button"
                          onClick={() => editarCliente(cliente)}
                          className="btn-editar"
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          onClick={() => removerCliente(cliente)}
                          className="btn-excluir"
                        >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalAberto && (
        <div className="modal-overlay">
          <div className="modal-cliente">
            <div className="modal-header">
              <div>
                <h2>Novo cliente</h2>
                <p>Preencha os dados para cadastrar um cliente.</p>
              </div>

              <button
                type="button"
                className="modal-fechar"
                onClick={() => setModalAberto(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={salvarCliente}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Nome completo</label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={formulario.nm_cliente}
                    onChange={(e) =>
                      setFormulario({
                        ...formulario,
                        nm_cliente: e.target.value,
                      })
                    }
                    placeholder="Nome do cliente"
                  />
                </div>

                <div className="form-group">
                  <label>CPF</label>
                  <input
                    type="text"
                    required
                    maxLength={11}
                    pattern="[0-9]{11}"
                    title="Digite os 11 números do CPF, sem pontos ou traços."
                    value={formulario.nr_cpf}
                    onChange={(e) =>
                      setFormulario({
                        ...formulario,
                        nr_cpf: e.target.value.replace(/\D/g, ""),
                      })
                    }
                    placeholder="Somente números"
                  />
                </div>

                <div className="form-group">
                  <label>E-mail</label>
                  <input
                    type="email"
                    required
                    maxLength={100}
                    value={formulario.ds_email}
                    onChange={(e) =>
                      setFormulario({
                        ...formulario,
                        ds_email: e.target.value,
                      })
                    }
                    placeholder="email@exemplo.com"
                  />
                </div>

                <div className="form-group">
                  <label>Telefone</label>
                  <input
                    type="tel"
                    required
                    maxLength={15}
                    value={formulario.nr_telefone}
                    onChange={(e) =>
                      setFormulario({
                        ...formulario,
                        nr_telefone: e.target.value,
                      })
                    }
                    placeholder="(48) 99999-9999"
                  />
                </div>

                <div className="form-group form-full">
                  <label>Data de nascimento</label>
                  <input
                    type="date"
                    required
                    value={formulario.dt_nascimento}
                    onChange={(e) =>
                      setFormulario({
                        ...formulario,
                        dt_nascimento: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              {erroCadastro && (
                <div className="form-erro">
                  {erroCadastro}
                </div>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-cancelar"
                  onClick={() => setModalAberto(false)}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="btn-salvar"
                  disabled={salvando}
                >
                  {salvando ? "Salvando..." : "Salvar cliente"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {clienteExcluindo && (
        <div className="modal-overlay">
          <div className="modal-confirmacao">
            <div className="confirmacao-icone">
              <AlertCircle size={28} />
            </div>

            <div className="confirmacao-conteudo">
              <h2>Excluir cliente?</h2>

              <p>
                Tem certeza de que deseja excluir{" "}
                <strong>{clienteExcluindo.nm_cliente}</strong>?
                Essa ação não poderá ser desfeita.
              </p>
            </div>

            <div className="confirmacao-acoes">
              <button
                type="button"
                className="btn-cancelar"
                onClick={() => setClienteExcluindo(null)}
              >
                Cancelar
              </button>

              <button
                type="button"
                className="btn-confirmar-exclusao"
                onClick={confirmarExclusao}
              >
                Sim, excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
