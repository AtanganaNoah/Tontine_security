import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Calendar, Mail, Lock } from "lucide-react";

function Inscription() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    dateNaissance: "",
    email: "",
    motDePasse: "",
    statut: "visiteur",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Vérification que tous les champs sont remplis
    if (
      !formData.nom ||
      !formData.prenom ||
      !formData.dateNaissance ||
      !formData.email ||
      !formData.motDePasse
    ) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    console.log("Données d'inscription :", formData);
    navigate("/connexion");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-400 via-green-400 to-blue-600">
      <div className="relative w-full max-w-lg p-8 bg-white rounded-3xl shadow-2xl overflow-hidden">
        <img
          src="https://your-image-url.com/image.png" // Remplacez par l'URL de votre image d'illustration
          alt="Illustration"
          className="absolute top-0 right-0 w-1/2 h-full object-cover opacity-20"
        />
        <form
          onSubmit={handleSubmit}
          className="relative z-10 p-8 rounded-2xl"
        >
          <h2 className="text-4xl font-extrabold mb-6 text-center text-gray-800 tracking-widest">
            Inscription
          </h2>

          {/* Nom */}
          <div className="relative mb-4">
            <User className="w-6 h-6 text-blue-500 absolute left-4 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              name="nom"
              placeholder="Nom"
              value={formData.nom}
              onChange={handleChange}
              required
              className="w-full pl-12 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm"
            />
          </div>

          {/* Prénom */}
          <div className="relative mb-4">
            <User className="w-6 h-6 text-blue-500 absolute left-4 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              name="prenom"
              placeholder="Prénom"
              value={formData.prenom}
              onChange={handleChange}
              required
              className="w-full pl-12 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm"
            />
          </div>

          {/* Date de naissance */}
          <div className="relative mb-4">
            <Calendar className="w-6 h-6 text-blue-500 absolute left-4 top-1/2 transform -translate-y-1/2" />
            <input
              type="date"
              name="dateNaissance"
              value={formData.dateNaissance}
              onChange={handleChange}
              required
              className="w-full pl-12 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm"
            />
          </div>
          
          {/* Email */}
          <div className="relative mb-4">
            <Mail className="w-6 h-6 text-blue-500 absolute left-4 top-1/2 transform -translate-y-1/2" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full pl-12 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm"
            />
          </div>

          {/* Mot de passe */}
          <div className="relative mb-4">
            <Lock className="w-6 h-6 text-blue-500 absolute left-4 top-1/2 transform -translate-y-1/2" />
            <input
              type="password"
              name="motDePasse"
              placeholder="Mot de passe"
              value={formData.motDePasse}
              onChange={handleChange}
              required
              className="w-full pl-12 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm"
            />
          </div>

          {/* Statut */}
          <div className="relative mb-6">
            <User className="w-6 h-6 text-blue-500 absolute left-4 top-1/2 transform -translate-y-1/2" />
            <select
              name="statut"
              value={formData.statut}
              onChange={handleChange}
              className="w-full pl-12 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm"
            >
              <option value="visiteur">Visiteur</option>
              <option value="membre">Membre</option>
              <option value="trésorier">Trésorier</option>
              <option value="président">Président</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-3 rounded-lg hover:bg-gradient-to-l from-blue-600 to-green-600 shadow-md transition transform hover:-translate-y-1"
          >
            S'inscrire
          </button>

          <div className="mt-4 text-center">
            <span className="text-gray-600">Déjà un compte ? </span>
            <a
              href="/connexion"
              className="text-blue-600 font-semibold hover:underline"
            >
              Connexion
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Inscription;