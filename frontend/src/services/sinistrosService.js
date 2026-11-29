
const API_URL = "http://127.0.0.1:8000";

// Carregar opções para o formulário
export async function listarOpcoesSinistro() {
  const response = await fetch(`${API_URL}/sinistros/opcoes`);

  if (!response.ok) {
    throw new Error(
      "Não foi possível carregar as opções de sinistro."
    );
  }

  return response.json();
}

// Cadastrar novo sinistro
export async function cadastrarSinistro(dados) {
  const response = await fetch(`${API_URL}/sinistros/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(dados),
  });

  const resultado = await response.json();

  if (!response.ok) {
    const mensagem = resultado.detail;

    throw new Error(
      typeof mensagem === "string"
        ? mensagem
        : "Não foi possível registrar o sinistro."
    );
  }

  return resultado;
}
// Listar sinistros cadastrados
export async function listarSinistros() {
  const response = await fetch(`${API_URL}/sinistros/`);

  if (!response.ok) {
    throw new Error("Não foi possível carregar os sinistros.");
  }

  return response.json();
}