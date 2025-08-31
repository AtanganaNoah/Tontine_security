import React, { useState } from "react";
import { Bell, DollarSign, Users, Archive, AlertCircle } from "lucide-react"; // Importation des icônes nécessaires

function Accueil() {
  const [activeForm, setActiveForm] = useState(null); // null | "contribution" | "anomalie"
  const [contributions, setContributions] = useState([]); // État pour stocker les contributions

  const handleContributionSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const montant = formData.get("montant");
    const modePaiement = formData.get("modePaiement");
    const date = formData.get("date");

    setContributions([...contributions, { montant, modePaiement, date }]);
    setActiveForm(null); // Réinitialiser le formulaire après soumission
  };

  return (
    <div className="flex bg-gray-100">
      {/* ✅ Menu latéral */}
      <div className="w-1/4 bg-gradient-to-r from-blue-500 to-green-500 shadow-md h-screen p-4">
        <h2 className="text-2xl font-bold mb-4 text-center text-white">Tontine Sure</h2>
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => setActiveForm("contribution")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition"
            >
              <DollarSign className="mr-2" />
              Effectuer Contribution
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm("tirage")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition"
            >
              <Users className="mr-2" />
              Participer Tirages
            </button>
          </li>
          <li>
            <button className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition">
              <Archive className="mr-2" />
              Solde
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm("anomalie")}
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition"
            >
              <AlertCircle className="mr-2" />
              Signaler Anomalie
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveForm(null)} // Afficher l'historique
              className="flex items-center w-full bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition"
            >
              <Archive className="mr-2" />
              Consulter Historique Contribution
            </button>
          </li>
        </ul>
      </div>

      {/* ✅ Zone principale */}
      <div className="flex-1 p-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-blue-600">Bienvenue à Tontine Sure</h1>
          <div className="relative">
            <button className="text-gray-600 hover:text-gray-800">
              <Bell className="w-6 h-6" />
            </button>
            <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full text-xs px-2 py-1">
              3
            </span>
          </div>
        </div>

        <div className="bg-white shadow-md p-6 rounded-lg">
          {/* ✅ Formulaire de contribution */}
          {activeForm === "contribution" && (
            <div className="bg-gray-50 p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4">Effectuer une Contribution</h2>
              <form className="space-y-4" onSubmit={handleContributionSubmit}>
                <div>
                  <label className="block font-semibold">Montant</label>
                  <input
                    name="montant"
                    type="number"
                    placeholder="Entrez le montant"
                    className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold">Mode de Paiement</label>
                  <select name="modePaiement" className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                    <option value="">-- Sélectionnez --</option>
                    <option value="mobile">Mobile Money</option>
                    <option value="carte">Carte Bancaire</option>
                    <option value="cash">Espèces</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold">Date</label>
                  <input
                    name="date"
                    type="date"
                    className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                  Valider Contribution
                </button>
              </form>
            </div>
          )}

          {/* ✅ Formulaire d'anomalie */}
          {activeForm === "anomalie" && (
            <div className="bg-gray-50 p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4">Signaler une Anomalie</h2>
              <form className="space-y-4">
                <div>
                  <label className="block font-semibold">Objet</label>
                  <input
                    type="text"
                    placeholder="Ex: problème de paiement"
                    className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold">Description</label>
                  <textarea
                    placeholder="Décrivez le problème rencontré..."
                    className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  ></textarea>
                </div>
                <div>
                  <label className="block font-semibold">Pièce Jointe (optionnel)</label>
                  <input type="file" className="w-full" />
                </div>
                <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">
                  Envoyer le Signalement
                </button>
              </form>
            </div>
          )}

          {/* ✅ Historique des contributions */}
          {!activeForm && contributions.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-4">Historique des Contributions</h2>
              <ul className="space-y-2">
                {contributions.map((contribution, index) => (
                  <li key={index} className="bg-gray-200 p-4 rounded-lg">
                    <p><strong>Montant :</strong> {contribution.montant} FCFA</p>
                    <p><strong>Mode de Paiement :</strong> {contribution.modePaiement}</p>
                    <p><strong>Date :</strong> {contribution.date}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ✅ Affichage par défaut */}
          {!activeForm && contributions.length === 0 && (
            <div className="bg-gray-100 p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4">Votre Dashboard</h2>
              <p>
                C'est ici que vous pouvez gérer vos contributions et participer à la tontine.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Accueil;