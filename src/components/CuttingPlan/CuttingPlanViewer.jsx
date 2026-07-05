// src/components/CuttingPlan/CuttingPlanViewer.jsx

import React from 'react';
import './CuttingPlanViewer.css';
import { getSoftColor } from '../../utils/colorGenerator';
// O useCuttingAlgorithm NÃO É MAIS USADO AQUI, pois o App.jsx faz o loop.


/**
 * Sub-componente que APENAS desenha o layout já calculado.
 */
const SheetLayout = ({ plan, colorMap }) => {
  const { sheet, placedPieces } = plan; // O plan agora contém placedPieces diretamente!

  const sheetWidth = parseFloat(sheet.width);
  const sheetHeight = parseFloat(sheet.height);

  return (
    <svg 
      className="cutting-sheet-svg"
      width="100%" 
      viewBox={`0 0 ${sheetWidth} ${sheetHeight}`}
    >
      {/* Desenha a Chapa (fundo) */}
      <rect 
        x="0" y="0" 
        width={sheetWidth} 
        height={sheetHeight} 
        className="sheet-background"
      />
      {/* Texto com as dimensões da Chapa */}
      <text
        x={sheetWidth / 2}
        y="25"
        className="sheet-text"
      >
        Chapa: {sheetWidth} x {sheetHeight} mm
      </text>

      {/* Mapeia e desenha as PEÇAS POSICIONADAS */}
      {placedPieces.map((piece, index) => {
        // piece agora contém { x, y, originalWidth, originalHeight, ... }
        const color = colorMap[piece.identifier] || '#CCCCCC';
        const pieceName = piece.name;
        // Usamos as dimensões originais que o algoritmo já salvou
        const pieceDimensions = `${piece.originalWidth}x${piece.originalHeight}`;
        
        return (
          <g key={index}>
            <rect
              x={piece.x} 
              y={piece.y} 
              width={piece.originalWidth}  // Tamanho original
              height={piece.originalHeight} // Tamanho original
              fill={color}
              className="piece-rect"
            />
            {/* Texto da Peça */}
            <text
              x={piece.x + piece.originalWidth / 2}
              y={piece.y + piece.originalHeight / 2}
              className="piece-text"
            >
              {pieceName && (
                <tspan x={piece.x + piece.originalWidth / 2} dy="-0.6em">
                  {pieceName}
                </tspan>
              )}
              <tspan 
                x={piece.x + piece.originalWidth / 2} 
                dy={pieceName ? "1.2em" : "0"}
              >
                {pieceDimensions}
              </tspan>
            </text>
          </g>
        );
      })}
    </svg>
  );
};


// --- Componente Principal ---
// Agora ele recebe 'kerf' (fresa), mas não o usa. Apenas repassa a nova estrutura.
const CuttingPlanViewer = ({ generatedPlans }) => {
  if (!generatedPlans || generatedPlans.length === 0) {
    return (
      <div className="plan-viewer-container">
        <h2>Planos de Corte Gerados</h2>
        <p>Nenhuma peça foi atribuída ou houve erro no cálculo.</p>
      </div>
    );
  }

  // Lógica do Mapa de Cores (COM alteração na leitura da nova estrutura)
  const colorMap = {};
  let colorIndex = 0;
  generatedPlans.forEach(item => {
    // Agora o item.plan tem 'placedPieces'
    item.plan.placedPieces.forEach(piece => { 
      const pieceIdentifier = piece.identifier; // O algoritmo já criou o identificador
      if (!colorMap[pieceIdentifier]) {
        colorMap[pieceIdentifier] = getSoftColor(colorIndex);
        colorIndex++; 
      }
    });
  });

  return (
    <div className="plan-viewer-container">
      <h2>Planos de Corte Gerados</h2>
      
      {generatedPlans.map((item, index) => {
        const { plan, count } = item;
        
        return (
          <div key={`${plan.sheet.id}-${index}`} className="plan-wrapper">
            
            <h3>
              {count > 1 && (
                <span className="plan-count">x{count}</span>
              )}
              Plano para: {plan.sheet.name} (Chapa {plan.sheet.width} x {plan.sheet.height} mm)
            </h3>
            
            <div className="svg-container">
              {/* Chama o SheetLayout, que apenas desenha */}
              <SheetLayout 
                plan={plan} 
                colorMap={colorMap} 
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CuttingPlanViewer;