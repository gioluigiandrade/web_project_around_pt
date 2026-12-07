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

// Atualizar dados do perfil no servidor
export function updateUserInfo({ name, about }) {
  return fetch(`${config.baseUrl}/users/me`, {
    method: "PATCH",
    headers: config.headers,
    body: JSON.stringify({
      name: name,
      about: about,
    }),
  }).then(checkResponse);
}

// Adicionar um novo cartão no servidor
export function addNewCard({ name, link }) {
  return fetch(`${config.baseUrl}/cards/`, {
    method: "POST",
    headers: config.headers,
    body: JSON.stringify({
      name: name,
      link: link,
    }),
  }).then(checkResponse);
}

// Curtir um cartão (PUT)
export function likeCard(cardId) {
  return fetch(`${config.baseUrl}/cards/${cardId}/likes`, {
    method: "PUT",
    headers: config.headers,
  }).then(checkResponse);
}

// Remover curtida de um cartão (DELETE)
export function unlikeCard(cardId) {
  return fetch(`${config.baseUrl}/cards/${cardId}/likes`, {
    method: "DELETE",
    headers: config.headers,
  }).then(checkResponse);
}
// Excluir um cartão do servidor (DELETE)
export function deleteCard(cardId) {
  return fetch(`${config.baseUrl}/cards/${cardId}`, {
    method: "DELETE",
    headers: config.headers,
  }).then(checkResponse);
}

// Atualizar a foto de perfil (PATCH)
export function updateUserAvatar(avatarUrl) {
  return fetch(`${config.baseUrl}/users/me/avatar`, {
    method: "PATCH",
    headers: config.headers,
    body: JSON.stringify({
      avatar: avatarUrl,
    }),
  }).then(checkResponse);
}
