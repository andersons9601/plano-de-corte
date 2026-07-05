// src/components/InputForms/PieceInput.jsx

import React, { useState, useEffect } from 'react';
import './PieceInput.css';

const loadSavedPieces = () => {
  try {
    const saved = localStorage.getItem('savedPieces');
    return saved ? JSON.parse(saved) : []; 
  } catch {
    return [];  
  }
};

const PieceInput = ({ pieces, setPieces, availableSheets }) => {
  const [savedSuggestions, setSavedSuggestions] = useState([]);

  useEffect(() => {
    setSavedSuggestions(loadSavedPieces());
  }, []); 

  const handleAddPiece = () => {
    const newId = pieces.length > 0 ? Math.max(...pieces.map(p => p.id)) + 1 : 1;
    const newPiece = { id: newId, name: '', width: '', height: '', quantity: '', sheetId: null };
    setPieces([...pieces, newPiece]);
  };

  const handleRemovePiece = (idToRemove) => {
    if (pieces.length <= 1) return; 
    setPieces(pieces.filter(piece => piece.id !== idToRemove));
  };

  const handlePieceChange = (id, field, value) => {
    const suggestion = (field === 'name') 
      ? savedSuggestions.find(s => s.name === value)
      : null;

    setPieces(currentPieces => 
      currentPieces.map(piece => {
        if (piece.id !== id) return piece;

        if (suggestion) {
          return {
            ...piece, 
            name: suggestion.name,
            width: suggestion.width,
            height: suggestion.height,
            quantity: suggestion.quantity || piece.quantity,
          };
        } 
        return { ...piece, [field]: value };
      })
    );
  };

  return (
    <div className="form-section">
      <h3>2. Cadastrar Peças</h3>

      <datalist id="piece-suggestions">
        {savedSuggestions.map(s => (
          <option key={s.name} value={s.name}>
            {`${s.width}x${s.height} (Qtd: ${s.quantity})`}
          </option>
        ))}
      </datalist>
      
      <div className="piece-header">
        <span className="col-name">Nome da Peça</span>
        <span className="col-width">Largura (mm)</span>
        <span className="col-height">Altura (mm)</span>
        <span className="col-quantity">Qtd.</span>
        <span className="col-sheet">Chapa de Origem</span>
        <span className="col-action">Ação</span>
      </div>

      {pieces.map(piece => (
        <div key={piece.id} className="piece-item">
          
          <div className="input-wrapper name-wrapper">
            <span className="mobile-label">Nome da Peça</span>
            <input 
                type="text"
                className="col-name"
                placeholder="Ex: Porta" /* Exemplo claro */
                value={piece.name}
                onChange={(e) => handlePieceChange(piece.id, 'name', e.target.value)}
                list="piece-suggestions" 
            />
          </div>
          
          <div className="input-wrapper">
            <span className="mobile-label">Largura (mm)</span>
            <input 
                type="number" 
                className="col-width" 
                placeholder="Ex: 300" /* Exemplo claro */
                value={piece.width}
                onChange={(e) => handlePieceChange(piece.id, 'width', e.target.value)}
            />
          </div>

          <div className="input-wrapper">
            <span className="mobile-label">Altura (mm)</span>
            <input 
                type="number" 
                className="col-height" 
                placeholder="Ex: 200" /* Exemplo claro */
                value={piece.height}
                onChange={(e) => handlePieceChange(piece.id, 'height', e.target.value)}
            />
          </div>

          <div className="input-wrapper">
            <span className="mobile-label">Qtd.</span>
            <input 
                type="number" 
                className="col-quantity" 
                placeholder="Ex: 10" /* Exemplo claro */
                value={piece.quantity}
                onChange={(e) => handlePieceChange(piece.id, 'quantity', e.target.value)}
            />
          </div>
          
          <div className="input-wrapper sheet-select-wrapper">
            <span className="mobile-label">Chapa de Origem</span>
            <select
                className="col-sheet"
                value={piece.sheetId || ''}
                onChange={(e) => handlePieceChange(piece.id, 'sheetId', e.target.value)}
            >
                <option value="">Selecione...</option>
                {availableSheets.map(sheet => (
                <option key={sheet.id} value={sheet.id}>
                    {sheet.name || `Chapa ${sheet.id}`}
                </option>
                ))}
            </select>
          </div>

          <div className="col-action">
            <button 
              className="remove-btn"
              onClick={() => handleRemovePiece(piece.id)}
            >
              Remover
            </button>
          </div>
        </div>
      ))}

      <div className="add-piece-container">
        <button 
          className="add-btn" 
          onClick={handleAddPiece}
        >
          + Adicionar Peça
        </button>
      </div>
    </div>
  );
};

export default PieceInput;