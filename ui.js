// ============ UI & WINDOW MANAGEMENT ============
let windows = [];
let zIndex = 10;
let dragging = null;
let dragOffset = { x: 0, y: 0 };

const clockEl = document.getElementById('clock');
const taskbarItems = document.getElementById('taskbar-items');
const desktop = document.getElementById('desktop');
const startBtn = document.getElementById('start-btn');
const startMenu = document.getElementById('start-menu');
const keyboardEl = document.getElementById('keyboard');
let keyboardVisible = false;

function updateClock() {
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
}
setInterval(updateClock, 1000);
updateClock();

startBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  startMenu.style.display = startMenu.style.display === 'block' ? 'none' : 'block';
});

document.addEventListener('click', (e) => {
  if (!startMenu.contains(e.target) && e.target !== startBtn) {
    startMenu.style.display = 'none';
function openWindow(type, title) {
  const id = 'win-' + Date.now();
  const canvas = createCanvas();
  const ctx = canvas.getContext('2d');

  const win = document.createElement('div');
  win.className = 'window';
  win.id = id;
  win.style.left = (50 + windows.length * 30) + 'px';
  win.style.top = (50 + windows.length * 30) + 'px';
  win.style.width = '600px';
  win.style.height = '400px';

  win.innerHTML = `
    <div class="window-header">
      <div class="window-title">${title}</div>
      <div class="window-controls">
        <button class="minimize">&#8212;</button>
        <button class="close">&#10005;</button>
      </div>
    </div>
    <div class="window-content" style="flex:1; overflow:hidden; position:relative;"></div>
  `;

  const content = win.querySelector('.window-content');
  content.appendChild(canvas);
  desktop.appendChild(win);

  win.style.zIndex = ++zIndex;

  const taskItem = document.createElement('div');
  taskItem.className = 'task-item active';
  taskItem.textContent = title;
  taskItem.onclick = () => {
    win.style.display = win.style.display === 'none' ? 'block' : 'none';
    win.style.zIndex = ++zIndex;
    document.querySelectorAll('.task-item').forEach(t => t.classList.remove('active'));
    taskItem.classList.add('active');
  };
  taskbarItems.appendChild(taskItem);

  win.querySelector('.close').onclick = () => {
    win.remove();
    taskItem.remove();
    windows = windows.filter(w => w.id !== id);
  };

  win.querySelector('.minimize').onclick = () => {
    win.style.display = 'none';
    taskItem.classList.remove('active');
  };

  const header = win.querySelector('.window-header');
  header.addEventListener('mousedown', (e) => {
    if (e.target.tagName === 'BUTTON') return;
    win.style.zIndex = ++zIndex;
    dragging = win;
    dragOffset.x = e.clientX - win.offsetLeft;
    dragOffset.y = e.clientY - win.offsetTop;
  });
function renderWindow(id) {
  const win = windows.find(w => w.id === id);
  if (!win) return;
  const { canvas, ctx } = win;

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (win.type === 'term') drawTerminal(ctx, win);
  if (win.type === 'text') drawTextEditor(ctx, win);
  if (win.type === 'calc') drawCalculator(ctx, win);
  if (win.type === 'about') drawAbout(ctx, win);
  if (win.type === 'paint') drawPaint(ctx, win);
  if (win.type === 'solitaire') drawSolitaire(ctx, win);
  if (win.type === 'minesweeper') drawMinesweeper(ctx, win);
  if (win.type === 'media') drawMedia(ctx, win);
  if (win.type === 'explorer') drawExplorer(ctx, win);

  requestAnimationFrame(() => renderWindow(id));
}

function drawTerminal(ctx, win) {
  ctx.fillStyle = '#0f0';
  ctx.font = '14px monospace';
  ctx.fillText('PC Émulateur v1.0 - Terminal', 10, 30);
  ctx.fillStyle = '#c9d1d9';
  for (let i = 0; i < win.termLines.length && i < 25; i++) {
    ctx.fillText(win.termLines[i], 10, 60 + i * 22);
  }
  ctx.fillStyle = '#0f0';
  ctx.fillText('>' + win.termInput + '_', 10, 60 + win.termLine * 22);
}

function drawTextEditor(ctx, win) {
  ctx.fillStyle = '#c9d1d9';
  ctx.font = '14px monospace';
  ctx.fillText('Éditeur de texte', 10, 30);
  for (let i = 0; i < win.textLines.length && i < 25; i++) {
    ctx.fillText(win.textLines[i], 10, 60 + i * 22);
  }
  ctx.fillStyle = '#0f0';
  ctx.fillText(win.textInput + '_', 10, 60 + win.textLines.length * 22);
}

function drawCalculator(ctx, win) {
  ctx.fillStyle = '#c9d1d9';
  ctx.font = '20px monospace';
  ctx.fillText('Calculatrice', 10, 30);
  ctx.fillText('Résultat: ' + win.calcResult, 10, 80);
}

function drawAbout(ctx, win) {
  ctx.fillStyle = '#c9d1d9';
  ctx.font = '14px monospace';
  ctx.fillText('À propos', 10, 30);
  for (let i = 0; i < win.aboutText.length && i < 25; i++) {
    ctx.fillText(win.aboutText[i], 10, 60 + i * 22);
  }
}

function drawPaint(ctx, win) {
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.fillStyle = '#c9d1d9';
  ctx.font = '16px sans-serif';
  ctx.fillText('Paint.exe - Dessin', 10, 30);
  ctx.fillStyle = '#3b82f6';
  ctx.font = '14px monospace';
  ctx.fillText('Couleur: ' + win.paintColor, 10, 60);
  ctx.fillText('Taille: ' + win.paintSize + 'px', 10, 85);
  ctx.fillText('Cliquez sur le canevas pour dessiner', 10, 110);
  ctx.fillStyle = win.paintColor;
  for (const p of win.paintPoints) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, win.paintSize, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawSolitaire(ctx, win) {
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.fillStyle = '#c9d1d9';
  ctx.font = '16px sans-serif';
  ctx.fillText('Solitaire.exe', 10, 30);
  ctx.font = '24px sans-serif';
  ctx.fillText('Score: ' + win.solitaireScore, 10, 70);
  ctx.font = '32px sans-serif';
  for (let i = 0; i < win.solitaireCards.length; i++) {
    ctx.fillText(win.solitaireCards[i], 10 + i * 70, 130);
  }
  ctx.font = '14px monospace';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('Cliquez sur une carte pour la déplacer', 10, 200);
}

function drawMinesweeper(ctx, win) {
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.fillStyle = '#c9d1d9';
  ctx.font = '16px sans-serif';
  ctx.fillText('Minesweeper.exe', 10, 30);
  ctx.font = '20px monospace';
  for (let i = 0; i < win.mineGrid.length; i++) {
    const x = 10 + (i % 10) * 40;
    const y = 70 + Math.floor(i / 10) * 30;
    ctx.fillText(win.mineGrid[i] || ' ', x, y);
  }
}

function initTerminal(win, canvas, ctx) {
  win.termLines = ['PC Émulateur v1.0', '> ', ''];
  win.termLine = 2;
  win.termInput = '';
}

function initTextEditor(win, canvas, ctx) {
  win.textLines = ['Bienvenue dans l\'éditeur de texte', '', 'Tapez votre texte ici...'];
  win.textLine = 0;
  win.textInput = '';
}

function initCalculator(win, canvas, ctx) {
  win.calcResult = '0';
}

function initAbout(win, canvas, ctx) {
  win.aboutText = ['PC Émulateur PWA v1.0', '', 'Émulateur de PC dans le navigateur', 'Créé avec agent-desktop et Gemini', '', 'Fonctionnalités:', '- Fenêtres déplaçables', '- Clavier virtuel', '- Terminal, Éditeur, Calculatrice', '- Design moderne', '- Gestionnaire de fichiers .exe'];
}

function initPaint(win, canvas, ctx) {
  win.paintColor = '#0f0';
  win.paintSize = 4;
  win.paintPoints = [];
}

function initSolitaire(win, canvas, ctx) {
  win.solitaireCards = ['A♠', 'K♥', 'Q♦', 'J♣', '10♠', '9♥', '8♦', '7♣'];
  win.solitaireScore = 0;
}

function initMinesweeper(win, canvas, ctx) {
  win.mineGrid = [];
  for (let i = 0; i < 100; i++) win.mineGrid.push(Math.random() > 0.8 ? '💣' : ' ');
}
function toggleKeyboard() {
  keyboardVisible = !keyboardVisible;
  keyboardEl.style.display = keyboardVisible ? 'grid' : 'none';
  startMenu.style.display = 'none';
}

const exeFiles = [
  { name: 'Notepad.exe', size: '45 KB', icon: '📝', type: 'editor' },
  { name: 'Calculator.exe', size: '32 KB', icon: '🧮', type: 'calc' },
  { name: 'Paint.exe', size: '128 KB', icon: '🎨', type: 'paint' },
  { name: 'Solitaire.exe', size: '256 KB', icon: '♠️', type: 'solitaire' },
  { name: 'Minesweeper.exe', size: '180 KB', icon: '💣', type: 'minesweeper' },
  { name: 'CommandPrompt.exe', size: '68 KB', icon: '💻', type: 'term' },
  { name: 'MediaPlayer.exe', size: '512 KB', icon: '🎵', type: 'media' },
  { name: 'FileExplorer.exe', size: '89 KB', icon: '📁', type: 'explorer' }
];

function openFileManager() {
  const fm = document.getElementById('file-manager');
  const fl = document.getElementById('file-list');
  fl.innerHTML = '';
  exeFiles.forEach(file => {
    const item = document.createElement('div');
    item.className = 'file-item';
    item.onclick = () => installExe(file);
    item.innerHTML = `
      <div class="file-icon">${file.icon}</div>
      <div>
        <div class="file-name">${file.name}</div>
        <div class="file-size">${file.size}</div>
      </div>
    `;
    fl.appendChild(item);
  });
  fm.style.display = 'block';
  startMenu.style.display = 'none';
}

function closeFileManager() {
  document.getElementById('file-manager').style.display = 'none';
}

function installExe(file) {
  const progress = document.getElementById('install-progress');
  let progressWidth = 0;
  const interval = setInterval(() => {
    progressWidth += 5;
    progress.style.transform = 'scaleX(' + (progressWidth / 100) + ')';
    if (progressWidth >= 100) {
      clearInterval(interval);
      progress.style.transform = 'scaleX(0)';
      closeFileManager();
      openWindow(file.type, file.name);
      showNotification(file.name + ' installé et lancé !');
    }
  }, 30);
}

function showNotification(msg) {
  const notif = document.getElementById('notifications');
  notif.textContent = msg;
  notif.style.color = '#3b82f6';
  setTimeout(function() { notif.textContent = 'PC Émulateur v1.0'; notif.style.color = '#94a3b8'; }, 3000);
}

function buildKeyboard() {
  const rows = [
    ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'Backspace'],
    ['Tab', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
    ['CapsLock', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'", 'Enter'],
    ['Shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/', 'Shift'],
    ['Ctrl', 'Alt', 'Space', 'Alt', 'Ctrl']
  ];

  keyboardEl.innerHTML = '';
  rows.forEach(function(row) {
    var rowDiv = document.createElement('div');
    rowDiv.style.display = 'flex';
    rowDiv.style.gap = '4px';
    rowDiv.style.marginBottom = '4px';
    row.forEach(function(key) {
      var k = document.createElement('div');
      k.className = 'key';
      k.textContent = key;
      if (key === 'Space') k.classList.add('wider');
      if (key === 'Backspace' || key === 'Enter' || key === 'Tab' || key === 'Shift') k.classList.add('wide');
      k.onclick = function() { handleKey(key); };
      rowDiv.appendChild(k);
    });
    keyboardEl.appendChild(rowDiv);
  });
}

function handleKey(key) {
  var activeWin = windows[windows.length - 1];
  if (!activeWin) return;

  if (key === 'Backspace') {
    if (activeWin.type === 'term') activeWin.termInput = activeWin.termInput.slice(0, -1);
    if (activeWin.type === 'text') activeWin.textInput = activeWin.textInput.slice(0, -1);
  } else if (key === 'Enter') {
    if (activeWin.type === 'term') {
      activeWin.termLines.push('> ' + activeWin.termInput);
      activeWin.termInput = '';
      activeWin.termLine++;
    }
    if (activeWin.type === 'text') {
      activeWin.textLines.push(activeWin.textInput);
      activeWin.textInput = '';
    }
  } else if (key === 'Space') {
    if (activeWin.type === 'term') activeWin.termInput += ' ';
    if (activeWin.type === 'text') activeWin.textInput += ' ';
  } else if (key.length === 1) {
    if (activeWin.type === 'term') activeWin.termInput += key;
    if (activeWin.type === 'text') activeWin.textInput += key;
  }
}

buildKeyboard();

document.addEventListener('mousemove', function(e) {
  if (dragging) {
    dragging.style.left = (e.clientX - dragOffset.x) + 'px';
    dragging.style.top = (e.clientY - dragOffset.y) + 'px';
  }
});

document.addEventListener('mouseup', function() {
  dragging = null;
});

document.addEventListener('keydown', function(e) {
  var activeWin = windows[windows.length - 1];
  if (!activeWin) return;

  if (e.key === 'Backspace') {
    if (activeWin.type === 'term') activeWin.termInput = activeWin.termInput.slice(0, -1);
    if (activeWin.type === 'text') activeWin.textInput = activeWin.textInput.slice(0, -1);
  } else if (e.key === 'Enter') {
    if (activeWin.type === 'term') {
      activeWin.termLines.push('> ' + activeWin.termInput);
      activeWin.termInput = '';
      activeWin.termLine++;
    }
    if (activeWin.type === 'text') {
      activeWin.textLines.push(activeWin.textInput);
      activeWin.textInput = '';
    }
  } else if (e.key === ' ') {
    if (activeWin.type === 'term') activeWin.termInput += ' ';
    if (activeWin.type === 'text') activeWin.textInput += ' ';
  } else if (e.key.length === 1) {
    if (activeWin.type === 'term') activeWin.termInput += e.key;
    if (activeWin.type === 'text') activeWin.textInput += e.key;
  }
});

function initMedia(win, canvas, ctx) {
  win.mediaPlaying = false;
  win.mediaTrack = 'Aucune piste';
}

function initExplorer(win, canvas, ctx) {
  win.explorerPath = 'C:\\>';
  win.explorerItems = ['Users', 'Windows', 'Program Files', 'Temp'];
}
function drawMedia(ctx, win) {
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.fillStyle = '#c9d1d9';
  ctx.font = '16px sans-serif';
  ctx.fillText('MediaPlayer.exe', 10, 30);
  ctx.font = '20px sans-serif';
  ctx.fillText(win.mediaPlaying ? '▶ Lecture en cours' : '⏸ En pause', 10, 70);
  ctx.font = '14px monospace';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('Piste: ' + win.mediaTrack, 10, 110);
  ctx.fillText('Album: Ma Musique', 10, 135);
  ctx.fillText('Artiste: Artiste Inconnu', 10, 160);
  ctx.fillStyle = '#3b82f6';
  ctx.fillRect(10, 200, 300, 8);
  ctx.fillRect(10, 200, win.mediaPlaying ? 150 : 0, 8);
}

function drawExplorer(ctx, win) {
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.fillStyle = '#c9d1d9';
  ctx.font = '16px sans-serif';
  ctx.fillText('FileExplorer.exe', 10, 30);
  ctx.font = '14px monospace';
  ctx.fillStyle = '#3b82f6';
  ctx.fillText(win.explorerPath, 10, 60);
  ctx.fillStyle = '#c9d1d9';
  for (let i = 0; i < win.explorerItems.length; i++) {
    ctx.fillText('📁 ' + win.explorerItems[i], 10, 90 + i * 25);
  }
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('Espace libre: 45.2 GB / 500 GB', 10, 250);
}

  win.addEventListener('mousedown', () => {
    win.style.zIndex = ++zIndex;
    document.querySelectorAll('.task-item').forEach(t => t.classList.remove('active'));
    taskItem.classList.add('active');
  });

  windows.push({ id, type, canvas, ctx, win, taskItem, title });

  if (type === 'term') initTerminal(win, canvas, ctx);
  if (type === 'text') initTextEditor(win, canvas, ctx);
  if (type === 'calc') initCalculator(win, canvas, ctx);
  if (type === 'about') initAbout(win, canvas, ctx);
  if (type === 'paint') initPaint(win, canvas, ctx);
  if (type === 'solitaire') initSolitaire(win, canvas, ctx);
  if (type === 'minesweeper') initMinesweeper(win, canvas, ctx);
  if (type === 'media') initMedia(win, canvas, ctx);
  if (type === 'explorer') initExplorer(win, canvas, ctx);

  renderWindow(id);
}
  }
});

function createCanvas() {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 600;
  return canvas;
}
﻿
