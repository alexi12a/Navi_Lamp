document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle.querySelector('.theme-icon');
  const themeText = themeToggle.querySelector('.theme-text');
  const brandLogos = document.querySelectorAll('.brand-logo, .hero-brand-logo');

  const lampStage = document.getElementById('lampStage');
  const lampPhoto = document.querySelector('.navi-lamp-photo');
  const levelButtons = document.querySelectorAll('.level-btn');
  const levelDescription = document.getElementById('levelDescription');
  const customizationProducts = document.getElementById('customizationProducts');
  const bedtimeStory = document.getElementById('bedtimeStory');
  const interactionProducts = document.getElementById('interactionProducts');

  let currentLevel = 2; // Inicia en "Interactúa"

  function setBrandLogo(isNight) {
    brandLogos.forEach((logo) => {
      logo.src = isNight ? logo.dataset.nightSrc : logo.dataset.daySrc;
    });
  }

  const levelsConfig = [
    {
      haloOpacity: '0',
      haloScale: '0.6',
      photoBrightness: '0.82',
      text: '<strong>Decora!</strong> Lista para descansar durante el día como un objeto decorativo.'
    },
    {
      haloOpacity: '0.42',
      haloScale: '0.85',
      photoBrightness: '0.92',
      text: '<strong>Modo Sueños:</strong> Luz tenue y relajante que acompaña toda la noche sin desvelar.'
    },
    {
      haloOpacity: '0.78',
      haloScale: '1',
      photoBrightness: '1',
      text: '<strong>Interactúa</strong> con un brillo cálido equilibrado para caminar con confianza por la habitación.'
    }
  ];

  // Función para actualizar el brillo de la lámpara
  function setBrightnessLevel(levelIndex) {
    currentLevel = levelIndex;
    const config = levelsConfig[levelIndex];

    // Actualiza variables CSS del halo
    document.documentElement.style.setProperty('--halo-opacity', config.haloOpacity);
    document.documentElement.style.setProperty('--halo-scale', config.haloScale);

    lampPhoto.style.filter = `brightness(${config.photoBrightness})`;
    customizationProducts.hidden = levelIndex !== 0;
    bedtimeStory.hidden = levelIndex !== 1;
    interactionProducts.hidden = levelIndex !== 2;

    // Actualiza texto descriptivo
    levelDescription.innerHTML = config.text;

    // Marca el botón activo
    levelButtons.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.level) === levelIndex);
    });
  }

  // Alternar Modo Día / Modo Noche
  themeToggle.addEventListener('click', () => {
    const isNight = body.classList.toggle('night-mode');
    body.classList.toggle('day-mode', !isNight);
    setBrandLogo(isNight);

    if (isNight) {
      themeIcon.textContent = '☀️';
      themeText.textContent = 'Modo Día';
      // Si estaba apagada al pasar a noche, la enciende automáticamente
      if (currentLevel === 0) setBrightnessLevel(2);
    } else {
      themeIcon.textContent = '🌙';
      themeText.textContent = 'Modo Noche';
    }
  });

  // Eventos en los botones del simulador
  levelButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedLevel = Number(btn.dataset.level);
      setBrightnessLevel(selectedLevel);
    });
  });

  // Clic directo sobre la lámpara para ciclar intensidades
  lampStage.addEventListener('click', () => {
    const nextLevel = (currentLevel + 1) % levelsConfig.length;
    setBrightnessLevel(nextLevel);
  });

  // Inicializar estado
  setBrandLogo(body.classList.contains('night-mode'));
  setBrightnessLevel(currentLevel);
});