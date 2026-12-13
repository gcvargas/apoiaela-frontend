import { createContext, useContext, useEffect, useState } from 'react';
import { getCurrentAccount, signIn, signOut } from './api.js';

const AccountSession = createContext(null);

export function AccountSessionProvider({ children }) {
  const [account, setAccount] = useState(undefined);

  useEffect(() => {
    const controller = new AbortController();
    function initialize(current) {
      if (!controller.signal.aborted) {
        setAccount((existing) => existing === undefined ? current : existing);
      }
    }
    getCurrentAccount(controller.signal).then(initialize, () => initialize(null));
    return () => controller.abort();
  }, []);

  async function login(credentials) {
    const current = await signIn(credentials);
    setAccount(current);
    return current;
  }

  async function logout() {
    try {
      await signOut();
    } catch (error) {
      if (error.status !== 401) throw error;
    }
    setAccount(null);
  }

  return <AccountSession.Provider value={{ account, login, logout }}>{children}</AccountSession.Provider>;
}

export function useAccountSession() {
  return useContext(AccountSession);
}
