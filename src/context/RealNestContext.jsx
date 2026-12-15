import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

const RealNestContext = createContext(null);

const FAVORITES_KEY = 'realnest_favorites_v1';
const USER_KEY = 'realnest_user_v1';
const THEME_KEY = 'realnest_theme_v1';

export function RealNestProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      return saved ? JSON.parse(saved) : ['prop-1', 'prop-4'];
    } catch {
      return ['prop-1', 'prop-4'];
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [toasts, setToasts] = useState([]);

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  const addToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toggleFavorite = useCallback(
    (propertyId, propertyTitle) => {
      setFavorites((prev) => {
        const exists = prev.includes(propertyId);
        const next = exists
          ? prev.filter((id) => id !== propertyId)
          : [...prev, propertyId];
        addToast(
          exists
            ? `Removed ${propertyTitle || 'property'} from favorites`
            : `Saved ${propertyTitle || 'property'} to favorites`,
          exists ? 'info' : 'success'
        );
        return next;
      });
    },
    [addToast]
  );

  const isFavorite = useCallback(
    (propertyId) => favorites.includes(propertyId),
    [favorites]
  );

  const loginUser = useCallback(
    (userData) => {
      setUser(userData);
      addToast(`Welcome back, ${userData.name || 'Guest'}!`, 'success');
    },
    [addToast]
  );

  const logoutUser = useCallback(() => {
    setUser(null);
    addToast('Signed out of your Real Nest account.', 'info');
  }, [addToast]);

  return (
    <RealNestContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        toasts,
        addToast,
        removeToast,
        user,
        loginUser,
        logoutUser,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </RealNestContext.Provider>
  );
}

export function useRealNest() {
  const ctx = useContext(RealNestContext);
  if (!ctx) {
    throw new Error('useRealNest must be used within RealNestProvider');
  }
  return ctx;
}
