import { useState, useEffect } from 'react';

function sanitizeStoredValue(parsed, initialValue) {
  if (parsed === null || parsed === undefined) return initialValue;

  if (Array.isArray(initialValue)) {
    return Array.isArray(parsed) ? parsed : initialValue;
  }

  if (typeof initialValue === 'object') {
    if (typeof parsed !== 'object' || Array.isArray(parsed)) {
      return initialValue;
    }
    return { ...initialValue, ...parsed };
  }

  if (typeof parsed !== typeof initialValue) {
    return initialValue;
  }

  return parsed;
}

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item === null) return initialValue;
      return sanitizeStoredValue(JSON.parse(item), initialValue);
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
