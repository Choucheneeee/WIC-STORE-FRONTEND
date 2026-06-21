'use client';
import CategoriesManagement from '@/components/CategoriesManagement/CategoriesManagement';

interface Category {
  id: number;
  nom: string;
  description: string;
}

export default function CategoriesPage() {
  const getApiUrl = (categoryId?: number) => {
    if (categoryId) {
      return `/api/admin/categories/${categoryId}`;
    }
    return '/api/admin/categories';
  };

  const fetchCategories = async (): Promise<Category[]> => {
    const token = localStorage.getItem('token');
    if (!token) throw new Error('Not authenticated');

    const res = await fetch('/api/admin/categories', {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to load categories');

    return data.data || [];
  };

  return (
    <CategoriesManagement
      getApiUrl={getApiUrl}
      fetchCategories={fetchCategories}
      title="Categories"
      description="Manage store categories"
      allowEditDelete={true}
      nameField="nom"
    />
  );
}
