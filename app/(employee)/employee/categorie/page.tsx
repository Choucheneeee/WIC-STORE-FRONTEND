'use client';
import { useEffect, useState } from 'react';
import { useEmployeeStore } from '@/context/EmployeeStoreContext';
import CategoriesManagement from '@/components/CategoriesManagement/CategoriesManagement';

interface Category {
  id: number;
  nom: string;
  description: string;
}

export default function EmployeeCategoriesPage() {
  const { selectedStore, loadingStores, selectStore } = useEmployeeStore();
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (!loadingStores) setShowContent(true);
  }, [loadingStores]);

  if (!showContent) return null;

  if (!selectedStore) {
    return (
      <div className="p-6">
        <p className="text-gray-500">Please select a store first.</p>
      </div>
    );
  }

  const getApiUrl = (categoryId?: number) => {
    if (categoryId) {
      return `/api/employee/categories/${categoryId}?storeId=${selectedStore.storeId}`;
    }
    return `/api/employee/categories?storeId=${selectedStore.storeId}`;
  };

  const fetchCategories = async (): Promise<Category[]> => {
    const token = localStorage.getItem('token');
    if (!token) throw new Error('Not authenticated');

    const res = await fetch(`/api/employee/categories?storeId=${selectedStore.storeId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || data.error || 'Failed to load categories');

    return data || [];
  };

  return (
    <div className="p-6">
      <CategoriesManagement
        getApiUrl={getApiUrl}
        fetchCategories={fetchCategories}
        title="Categories"
        description="Manage store categories"
        allowEditDelete={true}
      />
    </div>
  );
}
