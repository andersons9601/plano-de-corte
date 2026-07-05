// src/components/InputForms/SheetInput.jsx

import React, { useState, useEffect } from 'react';
import './SheetInput.css';

const loadSavedSheets = () => {
  try {
    const saved = localStorage.getItem('savedSheets');
    return saved ? JSON.parse(saved) : []; 
  } catch {
    return [];
  }
};

const SheetInput = ({ sheets, setSheets, kerf, setKerf, margin, setMargin }) => {
  const [savedSuggestions, setSavedSuggestions] = useState([]);

  useEffect(() => {
    setSavedSuggestions(loadSavedSheets());
  }, []); 

  const handleAddSheet = () => {
    const newId = sheets.length > 0 ? Math.max(...sheets.map(s => s.id)) + 1 : 1;
    setSheets([...sheets, { id: newId, name: '', width: '', height: '' }]);
  };

  const handleRemoveSheet = (idToRemove) => {
    if (sheets.length <= 1) return;
    setSheets(sheets.filter(sheet => sheet.id !== idToRemove));
  };

  const handleSheetChange = (id, field, value) => {
    const suggestion = (field === 'name') 
      ? savedSuggestions.find(s => s.name === value)
      : null;

    setSheets(currentSheets => 
      currentSheets.map(sheet => {
        if (sheet.id !== id) return sheet;
        if (suggestion) {
          return {
            ...sheet, 
            name: suggestion.name,
            width: suggestion.width,
            height: suggestion.height,
          };
        } 
        return { ...sheet, [field]: value };
      })
    );
  };

  return (
    <div className="form-section">
      <h3>1. Cadastrar Chapas e Configurações</h3>

      <datalist id="sheet-suggestions">
        {savedSuggestions.map(s => (
          <option key={s.name} value={s.name}>
            {`${s.width}x${s.height}`}
          </option>
        ))}
      </datalist>
      
      <div className="sheet-header">
        <span className="col-name">Nome da Chapa</span>
        <span className="col-width">Largura (mm)</span>
        <span className="col-height">Altura (mm)</span>
        <span className="col-action">Ação</span>
      </div>

      {sheets.map(sheet => (
        <div key={sheet.id} className="sheet-item">
          
          <div className="input-group">
            <span className="mobile-label">Nome da Chapa</span>
            <input
              type="text"
              className="col-name"
              placeholder="Ex: Aço 2mm"  /* Placeholder de exemplo */
              value={sheet.name}
              onChange={(e) => handleSheetChange(sheet.id, 'name', e.target.value)}
              list="sheet-suggestions" 
            />
          </div>

          <div className="input-group">
            <span className="mobile-label">Largura (mm)</span>
            <input
              type="number"
              className="col-width"
              placeholder="Ex: 2750" /* Placeholder de exemplo */
              value={sheet.width}
              onChange={(e) => handleSheetChange(sheet.id, 'width', e.target.value)}
            />
          </div>

          <div className="input-group">
            <span className="mobile-label">Altura (mm)</span>
            <input
              type="number"
              className="col-height"
              placeholder="Ex: 1850" /* Placeholder de exemplo */
              value={sheet.height}
              onChange={(e) => handleSheetChange(sheet.id, 'height', e.target.value)}
            />
          </div>

          <div className="col-action">
            <button 
              className="remove-btn"
              onClick={() => handleRemoveSheet(sheet.id)}
            >
              Remover
            </button>
          </div>
        </div>
      ))}
      
      <div className="sheet-controls">
        <button className="add-btn" onClick={handleAddSheet}>
          + Adicionar Chapa
        </button>
        
        <div className="settings-group">
            <div className="form-group kerf-group">
            <label htmlFor="kerf">Espaçamento (mm)</label> 
            <input 
                type="number" 
                id="kerf" 
                value={kerf}
                onChange={(e) => setKerf(e.target.value)}
            />
            </div>

            <div className="form-group kerf-group">
            <label htmlFor="margin">Margem (mm)</label> 
            <input 
                type="number" 
                id="margin" 
                value={margin}
                onChange={(e) => setMargin(e.target.value)}
            />
            </div>
        </div>
      </div>

    </div>
  );
};

export default SheetInput;