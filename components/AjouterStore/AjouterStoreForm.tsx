"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import styles from "./AjouterStoreForm.module.css";

const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

interface Category {
  id: number;
  nom: string;
}

const StoreForm: React.FC = () => {
  const { token, user } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    ville: "",
    description: "",
    phone: "",
    latitude: "",
    longitude: "",
    categorie_id: "",
  });
  const [message, setMessage] = useState("");

  // Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        console.log("Fetching categories from backend...", BACKEND_URL);
        const res = await fetch(`/api/categories`);
        if (!res.ok) throw new Error("Failed to fetch categories");
        const data = await res.json();
        setCategories(data);
      } catch (error) {
        console.error(error);
        setMessage("Impossible de charger les catégories.");
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Token from useAuth:", token);
    console.log("User from useAuth:", user);

  if (!user || !token) {
    setMessage("Vous devez être connecté pour créer un store.");
    return;
  }

    // Prepare payload – backend will find adminstore_id from token
    const payload = {
      name: formData.name,
      address: formData.address,
      ville: formData.ville,
      description: formData.description,
      phone: formData.phone,
      latitude: formData.latitude ? parseFloat(formData.latitude) : null,
      longitude: formData.longitude ? parseFloat(formData.longitude) : null,
      categorie_id: parseInt(formData.categorie_id, 10),
    };

    try {
      const response = await fetch("/api/stores", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || data.error || `HTTP error ${response.status}`);
      }

      setMessage(data.message || "Store créé avec succès !");
      // Reset form
      setFormData({
        name: "",
        address: "",
        ville: "",
        description: "",
        phone: "",
        latitude: "",
        longitude: "",
        categorie_id: "",
      });
    } catch (error: any) {
      setMessage(error.message || "Erreur serveur ❌");
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h2 className={styles.title}>Ajouter un Store</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            className={styles.input}
            type="text"
            name="name"
            placeholder="Nom du store"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            className={styles.input}
            type="text"
            name="address"
            placeholder="Adresse"
            value={formData.address}
            onChange={handleChange}
            required
          />
          <input
            className={styles.input}
            type="text"
            name="ville"
            placeholder="Ville"
            value={formData.ville}
            onChange={handleChange}
            required
          />
          <input
            className={styles.input}
            type="text"
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
          />
          <input
            className={styles.input}
            type="tel"
            name="phone"
            placeholder="Téléphone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            className={styles.input}
            type="number"
            step="any"
            name="latitude"
            placeholder="Latitude (optionnel)"
            value={formData.latitude}
            onChange={handleChange}
          />
          <input
            className={styles.input}
            type="number"
            step="any"
            name="longitude"
            placeholder="Longitude (optionnel)"
            value={formData.longitude}
            onChange={handleChange}
          />
          <select
            className={styles.input}
            name="categorie_id"
            value={formData.categorie_id}
            onChange={handleChange}
            required
            disabled={loadingCategories}
          >
            <option value="">Sélectionnez une catégorie</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nom}
              </option>
            ))}
          </select>

          <button type="submit" className={styles.button} disabled={loadingCategories}>
            Créer Store
          </button>
        </form>

        {message && <p className={styles.message}>{message}</p>}
      </div>
    </div>
  );
};

export default StoreForm;