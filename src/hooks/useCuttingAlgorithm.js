// src/hooks/useCuttingAlgorithm.js

export function runPacker(sheetWidth, sheetHeight, pieces, kerf, margin = 0) {
  
  const allPieces = pieces.flatMap(piece => {
    const pieceWidth = parseFloat(piece.width);
    const pieceHeight = parseFloat(piece.height);
    const quantity = parseInt(piece.quantity) || 1;

    return Array.from({ length: quantity }, () => ({
      width: pieceWidth,
      height: pieceHeight,
      identifier: piece.name || `peça-${piece.width}x${piece.height}`,
      name: piece.name
    }));
  });

  // Ordena por área decrescente
  allPieces.sort((a, b) => (b.width * b.height) - (a.width * a.height));

  let placedPieces = []; 
  let remainingPieces = [];
  
  // --- APLICAÇÃO DA MARGEM ---
  const usableWidth = sheetWidth - (margin * 2);
  const usableHeight = sheetHeight - (margin * 2);

  if (usableWidth <= 0 || usableHeight <= 0) {
      return { placedPieces: [], remainingPieces: allPieces };
  }

  let spaces = [{ 
      x: margin, 
      y: margin, 
      width: usableWidth, 
      height: usableHeight 
  }]; 

  for (const piece of allPieces) {
    // Removemos 'let fitted = false;' pois não é mais usada
    
    let bestSpaceIndex = -1;
    let bestOrientation = 0; 
    let bestScore = Infinity; 

    // Tenta as duas orientações
    const orientations = [
      { w: piece.width, h: piece.height, rotated: false },
    ];
    if (piece.width !== piece.height) {
      orientations.push({ w: piece.height, h: piece.width, rotated: true });
    }

    // Busca o melhor espaço em toda a lista
    for (let i = 0; i < spaces.length; i++) {
      const space = spaces[i];

      for (let j = 0; j < orientations.length; j++) {
        const dim = orientations[j];
        const pieceW_kerf = dim.w + kerf;
        const pieceH_kerf = dim.h + kerf;

        // Verifica se cabe
        if (pieceW_kerf <= space.width + 0.001 && pieceH_kerf <= space.height + 0.001) {
          
          const remainderX = space.width - pieceW_kerf;
          const remainderY = space.height - pieceH_kerf;
          
          // BSSF: Menor sobra em qualquer eixo
          const score = Math.min(remainderX, remainderY);

          if (score < bestScore) {
            bestScore = score;
            bestSpaceIndex = i;
            bestOrientation = j;
          }
        }
      }
    }

    // Se achou um lugar (bestSpaceIndex diferente de -1)
    if (bestSpaceIndex !== -1) {
      const space = spaces[bestSpaceIndex];
      const dim = orientations[bestOrientation];
      
      placedPieces.push({
        ...piece,
        x: space.x,
        y: space.y,
        originalWidth: dim.w, 
        originalHeight: dim.h 
      });

      const pieceW_kerf = dim.w + kerf;
      const pieceH_kerf = dim.h + kerf;

      spaces.splice(bestSpaceIndex, 1); 

      const w_rest = space.width - pieceW_kerf;
      const h_rest = space.height - pieceH_kerf;

      // Divisão Shorter Axis Split
      if (w_rest <= h_rest) {
        if (w_rest > 0.001) spaces.push({ x: space.x + pieceW_kerf, y: space.y, width: w_rest, height: pieceH_kerf });
        if (h_rest > 0.001) spaces.push({ x: space.x, y: space.y + pieceH_kerf, width: space.width, height: h_rest });
      } else {
        if (w_rest > 0.001) spaces.push({ x: space.x + pieceW_kerf, y: space.y, width: w_rest, height: space.height });
        if (h_rest > 0.001) spaces.push({ x: space.x, y: space.y + pieceH_kerf, width: pieceW_kerf, height: h_rest });
      }
      
      // Removemos 'fitted = true;'
      
    } else {
      remainingPieces.push(piece);
    }
  }

  return { placedPieces, remainingPieces };
}