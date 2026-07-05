// src/App.jsx

import React, { useState } from 'react';
import './App.css';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import SiteSummary from './components/Intro/SiteSummary.jsx'; 
import SheetInput from './components/InputForms/SheetInput.jsx';
import PieceInput from './components/InputForms/PieceInput.jsx';
import Controls from './components/InputForms/Controls.jsx';
import CuttingPlanViewer from './components/CuttingPlan/CuttingPlanViewer.jsx';
import PdfGenerator from './components/PDF/PdfGenerator.jsx';
import SummaryTable from './components/Summary/SummaryTable.jsx'; 
import { runPacker } from './hooks/useCuttingAlgorithm.js';

// --- Funções Helper para Salvar Dados no LocalStorage ---
const savePiecesToLocalStorage = (piecesToSave) => {
  try {
    const existingPieces = JSON.parse(localStorage.getItem('savedPieces')) || [];
    const existingMap = new Map(existingPieces.map(p => [p.name, p]));
    piecesToSave.forEach(piece => {
      if (piece.name && piece.width && piece.height && piece.quantity) {
        existingMap.set(piece.name, { 
          name: piece.name, 
          width: piece.width, 
          height: piece.height, 
          quantity: piece.quantity 
        });
      }
    });
    const uniquePieces = Array.from(existingMap.values());
    localStorage.setItem('savedPieces', JSON.stringify(uniquePieces));
  } catch (error) { console.error("Falha ao salvar peças no localStorage:", error); }
};

const saveSheetsToLocalStorage = (sheetsToSave) => {
  try {
    const existingSheets = JSON.parse(localStorage.getItem('savedSheets')) || [];
    const existingMap = new Map(existingSheets.map(s => [s.name, s]));
    sheetsToSave.forEach(sheet => {
      if (sheet.name && sheet.width && sheet.height) {
        existingMap.set(sheet.name, { 
          name: sheet.name, 
          width: sheet.width, 
          height: sheet.height 
        });
      }
    });
    const uniqueSheets = Array.from(existingMap.values());
    localStorage.setItem('savedSheets', JSON.stringify(uniqueSheets));
  } catch (error) { console.error("Falha ao salvar chapas no localStorage:", error); }
};
// --------------------------------------------------------


function App() {
  // --- Estados de Dados ---
  const [sheets, setSheets] = useState([
    { id: 1, name: '', width: '', height: '' }
  ]);
  const [pieces, setPieces] = useState([
    { id: 1, name: '', width: '', height: '', quantity: '', sheetId: 1 }
  ]);
  const [kerf, setKerf] = useState(4); // Espessura da serra
  const [margin, setMargin] = useState(10); // Margem da chapa
  
  const [generatedPlans, setGeneratedPlans] = useState(null);

  // --- Estado do Tema (Modo Escuro) ---
  const [darkMode, setDarkMode] = useState(() => {
    // Tenta ler a preferência salva, ou usa falso (claro) como padrão
    const savedMode = localStorage.getItem('darkMode');
    return savedMode === 'true';
  });

  // Função para alternar o tema
  const toggleTheme = () => {
    setDarkMode(prev => {
      const newMode = !prev;
      localStorage.setItem('darkMode', newMode); // Salva a preferência
      return newMode;
    });
  };

  // --- Lógica Principal: Gerar Planos ---
  const handleGeneratePlans = () => {
    // 1. Salva os inputs para sugestões futuras
    savePiecesToLocalStorage(pieces);
    saveSheetsToLocalStorage(sheets);
    console.log("Iniciando o gerenciamento de planos de corte...");

    const finalPlans = [];
    const kerfValue = parseFloat(kerf) || 0;
    const marginValue = parseFloat(margin) || 0;

    // 2. Itera sobre cada tipo de chapa configurada
    sheets.forEach(sheet => {
      // Filtra as peças destinadas a esta chapa
      let remainingPieces = pieces.filter(
        piece => piece.sheetId === sheet.id || parseInt(piece.sheetId) === sheet.id
      );
      
      let planIndex = 1;
      const sheetWidth = parseFloat(sheet.width);
      const sheetHeight = parseFloat(sheet.height);
      
      // 3. Loop: Enquanto houver peças, cria novas chapas
      while (remainingPieces.length > 0) {
        // Chama o algoritmo (runPacker)
        const result = runPacker(sheetWidth, sheetHeight, remainingPieces, kerfValue, marginValue);
        
        // Proteção contra loop infinito se uma peça for maior que a chapa
        if (result.placedPieces.length === 0 && remainingPieces.length > 0) {
          console.error(`Erro: Peças restantes não couberam na chapa ${sheet.name}.`);
          alert(`Erro: Algumas peças são grandes demais para a chapa "${sheet.name}" (considerando margens).`);
          break; 
        }

        // Cria uma assinatura única para o layout gerado
        const signatureArray = result.placedPieces.map(p => 
          `${p.identifier}_${p.originalWidth}x${p.originalHeight}`
        ).sort();
        const signature = signatureArray.join('|');

        // Adiciona o plano à lista
        finalPlans.push({
          sheet: sheet,
          placedPieces: result.placedPieces,
          signature: signature,
          id: `${sheet.id}-${planIndex}` 
        });

        // Atualiza as peças que sobraram para a próxima iteração
        remainingPieces = result.remainingPieces;
        planIndex++;
      }
    });

    // 4. Agrupa planos idênticos
    const groupedPlansMap = new Map();
    finalPlans.forEach(plan => {
      const key = plan.sheet.id + '-' + plan.signature; 
      if (!groupedPlansMap.has(key)) {
        groupedPlansMap.set(key, { 
          plan: { sheet: plan.sheet, placedPieces: plan.placedPieces },
          count: 0 
        });
      }
      groupedPlansMap.get(key).count++;
    });

    const groupedPlans = Array.from(groupedPlansMap.values());
    setGeneratedPlans(groupedPlans); 
  };
  
  return (
    // Aplica a classe 'dark-mode' se o estado estiver ativo
    <div className={`App ${darkMode ? 'dark-mode' : ''}`}>
      
      <Header darkMode={darkMode} toggleTheme={toggleTheme} />
      
      <main className="content">
        <SiteSummary /> 

        <h2>Plano de Corte</h2>
        
        <SheetInput 
          sheets={sheets} setSheets={setSheets} 
          kerf={kerf} setKerf={setKerf}
          margin={margin} setMargin={setMargin}
        /> 
        
        <PieceInput 
          pieces={pieces} setPieces={setPieces} availableSheets={sheets}
        />
        
        <Controls onGenerate={handleGeneratePlans} />

        {generatedPlans && (
          <>
            <SummaryTable 
              generatedPlans={generatedPlans} pieces={pieces} sheets={sheets}
            />
            
            <CuttingPlanViewer 
              generatedPlans={generatedPlans}
            />
            
            <PdfGenerator />
          </>
        )}
        
      </main>

      <Footer />
    </div>
  );
}

export default App;