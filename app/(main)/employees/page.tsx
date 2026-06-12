"use client";

import { useState } from "react";
import styles from "./employees.module.css";

type Employee = {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  role: string;
  store: string;
  statut: "Actif" | "Inactif";
};

type EmployeeForm = Omit<Employee, "id">;

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: 1,
      nom: "Ben Ali",
      prenom: "Ahmed",
      email: "ahmed@gmail.com",
      telephone: "22111222",
      role: "Manager",
      store: "Store Tunis",
      statut: "Actif",
    },
    {
      id: 2,
      nom: "Mansouri",
      prenom: "Sara",
      email: "sara@gmail.com",
      telephone: "55333444",
      role: "Employé",
      store: "Store Sousse",
      statut: "Inactif",
    },
  ]);

  const [search, setSearch] = useState<string>("");
  const [showForm, setShowForm] = useState<boolean>(false);

  const [form, setForm] = useState<EmployeeForm>({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    role: "Employé",
    store: "",
    statut: "Actif",
  });

 const filteredEmployees: Employee[] = employees.filter((emp) => {
  const text =
    emp.nom +
    " " +
    emp.prenom +
    " " +
    emp.email +
    " " +
    emp.role +
    " " +
    emp.store;

  return text.toLowerCase().includes(search.toLowerCase());
});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addEmployee = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newEmployee: Employee = {
      id: Date.now(),
      ...form,
    };

    setEmployees([...employees, newEmployee]);
    setShowForm(false);

    setForm({
      nom: "",
      prenom: "",
      email: "",
      telephone: "",
      role: "Employé",
      store: "",
      statut: "Actif",
    });
  };

  const deleteEmployee = (id: number) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Gestion des employés</h1>
          <p>Consulter, ajouter et gérer les employés des stores.</p>
        </div>

        <button onClick={() => setShowForm(true)} className={styles.addBtn}>
          + Ajouter employé
        </button>
      </div>

      <div className={styles.cards}>
        <div className={styles.card}>
          <h3>{employees.length}</h3>
          <p>Total employés</p>
        </div>

        <div className={styles.card}>
          <h3>{employees.filter((e) => e.statut === "Actif").length}</h3>
          <p>Employés actifs</p>
        </div>

        <div className={styles.card}>
          <h3>{employees.filter((e) => e.statut === "Inactif").length}</h3>
          <p>Employés inactifs</p>
        </div>

        <div className={styles.card}>
          <h3>{employees.filter((e) => e.role === "Manager").length}</h3>
          <p>Managers</p>
        </div>
      </div>

      <div className={styles.tools}>
        <input
          type="text"
          placeholder="Rechercher un employé..."
          value={search}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setSearch(e.target.value)
          }
        />
      </div>

      <div className={styles.tableBox}>
        <table>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Email</th>
              <th>Téléphone</th>
              <th>Rôle</th>
              <th>Store</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.nom}</td>
                <td>{emp.prenom}</td>
                <td>{emp.email}</td>
                <td>{emp.telephone}</td>
                <td>{emp.role}</td>
                <td>{emp.store}</td>
                <td>
                  <span
                    className={
                      emp.statut === "Actif"
                        ? styles.active
                        : styles.inactive
                    }
                  >
                    {emp.statut}
                  </span>
                </td>
                <td>
                  <button className={styles.editBtn}>Modifier</button>

                  <button
                    onClick={() => deleteEmployee(emp.id)}
                    className={styles.deleteBtn}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className={styles.modal}>
          <form onSubmit={addEmployee} className={styles.form}>
            <h2>Ajouter un employé</h2>

            <input
              name="nom"
              placeholder="Nom"
              value={form.nom}
              onChange={handleChange}
              required
            />

            <input
              name="prenom"
              placeholder="Prénom"
              value={form.prenom}
              onChange={handleChange}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              name="telephone"
              placeholder="Téléphone"
              value={form.telephone}
              onChange={handleChange}
              required
            />

            <select name="role" value={form.role} onChange={handleChange}>
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
              <option value="Employé">Employé</option>
            </select>

            <input
              name="store"
              placeholder="Store affecté"
              value={form.store}
              onChange={handleChange}
              required
            />

            <select name="statut" value={form.statut} onChange={handleChange}>
              <option value="Actif">Actif</option>
              <option value="Inactif">Inactif</option>
            </select>

            <div className={styles.formActions}>
              <button type="submit" className={styles.saveBtn}>
                Enregistrer
              </button>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className={styles.cancelBtn}
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}