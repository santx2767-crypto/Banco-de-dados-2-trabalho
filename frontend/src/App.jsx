import { useEffect, useState } from "react";
import {
  ShieldCheck,
  LayoutDashboard,
  Users,
  Smartphone,
  FileText,
  ClipboardList,
  Wrench,
  Settings,
  Bell,
  Search,
  ChevronDown,
  ArrowUpRight,
  Plus,
  Activity,
  CheckCircle2,
  Menu,
  X,
} from "lucide-react";

import "./App.css";
import Clientes from "./pages/Clientes";
import Sinistros from "./pages/Sinistros";
import { listarClientes } from "./services/clientesService";
import { listarSinistros } from "./services/sinistrosService";

const navigation = [
  { id: "dashboard", label: "Visão geral", icon: LayoutDashboard },
  { id: "clientes", label: "Clientes", icon: Users },
  { id: "aparelhos", label: "Aparelhos", icon: Smartphone },
  { id: "planos", label: "Planos e apólices", icon: FileText },
  { id: "sinistros", label: "Sinistros", icon: ClipboardList },
  { id: "assistencias", label: "Assistências", icon: Wrench },
];

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [totalClientes, setTotalClientes] = useState(null);
  const [totalSinistrosPendentes, setTotalSinistrosPendentes] = useState(null);

  useEffect(() => {
    async function carregarTotalClientes() {
      try {
        const dados = await listarClientes();
        setTotalClientes(dados.length);
      } catch (error) {
        console.error("Erro ao carregar total de clientes:", error);
      }
    }

    carregarTotalClientes();
    carregarTotalSinistrosPendentes();
  }, []);

  function navigateTo(page) {
    setActivePage(page);
    setMenuOpen(false);
  }

  async function carregarTotalSinistrosPendentes() {
    try {
      const dados = await listarSinistros();

      const pendentes = dados.filter(
        (sinistro) => Number(sinistro.st_sinistro) === 5
      );

      setTotalSinistrosPendentes(pendentes.length);
    } catch (error) {
      console.error("Erro ao carregar sinistros pendentes:", error);
    }
  }


  return (
    <div className="app-shell">
      {menuOpen && (
        <button
          className="mobile-overlay"
          onClick={() => setMenuOpen(false)}
          aria-label="Fechar menu"
        />
      )}

      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck size={25} />
          </div>

          <div className="brand-text">
            <strong>Protec Mobile</strong>
            <span>SEGUROS PARA SMARTPHONES</span>
          </div>

          <button
            className="close-menu"
            onClick={() => setMenuOpen(false)}
            aria-label="Fechar menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-section">
          <span className="sidebar-label">MENU PRINCIPAL</span>

          <nav className="navigation">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              const isAvailable =
                item.id === "dashboard" ||
                item.id === "clientes" ||
                item.id === "sinistros";

              return (
                <button
                  key={item.id}
                  className={`nav-item ${isActive ? "active" : ""}`}
                  onClick={() => isAvailable && navigateTo(item.id)}
                  disabled={!isAvailable}
                  title={
                    isAvailable
                      ? item.label
                      : "Módulo planejado para uma próxima etapa"
                  }
                >
                  <Icon size={19} />
                  <span>{item.label}</span>
                  {!isAvailable && <span className="soon-dot" />}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">
              <Activity size={19} />
            </div>
            <div>
              <strong>Projeto em evolução</strong>
              <span>Novos módulos em desenvolvimento</span>
            </div>
          </div>

          <button className="nav-item settings-item" disabled>
            <Settings size={19} />
            <span>Configurações</span>
          </button>

          <div className="sidebar-version">
            <span>Protec Mobile</span>
            <span>Versão 1.0.0</span>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu"
            >
              <Menu size={22} />
            </button>

            <div className="breadcrumb">
              <span>Sistema</span>
              <span className="breadcrumb-separator">/</span>
              <strong>
                {activePage === "dashboard"
                  ? "Visão geral"
                  : activePage === "clientes"
                    ? "Clientes"
                    : activePage === "sinistros"
                      ? "Sinistros"
                      : "Sistema"}
              </strong>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="environment-badge">
              <span className="status-dot" />
              Ambiente de desenvolvimento
            </div>

            <button className="icon-button" aria-label="Notificações">
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

            <div className="user-profile">
              <div className="avatar">SS</div>
              <div className="user-info">
                <strong>Administrador</strong>
                <span>Gestor do sistema</span>
              </div>
              <ChevronDown size={16} className="profile-chevron" />
            </div>
          </div>
        </header>

        <div className="page-content">
          {activePage === "dashboard" ? (
            <>
              <section className="welcome-section">
                <div>
                  <span className="eyebrow">PAINEL ADMINISTRATIVO</span>
                  <h1>Visão geral</h1>
                  <p>
                    Gerencie clientes, seguros e dispositivos protegidos pela Protec Mobile.
                  </p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => navigateTo("clientes")}
                >
                  <Plus size={18} />
                  Gerenciar clientes
                </button>
              </section>

              <section className="status-grid">
                <article
                  className="status-card"
                  onClick={() => navigateTo("clientes")}
                  style={{ cursor: "pointer" }}
                >
                  <div className="status-card-top">
                    <div className="status-icon database-icon">
                      <Users size={21} />
                    </div>
                    <span className="status-tag completed">
                      Clientes
                    </span>
                  </div>
                  <h3>Clientes cadastrados</h3>
                  <p>{totalClientes === null ? "—" : totalClientes}</p>
                  <div className="card-footer">
                    <span>Total de clientes registrados</span>
                    <ArrowUpRight size={16} />
                  </div>
                </article>

                <article className="status-card">
                  <div className="status-card-top">
                    <div className="status-icon api-icon">
                      <Smartphone size={21} />
                    </div>
                    <span className="status-tag completed">
                      Dispositivos
                    </span>
                  </div>
                  <h3>Aparelhos protegidos</h3>
                  <p>—</p>
                  <div className="card-footer">
                    <span>Smartphones segurados</span>
                    <ArrowUpRight size={16} />
                  </div>
                </article>

                <article className="status-card">
                  <div className="status-card-top">
                    <div className="status-icon frontend-icon">
                      <FileText size={21} />
                    </div>
                    <span className="status-tag completed">
                      Contratos
                    </span>
                  </div>
                  <h3>Apólices ativas</h3>
                  <p>—</p>
                  <div className="card-footer">
                    <span>Seguros em vigor</span>
                    <ArrowUpRight size={16} />
                  </div>
                </article>

                <article
                  className="status-card"
                  onClick={() => navigateTo("sinistros")}
                  style={{ cursor: "pointer" }}
                >
                  <div className="status-card-top">
                    <div className="status-icon database-icon">
                      <ClipboardList size={21} />
                    </div>
                    <span className="status-tag developing">
                      Atendimento
                    </span>
                  </div>
                  <h3>Sinistros pendentes</h3>
                  <p>
                    {totalSinistrosPendentes === null
                      ? "—"
                      : totalSinistrosPendentes}
                  </p>
                  <div className="card-footer">
                    <span>Solicitações aguardando ação</span>
                    <ArrowUpRight size={16} />
                  </div>
                </article>
              </section>

              <section className="dashboard-grid">
                <article className="panel project-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="eyebrow">ACOMPANHAMENTO</span>
                      <h2>Visão do projeto</h2>
                    </div>
                    <span className="neutral-tag">Versão 1.0.0</span>
                  </div>

                  <p className="panel-description">
                    A base do sistema está estruturada. O próximo foco é
                    construir as telas e conectar a experiência visual
                    aos serviços da API.
                  </p>

                  <div className="milestone-list">
                    <div className="milestone">
                      <div className="milestone-check done">
                        <CheckCircle2 size={16} />
                      </div>
                      <div>
                        <strong>Modelagem e banco de dados</strong>
                        <span>Estrutura SQL Server implementada</span>
                      </div>
                      <span className="milestone-status">Concluído</span>
                    </div>

                    <div className="milestone">
                      <div className="milestone-check done">
                        <CheckCircle2 size={16} />
                      </div>
                      <div>
                        <strong>API e operações CRUD</strong>
                        <span>Cadastro, consulta, edição e exclusão</span>
                      </div>
                      <span className="milestone-status">Concluído</span>
                    </div>

                    <div className="milestone">
                      <div className="milestone-check current">
                        <Activity size={16} />
                      </div>
                      <div>
                        <strong>Interface administrativa</strong>
                        <span>Construção do frontend React</span>
                      </div>
                      <span className="milestone-status in-progress">
                        Em andamento
                      </span>
                    </div>

                    <div className="milestone">
                      <div className="milestone-check pending">
                        <ClipboardList size={16} />
                      </div>
                      <div>
                        <strong>Integração e testes finais</strong>
                        <span>Comunicação entre interface e API</span>
                      </div>
                      <span className="milestone-status pending-text">
                        Pendente
                      </span>
                    </div>
                  </div>
                </article>

                <article className="panel quick-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="eyebrow">ACESSO RÁPIDO</span>
                      <h2>Módulos do sistema</h2>
                    </div>
                  </div>

                  <button
                    className="quick-link"
                    onClick={() => navigateTo("clientes")}
                  >
                    <div className="quick-icon clients-quick">
                      <Users size={19} />
                    </div>
                    <div>
                      <strong>Clientes</strong>
                      <span>Cadastro e gerenciamento</span>
                    </div>
                    <ArrowUpRight size={17} />
                  </button>

                  <div className="quick-link disabled-link">
                    <div className="quick-icon devices-quick">
                      <Smartphone size={19} />
                    </div>
                    <div>
                      <strong>Aparelhos</strong>
                      <span>Próxima etapa</span>
                    </div>
                    <span className="coming-soon">Em breve</span>
                  </div>

                  <div className="quick-link disabled-link">
                    <div className="quick-icon policies-quick">
                      <FileText size={19} />
                    </div>
                    <div>
                      <strong>Planos e apólices</strong>
                      <span>Próxima etapa</span>
                    </div>
                    <span className="coming-soon">Em breve</span>
                  </div>

                  <button
                    className="quick-link"
                    onClick={() => navigateTo("sinistros")}
                  >
                    <div className="quick-icon claims-quick">
                      <ClipboardList size={19} />
                    </div>
                    <div>
                      <strong>Sinistros</strong>
                      <span>Registro e acompanhamento de ocorrências</span>
                    </div>
                    <ArrowUpRight size={17} />
                  </button>
                </article>
              </section>




              <footer className="page-footer">
                <span>Protec Mobile © 2026</span>
                <span>Seu mundo conectado, protegido.</span>
              </footer>
            </>
          ) : activePage === "clientes" ? (
            <Clientes />

          ) : activePage === "sinistros" ? (
            <Sinistros />

          ) : (
            <section className="welcome-section">
              <div>
                <span className="eyebrow">SISTEMA</span>
                <h1>Página não encontrada</h1>
                <p>Não foi possível localizar este módulo.</p>
              </div>
            </section>
          )}

        </div>
      </main>
    </div>
  );
}

export default App;
