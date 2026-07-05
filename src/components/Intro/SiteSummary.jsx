// src/components/Intro/SiteSummary.jsx

import React from 'react';
import './SiteSummary.css'; // Vamos criar este arquivo

const SiteSummary = () => {
  return (
    <div className="summary-box">
      <h3>Sobre o Site</h3>
      <p>
        Este é um otimizador de plano de corte. Cadastre suas chapas (com nome e dimensões) e as peças que precisa cortar. O sistema calculará automaticamente o melhor layout para maximizar o aproveitamento do material, usando o espaçamento definido e gerando planos de corte prontos para impressão em PDF.
      </p>
    </div>
  );
};

export default SiteSummary; 