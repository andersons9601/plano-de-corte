// src/utils/colorGenerator.js

// Estas são as cores base em tons de cinza e laranja
const colors = [
  '#E0E0E0', // Cinza claro
  '#FFDAB9', // PeachPuff (Laranja claro)
  '#D3D3D3', // Cinza
  '#FFE4B5', // Moccasin (Laranja)
  '#C0C0C0', // Prata
  '#FFDEAD'  // NavajoWhite (Laranja)
];

/**
 * Pega um índice e retorna uma cor da paleta
 * de forma cíclica.
 */
export const getSoftColor = (index) => {
  // O operador % (módulo) garante que sempre pegamos uma
  // cor válida, mesmo se o índice for maior que a lista.
  return colors[index % colors.length];
};