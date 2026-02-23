const NAME_KEY = 'user_name';

export const getUserName = () => {
  if (typeof window === 'undefined') {
    return undefined;
  }

  return window.sessionStorage.getItem(NAME_KEY) ?? undefined;
};

export const setUserName = (name: string) => {
  if (typeof window === 'undefined') {
    return;
  }

  window.sessionStorage.setItem(NAME_KEY, name);
};

export const clearUserName = () => {
  if (typeof window === 'undefined') {
    return;
  }

  window.sessionStorage.removeItem(NAME_KEY);
};
