import { useState } from "react";

const menuItems = [
  "Gestion des dons",
  "Gestion des donateurs",
  "Gestion des bénéficiaires",
  "Attributions des dons",
  "Stock en temps réel",
  "Historique complet",
  "Statistiques dynamiques",
  "Rapport PDF",
  "Déconnexion",
];

export default function TableauDeBord() {
  const [activeSection, setActiveSection] = useState("Gestion des dons");

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-white shadow-md p-4">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Tontine Admin
        </h1>
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => setActiveSection(item)}
              className={`w-full text-left px-4 py-2 rounded-md transition ${
                activeSection === item
                  ? "bg-blue-100 text-blue-700 font-semibold"
                  : "hover:bg-gray-100 text-gray-700"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

     
      <main className="flex-1 p-8 overflow-auto">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          {activeSection}
        </h2>

        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-600">
            Contenu pour la section : <strong>{activeSection}</strong>
          </p>
        </div>
      </main>
    </div>
  );
}
