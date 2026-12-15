// ============ PC ÉMULATEUR CORE ============
const Emulator = {
  width: 80,
  height: 30,
  vram: [],
  registers: { ax: 0, bx: 0, cx: 0, dx: 0, ip: 0 },
  memory: new Uint8Array(65536),
  running: false,
  clockSpeed: 50,

  init() {
    this.vram = Array(this.width * this.height).fill(' ');
    this.clearScreen();
    this.print('PC Émulateur v1.0 - Prêt');
    this.print('Tapez help pour les commandes');
    this.print('');
  },

  clearScreen() {
    for (let i = 0; i < this.vram.length; i++) this.vram[i] = ' ';
  },

  print(text) {
    const lines = text.split('\n');
    for (const line of lines) {
      this.shiftRow();
      for (let i = 0; i < Math.min(line.length, this.width); i++) {
        this.vram[(this.height - 1) * this.width + i] = line[i];
      }
    }
  },

  shiftRow() {
    this.vram.splice(0, this.width);
    for (let i = 0; i < this.width; i++) this.vram.push(' ');
  },

  step() {
    this.registers.ip = (this.registers.ip + 1) % 65536;
  },

  render(ctx) {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.fillStyle = '#0f0';
    ctx.font = '14px monospace';
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const ch = this.vram[y * this.width + x];
        if (ch && ch !== ' ') {
          ctx.fillText(ch, x * 10, y * 20 + 15);
        }
      }
    }
  }
};

// Command processor
const Commands = {
  help: () => ['Commandes disponibles:', 'help - Affiche l\'aide', 'clear - Efface l\'écran', 'echo <texte> - Affiche du texte', 'ver - Version', 'time - Heure actuelle', 'cls - Efface l\'écran', 'dir - Liste les fichiers'],
  clear: () => { Emulator.clearScreen(); return []; },
  cls: () => { Emulator.clearScreen(); return []; },
  echo: (args) => [args.join(' ')],
  ver: () => ['PC Émulateur v1.0.0 - Build 2026'],
  time: () => [new Date().toLocaleTimeString('fr-FR')],
  dir: () => ['Volume sans nom', '', ' 01/01/2026  00:00    <DIR>  system', ' 01/01/2026  00:00    <DIR>  users', ' 01/01/2026  00:00    <DIR>  tmp', '               3 fichier(s)'],

  process(input) {
    const parts = input.trim().split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);
    if (this[cmd]) {
      return this[cmd](args);
    }
    return ['Commande inconnue: ' + cmd, 'Tapez help pour la liste'];
  }
};

Emulator.init();
﻿
