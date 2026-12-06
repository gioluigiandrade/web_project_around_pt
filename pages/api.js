const config = {
  baseUrl: "https://around-api.pt-br.tripleten-services.com/v1",
  headers: {
    authorization: "a9d9bb67-ae1b-45e4-b57b-1e9bd0da6aa8",
    "Content-Type": "application/json",
  },
};

function checkResponse(res) {
  if (res.ok) {
    return res.json();
  }

  return Promise.reject(`Erro: ${res.status}`);
}

// Buscar informações do utilizador
export function getUserInfo() {
  return fetch(`${config.baseUrl}/users/me`, {
    headers: config.headers,
  }).then(checkResponse);
}

// Buscar cartões
export function getInitialCards() {
  return fetch(`${config.baseUrl}/cards/`, {
    headers: config.headers,
  }).then(checkResponse);
}
