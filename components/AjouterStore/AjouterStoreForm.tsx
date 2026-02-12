"use client";

import { useEffect, useState } from "react";

type Category = {
  id: number;
  nom: string;
};

type Template = {
  id: number;
  nom: string;
};

export default function AjouterStoreForm() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [templates, setTemplates] = useState<Template[]>([]);

  const [nom, setNom] = useState("");
  const [adresse, setAdresse] = useState("");
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [templateId, setTemplateId] = useState<number | null>(null);

  // categories
  useEffect(() => {
    fetch("/api/templates/categories")
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  // templates ala haseb category
  useEffect(() => {
    if (!categoryId) return;

    fetch(`/api/templates?category=${categoryId}`)
      .then(res => res.json())
      .then(data => setTemplates(data));
  }, [categoryId]);

  // submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/stores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nom,
        adresse,
        store_admin_id: 1, // JWT
        template_id: templateId,
      }),
    });

    if (res.ok) {
      alert("Store créé avec succès ✅");
    } else {
      alert("Erreur ❌");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Ajouter Store</h2>

      <input
        placeholder="Nom du store"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        required
      />

      <input
        placeholder="Adresse"
        value={adresse}
        onChange={(e) => setAdresse(e.target.value)}
        required
      />

      <select onChange={(e) => setCategoryId(Number(e.target.value))}>
        <option value="">Choisir catégorie</option>
        {categories.map(c => (
          <option key={c.id} value={c.id}>{c.nom}</option>
        ))}
      </select>

      <select onChange={(e) => setTemplateId(Number(e.target.value))}>
        <option value="">Choisir template</option>
        {templates.map(t => (
          <option key={t.id} value={t.id}>{t.nom}</option>
        ))}
      </select>

      <button type="submit">Créer Store</button>
    </form>
  );
}
