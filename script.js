/* 1K拼豆图纸实验室 · 交互脚本 */
(function () {
  'use strict';

  /* 项目元数据：发版时只需修改这里，页面上的版本号与仓库链接会自动同步 */
  var PROJECT = {
    name: '1K拼豆图纸实验室',
    version: 'v1.2.8',
    date: '2026-12-17',
    license: 'MIT',
    site: 'https://pd.bestu.top/',
    repo: 'https://github.com/860016/pindou-lab'
  };

  ['version', 'date', 'license'].forEach(function (key) {
    var nodes = document.querySelectorAll('[data-project-' + key + ']');
    nodes.forEach(function (node) { node.textContent = PROJECT[key]; });
  });
  document.querySelectorAll('[data-project-repo]').forEach(function (link) {
    if (PROJECT.repo) {
      link.href = PROJECT.repo;
    } else {
      link.href = '#opensource';
      link.textContent = '仓库地址待配置';
      link.setAttribute('aria-disabled', 'true');
      link.classList.add('btn-pending');
    }
  });
  document.querySelectorAll('[data-project-site]').forEach(function (link) {
    if (PROJECT.site) {
      link.href = PROJECT.site;
    }
  });

  var COLORS = [
    { id: 'coral',  hex: '#ff6b83', name: '珊瑚红' },
    { id: 'pink',   hex: '#ff9ec4', name: '樱花粉' },
    { id: 'yellow', hex: '#ffc247', name: '奶油黄' },
    { id: 'orange', hex: '#ff9855', name: '蜜橘橙' },
    { id: 'teal',   hex: '#1fb8a6', name: '薄荷绿' },
    { id: 'blue',   hex: '#5aa9f2', name: '天空蓝' },
    { id: 'violet', hex: '#8b7cf6', name: '薰衣草紫' },
    { id: 'ink',    hex: '#4a3f55', name: '深灰紫' }
  ];
  var CHAR_COLOR = { R: COLORS[0].hex, P: COLORS[1].hex, Y: COLORS[2].hex, B: COLORS[5].hex };

  /* ---------- 导航 ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var siteNav = document.getElementById('siteNav');
  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', function () {
      var open = siteNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        siteNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var sections = document.querySelectorAll('main section[id]');
  var navLinks = document.querySelectorAll('.site-nav a');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ---------- 首屏示意板 ---------- */
  var heroBoard = document.getElementById('heroBoard');
  var heartPattern = [
    '............',
    '..RR....YY..',
    '.RRRR..YYYY.',
    'RRRRRRRYYYYR',
    'RRRRRRRRRRRR',
    '.RRRRRRRRRR.',
    '..RRRRRRRR..',
    '...RRRRRR...',
    '....RRRR....',
    '.....RR.....',
    '............',
    '............'
  ];
  if (heroBoard) {
    heartPattern.forEach(function (row, r) {
      for (var c = 0; c < row.length; c++) {
        var bead = document.createElement('span');
        bead.className = 'mini-bead';
        var color = CHAR_COLOR[row[c]];
        if (color) {
          bead.style.setProperty('--c', color);
          bead.style.animationDelay = (r * 12 + c * 6) + 'ms';
        } else {
          bead.classList.add('empty');
        }
        heroBoard.appendChild(bead);
      }
    });
  }

  /* ---------- 在线试拼 ---------- */
  var board = document.getElementById('demoBoard');
  var palette = document.getElementById('palette');
  var levelSwitch = document.getElementById('levelSwitch');
  var levelDesc = document.getElementById('levelDesc');
  var status = document.getElementById('demoStatus');
  if (!board || !palette) return;

  var SIZE = 14;
  var selectedColor = COLORS[0].hex;
  var currentLevel = 'raw';
  var cells = [];
  var painting = false;
  var eraseMode = false;

  var LEVEL_TEXT = {
    raw: '颗粒独立立在底板上，此时可以任意调整位置——对应的就是真实制作中的“免费修改窗口”。',
    light: '轻微熔合：孔洞大而清晰，颗粒感强。连接还比较脆弱，搬动时要小心。',
    standard: '标准熔合：孔洞缩小但依然可见，结构牢固，是大多数作品最理想的状态。',
    heavy: '重熨：孔洞基本闭合、表面平滑，最结实，但颗粒质感会消失。'
  };

  // 调色板
  COLORS.forEach(function (color, index) {
    var chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'color-chip' + (index === 0 ? ' active' : '');
    chip.style.background = color.hex;
    chip.title = color.name;
    chip.setAttribute('aria-label', color.name);
    chip.addEventListener('click', function () {
      selectedColor = color.hex;
      palette.querySelectorAll('.color-chip').forEach(function (el) { el.classList.remove('active'); });
      chip.classList.add('active');
    });
    palette.appendChild(chip);
  });

  // 底板
  for (var i = 0; i < SIZE * SIZE; i++) {
    var cell = document.createElement('div');
    cell.className = 'demo-cell';
    cell.setAttribute('role', 'gridcell');
    board.appendChild(cell);
    cells.push(cell);
  }

  function paint(cell) {
    if (!cell || !cell.classList.contains('demo-cell')) return;
    if (eraseMode) {
      cell.classList.remove('filled');
      cell.style.removeProperty('--c');
    } else {
      cell.classList.add('filled');
      cell.style.setProperty('--c', selectedColor);
    }
    updateStatus();
  }

  function updateStatus() {
    var count = cells.filter(function (c) { return c.classList.contains('filled'); }).length;
    if (status) status.textContent = '已放置 ' + count + ' 颗 · ' + ({
      raw: '未熨烫', light: '轻熨', standard: '标准熔合', heavy: '重熨'
    }[currentLevel]);
  }

  board.addEventListener('pointerdown', function (e) {
    e.preventDefault();
    painting = true;
    eraseMode = e.button === 2 || e.ctrlKey;
    paint(e.target);
  });
  board.addEventListener('pointerover', function (e) {
    if (painting) paint(e.target);
  });
  window.addEventListener('pointerup', function () { painting = false; eraseMode = false; });
  board.addEventListener('contextmenu', function (e) { e.preventDefault(); });

  // 熔合程度
  if (levelSwitch) {
    levelSwitch.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentLevel = btn.dataset.level;
        levelSwitch.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        board.classList.remove('light', 'standard', 'heavy');
        if (currentLevel !== 'raw') board.classList.add(currentLevel);
        if (levelDesc) levelDesc.textContent = LEVEL_TEXT[currentLevel];
        updateStatus();
      });
    });
  }

  function setGrid(pattern) {
    cells.forEach(function (cell, index) {
      var r = Math.floor(index / SIZE);
      var c = index % SIZE;
      var ch = pattern[r] && pattern[r][c];
      var color = CHAR_COLOR[ch];
      cell.classList.toggle('filled', !!color);
      if (color) cell.style.setProperty('--c', color);
      else cell.style.removeProperty('--c');
    });
    updateStatus();
  }

  var samplePattern = [
    '..............',
    '..RR....RR....',
    '.RRRR..RRRR...',
    'RRRYYRRRRRRR..',
    'RRYPPYRRRRRR..',
    'RRRRRRRRRRRR..',
    '.RRRRRRRRRR...',
    '..RRRRRRRR....',
    '...RRRRRR.....',
    '....RRRR......',
    '.....RR.......',
    '..............',
    '..............',
    '..............'
  ];

  var loadSample = document.getElementById('loadSample');
  if (loadSample) loadSample.addEventListener('click', function () { setGrid(samplePattern); });

  var clearBtn = document.getElementById('clearBtn');
  if (clearBtn) clearBtn.addEventListener('click', function () {
    cells.forEach(function (cell) { cell.classList.remove('filled'); cell.style.removeProperty('--c'); });
    updateStatus();
  });

  var mirrorBtn = document.getElementById('mirrorBtn');
  if (mirrorBtn) mirrorBtn.addEventListener('click', function () {
    var snapshot = cells.map(function (cell) {
      return cell.classList.contains('filled') ? cell.style.getPropertyValue('--c') : null;
    });
    cells.forEach(function (cell, index) {
      var r = Math.floor(index / SIZE);
      var c = index % SIZE;
      var color = snapshot[r * SIZE + (SIZE - 1 - c)];
      cell.classList.toggle('filled', !!color);
      if (color) cell.style.setProperty('--c', color);
      else cell.style.removeProperty('--c');
    });
  });

  // 初始示例
  setGrid(samplePattern);
  updateStatus();
})();
