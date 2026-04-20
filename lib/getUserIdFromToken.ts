import { jwtDecode } from 'jwt-decode';

interface DecodedToken {
  id: number;
  email: string;
  nom: string;
  phone: string;
  prenom: string;
  user_type: string;
}

export function getUserIdFromToken(): number | null {
  if (typeof window === 'undefined') return null;
  const token = localStorage.getItem('token');
  if (!token) return null;
  try {
    const decoded = jwtDecode<DecodedToken>(token);
    return decoded.id;
  } catch {
    return null;
  }
}