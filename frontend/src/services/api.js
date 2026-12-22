const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/+$/, '');
const TOKEN_STORAGE_KEY = 'jalon_auth_token';

export class ApiError extends Error {
  constructor(message, { status = 0, errors = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

export function getStoredToken() {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token) {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota / private mode failures
  }
}

export function clearStoredToken() {
  setStoredToken(null);
}

function extractErrorMessage(data, status) {
  if (data && typeof data === 'object') {
    if (data.errors && typeof data.errors === 'object') {
      const firstFieldErrors = Object.values(data.errors).find(
        (messages) => Array.isArray(messages) && messages.length > 0
      );
      if (firstFieldErrors) return firstFieldErrors[0];
    }
    if (typeof data.message === 'string' && data.message.trim()) {
      return data.message;
    }
  }

  if (status === 401) return 'Session expirée. Veuillez vous reconnecter.';
  if (status === 403) return "Vous n'êtes pas autorisé à effectuer cette action.";
  if (status === 404) return 'Ressource introuvable.';
  if (status === 429) return 'Trop de requêtes. Veuillez patienter avant de réessayer.';
  return 'Une erreur est survenue lors de la communication avec le serveur.';
}

async function request(path, { method = 'GET', body, token } = {}) {
  const authToken = token !== undefined ? token : getStoredToken();
  const headers = {
    Accept: 'application/json',
  };

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(
      "Impossible de contacter le serveur. Vérifiez que l'API Laravel est démarrée.",
      { status: 0 }
    );
  }

  if (response.status === 204) {
    return null;
  }

  let data = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      data = await response.json();
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    throw new ApiError(extractErrorMessage(data, response.status), {
      status: response.status,
      errors: data?.errors || null,
    });
  }

  return data;
}

export const authApi = {
  register({ name, email, password, password_confirmation }) {
    return request('/auth/register', {
      method: 'POST',
      body: { name, email, password, password_confirmation },
      token: null,
    });
  },
  login({ email, password }) {
    return request('/auth/login', {
      method: 'POST',
      body: { email, password },
      token: null,
    });
  },
  me() {
    return request('/auth/me');
  },
  logout() {
    return request('/auth/logout', { method: 'POST' });
  },
};

export const applicationsApi = {
  async list(params = {}) {
    const query = new URLSearchParams();
    if (params.statut && params.statut !== 'all') query.set('statut', params.statut);
    if (params.type && params.type !== 'all') query.set('type', params.type);
    if (params.search && params.search.trim()) query.set('search', params.search.trim());
    const qs = query.toString();
    const res = await request(`/applications${qs ? `?${qs}` : ''}`);
    return Array.isArray(res?.data) ? res.data : [];
  },
  async create(payload) {
    const res = await request('/applications', {
      method: 'POST',
      body: payload,
    });
    return res?.data ?? res;
  },
  async update(id, payload) {
    const res = await request(`/applications/${id}`, {
      method: 'PATCH',
      body: payload,
    });
    return res?.data ?? res;
  },
  remove(id) {
    return request(`/applications/${id}`, {
      method: 'DELETE',
    });
  },
};

export const settingsApi = {
  update({ name, email, prefs }) {
    return request('/settings', {
      method: 'PATCH',
      body: { name, email, prefs },
    });
  },
};

export const notificationsApi = {
  async listRead() {
    const res = await request('/notifications/read');
    return Array.isArray(res?.read_notification_ids) ? res.read_notification_ids : [];
  },
  async markRead(notificationKeys) {
    const res = await request('/notifications/read', {
      method: 'POST',
      body: { notification_keys: notificationKeys },
    });
    return Array.isArray(res?.read_notification_ids) ? res.read_notification_ids : [];
  },
  resetRead() {
    return request('/notifications/read', {
      method: 'DELETE',
    });
  },
};
