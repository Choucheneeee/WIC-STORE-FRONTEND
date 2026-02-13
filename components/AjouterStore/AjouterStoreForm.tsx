"use client";

import { useState } from "react";
import axios from "axios";
import styles from "./AjouterStoreForm.module.css";

const StoreForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    adminstore: "",
    categorie: "",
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

    try {
  const response = await fetch("/api/stores", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData), // Fixed: convert data to JSON string
  });

  // Check if the response status is OK (200-299)
  if (!response.ok) {
    // Try to parse error message from response body, otherwise use status text
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP error ${response.status}`);
  }

  const data = await response.json(); // Parse response body as JSON
  setMessage(data.message); // Access message from parsed data
} catch (error: any) { 
  // Handle both network errors and application errors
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
          <input className={styles.input} type="text" name="name" placeholder="Nom du store" onChange={handleChange} required />
          <input className={styles.input} type="text" name="address" placeholder="Adresse" onChange={handleChange} required />
          <input className={styles.input} type="number" name="adminstore" placeholder="Admin Store ID" onChange={handleChange} required />

          <select className={styles.input} name="categorie" onChange={handleChange} required>
            <option value="">-- Catégorie --</option>
            <option value="cafe">Café</option>
            <option value="restaurant">Restaurant</option>
            <option value="boutique">Boutique</option>
          </select>

          <input className={styles.input} type="text" name="phone" placeholder="Téléphone" onChange={handleChange} required />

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

