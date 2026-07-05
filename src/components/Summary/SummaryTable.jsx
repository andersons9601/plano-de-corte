// src/components/Summary/SummaryTable.jsx

import React from 'react';
import './SummaryTable.css';

// A LINHA CORRIGIDA ESTÁ AQUI: (removido o parêntese extra)
const SummaryTable = ({ generatedPlans, pieces }) => {
  if (!generatedPlans) {
    return null;
  }

  // 1. Processar o resumo das CHAPAS (LÓGICA CORRIGIDA)
  const sheetSummary = generatedPlans.reduce((acc, item) => {
    // Agora 'item' é { plan, count }
    const { plan, count } = item; 
    
    // Usamos o 'plan' para pegar o nome
    const sheetName = plan.sheet.name || `Chapa ${plan.sheet.id}`;
    
    // Em vez de somar 1, somamos o 'count' que já calculamos!
    acc[sheetName] = (acc[sheetName] || 0) + count; 
    return acc;
  }, {});

  // 2. Processar o resumo das PEÇAS (Esta lógica não muda)
  const pieceSummary = pieces.reduce((acc, piece) => {
    const pieceIdentifier = piece.name ? piece.name : `Peça ${piece.width}x${piece.height}`;
    const quantity = parseInt(piece.quantity) || 0;
    acc[pieceIdentifier] = (acc[pieceIdentifier] || 0) + quantity;
    return acc;
  }, {});

  return (
    <div className="summary-container">
      <h2>Resumo Geral</h2>
      <div className="summary-grid">
        
        {/* Tabela de Resumo de Chapas */}
        <div className="summary-table">
          <h3>Chapas Necessárias</h3>
          <table>
            <thead>
              <tr>
                <th>Tipo de Chapa</th>
                <th>Quantidade</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(sheetSummary).map(([name, count]) => (
                <tr key={name}>
                  <td>{name}</td>
                  <td>{count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tabela de Resumo de Peças */}
        <div className="summary-table">
          <h3>Total de Peças Solicitadas</h3>
          <table>
            <thead>
              <tr>
                <th>Tipo de Peça</th>
                <th>Quantidade</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(pieceSummary).map(([name, count]) => (
                <tr key={name}>
                  <td>{name}</td>
                  <td>{count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default SummaryTable;