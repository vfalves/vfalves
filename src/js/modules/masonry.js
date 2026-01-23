export default function initMasonry() {
  const grid = document.querySelector('.masonry-grid');
  const items = document.querySelectorAll('.masonry-item');

  // Proteção: se não houver grid na página, para a execução
  if (!grid || items.length === 0) return;

  // Função Principal: Calcula quantos "blocos de 10px" a imagem precisa
  const resizeItem = (item) => {
    const content = item.querySelector('.masonry-content');
    if (!content) return;

    const rowHeight = 10; // Deve bater com o CSS grid-auto-rows
    const rowGap = 0;     // Deve bater com o CSS gap
    
    // Altura do conteúdo + padding extra inferior para segurança
    const contentHeight = content.getBoundingClientRect().height;
    
    // Cálculo Matemático
    const rowSpan = Math.ceil((contentHeight + rowGap) / (rowHeight + rowGap));

    // Aplica no estilo inline do elemento
    item.style.gridRowEnd = `span ${rowSpan}`;
  };

  const resizeAllItems = () => {
    items.forEach(resizeItem);
  };

  // 1. Monitorar carregamento das imagens (Crucial para altura correta)
  items.forEach(item => {
    const img = item.querySelector('img');
    if (img) {
      if (img.complete) {
        resizeItem(item);
      } else {
        img.addEventListener('load', () => resizeItem(item));
      }
    }
  });

  // 2. Monitorar redimensionamento da janela
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(resizeAllItems, 100);
  });

  // 3. Execução inicial
  resizeAllItems();
}