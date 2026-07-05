import React from 'react';

// Estilos de botão (reutilizados)
import './SheetInput.css'; 

const Controls = ({ onGenerate }) => {
  return (
    <div className="controls-container">
      <button 
        className="generate-btn"
        onClick={onGenerate} // Chama a função que passamos
      >
        Gerar Plano de Corte
      </button>
    </div>
  );
};

// Precisamos de um pequeno estilo para este botão
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
  .controls-container {
    padding: 20px;
    background-color: #fdfdfd;
    border: 1px solid #eee;
    border-radius: 8px;
    text-align: center;
  }
  .generate-btn {
    background-color: #FFA500; /* Laranja */
    color: #4A4A4A;
    font-size: 1.2rem;
    padding: 15px 30px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-weight: bold;
  }
  .generate-btn:hover {
    background-color: #e69500;
  }
`;
document.head.appendChild(styleSheet);

export default Controls;