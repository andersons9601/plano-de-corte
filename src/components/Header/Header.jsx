import React from 'react';
import './Header.css';
import logo from '../../assets/Logo.png'; 

// Recebe as props do App.jsx
const Header = ({ darkMode, toggleTheme }) => {
  return (
    <header className="app-header">
      <div className="logo-container">
        <img src={logo} alt="Logo Plano de Corte" className="header-logo" />
        <span>Plano de Corte</span> 
      </div>

      {/* Botão de troca de tema */}
      <button className="theme-toggle" onClick={toggleTheme} title="Mudar Tema">
        {darkMode ? '☀️ Modo Claro' : '🌙 Modo Escuro'}
      </button>
    </header>
  );
};

export default Header;