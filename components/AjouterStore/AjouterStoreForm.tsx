"use client";

import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import styles from "./AjouterStoreForm.module.css";

const StoreForm: React.FC = () => {
  const { token, user } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    ville: "",
    description: "",
    latitude: "",
    longitude: "",
    phone: "",
  });

  const [message, setMessage] = useState("");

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

    if (!user || !token) {
      setMessage("Vous devez être connecté pour créer un store.");
      return;
    }

    try {
      const response = await fetch("/api/stores", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error ${response.status}`);
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Erreur serveur ❌");
      }

      setMessage(data.message);
    } catch (error: any) {
      const errorMessage =
        error.message || error.response?.data?.message || "Erreur serveur ❌";
      setMessage(errorMessage);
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
            onChange={handleChange}
            required
          />
          <input
            className={styles.input}
            type="text"
            name="address"
            placeholder="Adresse"
            onChange={handleChange}
            required
          />
          <input
            className={styles.input}
            type="text"
            name="ville"
            placeholder="Ville"
            onChange={handleChange}
            required
          />
          <input
            className={styles.input}
            type="text"
            name="description"
            placeholder="Description"
            onChange={handleChange}
            required
          />
  
          <input
            className={styles.input}
            type="text"
            name="phone"
            placeholder="Téléphone"
            onChange={handleChange}
            required
          />

          <button type="submit" className={styles.button}>
            Créer Store
          </button>
        </form>

        {message && <p className={styles.message}>{message}</p>}
      </div>
    </div>
  );
};

export default StoreForm;