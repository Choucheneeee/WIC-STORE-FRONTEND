'use client';
import { createContext, useContext, useEffect, useState, useCallback } from 'react';

export interface EmployeeStore {
  storeId:    number;
  name:       string;
  ville:      string | null;
  is_active:  boolean;
  position:   string | null;
  employeeId: number;
}

interface EmployeeStoreContextValue {
  availableStores: EmployeeStore[];
  selectedStore:   EmployeeStore | null;
  loadingStores:   boolean;
  storeError:      string | null;
  selectStore:     (storeId: number) => void;
  refreshStores:   () => Promise<void>;
}

const EmployeeStoreContext = createContext<EmployeeStoreContextValue | undefined>(undefined);

const LS_KEY = 'employee_selected_store_id';

export function EmployeeStoreProvider({ children }: { children: React.ReactNode }) {
  const [availableStores, setAvailableStores] = useState<EmployeeStore[]>([]);
  const [selectedStore,   setSelectedStore]   = useState<EmployeeStore | null>(null);
  const [loadingStores,   setLoadingStores]   = useState(true);
  const [storeError,      setStoreError]      = useState<string | null>(null);

  const fetchStores = useCallback(async () => {
    setLoadingStores(true);
    setStoreError(null);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/employee/stores', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Failed to load stores');

      const stores: EmployeeStore[] = Array.isArray(data.data) ? data.data : [];
      setAvailableStores(stores);

      // Restore previously selected store from localStorage, or auto-select if only one
      const savedId = Number(localStorage.getItem(LS_KEY));
      const saved = stores.find(s => s.storeId === savedId) ?? null;
      if (saved) {
        setSelectedStore(saved);
      } else if (stores.length === 1) {
        setSelectedStore(stores[0]);
        localStorage.setItem(LS_KEY, String(stores[0].storeId));
      } else {
        setSelectedStore(null);
      }
    } catch (e: any) {
      setStoreError(e.message);
    } finally {
      setLoadingStores(false);
    }
  }, []);

  useEffect(() => { fetchStores(); }, [fetchStores]);

  const selectStore = (storeId: number) => {
    const store = availableStores.find(s => s.storeId === storeId) ?? null;
    setSelectedStore(store);
    if (store) localStorage.setItem(LS_KEY, String(storeId));
  };

  return (
    <EmployeeStoreContext.Provider value={{
      availableStores, selectedStore, loadingStores, storeError, selectStore,
      refreshStores: fetchStores,
    }}>
      {children}
    </EmployeeStoreContext.Provider>
  );
}

export function useEmployeeStore(): EmployeeStoreContextValue {
  const ctx = useContext(EmployeeStoreContext);
  if (!ctx) throw new Error('useEmployeeStore must be used within EmployeeStoreProvider');
  return ctx;
}
