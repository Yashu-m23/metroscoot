const STORAGE_KEY = 'auth_token';

export const getAuthToken = () => {
  if (typeof window === 'undefined') {
    return undefined;
  }

  return window.sessionStorage.getItem(STORAGE_KEY) ?? undefined;
};

export const setAuthToken = (token: string) => {
  if (typeof window === 'undefined') {
    return;
  }

  window.sessionStorage.setItem(STORAGE_KEY, token);
};

export const clearAuthToken = () => {
  if (typeof window === 'undefined') {
    return;
  }

  window.sessionStorage.removeItem(STORAGE_KEY);
};
