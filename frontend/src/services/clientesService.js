

const API_URL = "http://127.0.0.1:8000";

export async function listarClientes() {
  const response = await fetch(`${API_URL}/clientes/`);

  if (!response.ok) {
    throw new Error("Não foi possível carregar os clientes.");
  }

  return response.json();
}

export async function cadastrarCliente(cliente) {
  const response = await fetch(`${API_URL}/clientes/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cliente),
  });

  if (!response.ok) {
    const erro = await response.json();
    throw new Error(
      erro.detail || "Não foi possível cadastrar o cliente."
    );
  }

  return response.json();
}
export async function atualizarCliente(id, cliente) {
  const response = await fetch(`${API_URL}/clientes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cliente),
  });

  if (!response.ok) {
    const erro = await response.json();
    throw new Error(
      erro.detail || "Não foi possível atualizar o cliente."
    );
  }

  return response.json();
}
export async function excluirCliente(id) {
  const response = await fetch(`${API_URL}/clientes/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const erro = await response.json();
    throw new Error(
      erro.detail || "Não foi possível excluir o cliente."
    );
  }
}