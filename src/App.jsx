

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Inscription from "./Pages/Inscription";
import Connexion from "./Pages/Connexion";
import ForgetPassword from "./Pages/ForgetPassword";
import Accueil from "./Pages/Accueil";




function App() {
  return (
  
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/inscription" />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/forgetpassword" element={<ForgetPassword/>} />
         <Route path="/connexion/accueil" element={<Accueil/>} />
      </Routes>
    </BrowserRouter>
    
  );
}

export default App;
