// src/components/PDF/PdfGenerator.jsx

import React from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Estilos para o botão
import '../InputForms/SheetInput.css'; 

const PdfGenerator = () => {
  
  const generatePdf = () => {
    // 1. Encontra os elementos
    const summaryElement = document.querySelector('.summary-container'); // <-- 1. ENCONTRA A TABELA
    const planWrappers = document.querySelectorAll('.plan-wrapper');
    
    if (planWrappers.length === 0) {
      alert("Nenhum plano de corte foi gerado para imprimir.");
      return;
    }

    // 2. Cria o PDF
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageMargin = 5;
    const pageWidth = pdf.internal.pageSize.getWidth() - (pageMargin * 2);
    let currentY = pageMargin;

    // 3. Adiciona o Título
    pdf.setFontSize(22);
    pdf.text('Plano de Corte', pdf.internal.pageSize.getWidth() / 2, currentY + 10, { align: 'center' });
    currentY += 20;

    // 4. Loop assíncrono para adicionar os elementos
    const processElements = async () => {
      
      // --- 5. ADICIONA A TABELA DE RESUMO PRIMEIRO ---
      if (summaryElement) {
        try {
          const canvas = await html2canvas(summaryElement, { scale: 2 });
          const imgData = canvas.toDataURL('image/png');
          
          const imgWidth = pageWidth;
          const imgHeight = (canvas.height * imgWidth) / canvas.width;

          // Verifica se cabe (improvável para a tabela, mas é uma boa prática)
          if (currentY + imgHeight > pdf.internal.pageSize.getHeight() - pageMargin) {
            pdf.addPage();
            currentY = pageMargin;
          }

          pdf.addImage(imgData, 'PNG', pageMargin, currentY, imgWidth, imgHeight);
          currentY += imgHeight + 10; // Adiciona um espaçamento
          
        } catch (error) {
          console.error("Erro ao adicionar tabela de resumo ao PDF:", error);
        }
      }
      // --- FIM DA ADIÇÃO DA TABELA ---

      
      // --- 6. ADICIONA OS PLANOS DE CORTE (lógica antiga) ---
      for (const wrapper of planWrappers) {
        const canvas = await html2canvas(wrapper, { scale: 2 });
        const imgData = canvas.toDataURL('image/png');
        
        const imgWidth = pageWidth;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        
        // VERIFICA SE CABE NA PÁGINA ATUAL (Lógica de não cortar o plano)
        if (currentY + imgHeight > pdf.internal.pageSize.getHeight() - pageMargin) {
          pdf.addPage(); // Se não couber, adiciona uma nova página
          currentY = pageMargin; // Reseta o Y para o topo
        }
        
        pdf.addImage(imgData, 'PNG', pageMargin, currentY, imgWidth, imgHeight);
        currentY += imgHeight + 10; // Adiciona um espaçamento de 10mm
      }
      
      // 7. Abre o PDF
      pdf.output('bloburl');
      window.open(pdf.output('bloburl'), '_blank');
    };

    processElements(); // Inicia o processo
  };

  return (
    <div className="pdf-generator-container">
      <button className="generate-pdf-btn" onClick={generatePdf}>
        Gerar PDF dos Planos
      </button>
    </div>
  );
};

// Estilos...
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
  .pdf-generator-container {
    padding: 20px;
    background-color: #f0f0f0;
    text-align: center;
    border-radius: 8px;
    margin-top: -1px;
  }
  .generate-pdf-btn {
    background-color: #4A4A4A;
    color: white;
    font-size: 1rem;
    padding: 12px 25px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-weight: bold;
  }
  .generate-pdf-btn:hover {
    background-color: #333;
  }
`;
document.head.appendChild(styleSheet);

export default PdfGenerator;