  // Toggle Feature Cards
  function toggleFeatures() {
    const cards = document.querySelector('.floating-cards');
    cards.style.display = cards.style.display === 'flex' ? 'none' : 'flex';
  }

  // Title Color Changer
  const title = document.querySelector('.app-title');
  const colors = [
    '#EA40A4', '#3A82EE', '#28C76F', '#FF9F43', '#7367F0', '#FF5B57',
    '#9C27B0', '#E91E63', '#00BCD4', '#4CAF50', '#FF5722', '#03A9F4',
    '#7E57C2', '#FF9800', '#009688', '#CDDC39', '#8BC34A', '#FFC107',
    '#607D8B', '#F06292', '#BA68C8', '#7986CB', '#4DB6AC', '#81C784',
    '#AED581', '#DCE775', '#FFF176', '#FFD54F', '#FFB74D', '#A1887F',
    '#90A4AE', '#B39DDB', '#64B5F6', '#4FC3F7', '#4DD0E1', '#4DB6AC',
    '#81C784', '#AED581', '#DCE775', '#FFF176', '#FFD54F', '#FFB74D',
    '#F48FB1', '#CE93D8', '#B39DDB', '#9FA8DA', '#80DEEA', '#80CBC4',
    '#A5D6A7', '#C5E1A5'
  ];
  let colorIndex = 0;

  setInterval(() => {
    if (title) {
      title.style.color = colors[colorIndex];
      colorIndex = (colorIndex + 1) % colors.length;
    }
  }, 1500);
