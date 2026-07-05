# Plano de Corte

Uma aplicação web desenvolvida em **React** e **Vite** para otimização de planos de corte bidimensionais (2D). A ferramenta ajuda marcenarias e indústrias a aproveitarem ao máximo o material das chapas, reduzindo retalhos e desperdício.

## Funcionalidades

* ** Cadastro Dinâmico:** Entrada simplificada de múltiplas chapas e peças com quantidades personalizadas.
* ** Algoritmo de Corte Inteligente:** Utiliza uma variação do algoritmo de *Bin Packing* com **Corte Guilhotina (Guillotine Split)** e suporte a **rotação automática** de peças para maximizar a densidade.
* **Alinhamento e Preenchimento de Vãos:** Estratégia de ordenação *Best Fit* que prioriza o alinhamento no canto superior esquerdo e preenche retalhos remanescentes eficientemente.
* **Consideração de Fresa (Kerf):** Cálculo exato do espaçamento da lâmina de corte entre as peças.
* **Visualização Gráfica:** Renderização dos planos de corte gerados em SVG, mostrando as dimensões originais e posições exatas.
* **Exportação em PDF:** Geração automática de relatórios prontos para impressão contendo a tabela de resumo e os desenhos dos layouts.
* **Armazenamento Local:** Salvamento automático das últimas peças e chapas cadastradas no navegador (`localStorage`).

## Tecnologias Utilizadas

* [React](https://react.dev/)
* [Vite](https://vitejs.dev/)
* [JavaScript (ES6+)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
* [jsPDF](https://github.com/parallax/jsPDF) & [html2canvas](https://html2canvas.hertzen.com/)

## Como Executar o Projeto

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/andersons9601/plano-de-corte.git](https://github.com/andersons/plano-de-corte.git)
   ```
2. **Acesse a pasta do projeto:**
    ```Bash
    cd plano-de-corte
    ```
3. **Instale as dependências:**
    ```Bash
    npm install
    ```
4. **Inicie o servidor de desenvolvimento:**
    ```Bash
    npm run dev
    ```
5. **Acesse no navegador o endereço fornecido no terminal (geralmente http://localhost:5173).**
    
## Prévia da Aplicação

<img src="./screenshots/tela-principal.png" alt="Tela principal" width="800">

## Como Usar

1. **Cadastre as Chapas:** Inserir o nome e as dimensões (largura x altura em mm) do material disponível.
2. **Adicione as Peças:** Informe as medidas, a quantidade e selecione de qual chapa aquela peça será cortada.
3. **Ajuste a Serra:** Defina a espessura do corte da serra em milímetros para que o cálculo de espaçamento seja exato.
4. **Gere o Plano:** Clique em **Gerar Plano de Corte** para visualizar a organização otimizada das peças (com rotação e encaixe automático).
5. **Exporte para PDF:** Utilize o botão de exportação para gerar o documento final pronto para a produção na oficina.