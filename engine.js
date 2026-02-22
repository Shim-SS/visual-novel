// ===== ゲームエンジン =====
// BLビジュアルノベル「蒼穹のキスマーク」

// --- ゲーム状態 ---
const gameState = {
    currentScene: null,
    affection: { ren: 0, takumi: 0 },
    isTyping: false,
    isAuto: false,
    isSkip: false,
    autoTimer: null,
    skipTimer: null,
    typeTimer: null,
    textSpeed: 50,
    autoSpeed: 3000,
    currentText: '',
    displayedChars: 0,
    log: [],
    saves: {},
    unlockedCGs: [],
    unlockedEndings: [],
    previousScreen: 'titleScreen',
    ageVerified: false,
    isSaveMode: true
};

// --- 初期化 ---
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    loadSettings();
    loadSaveData();
    setupEventListeners();
});

// --- パーティクルシステム ---
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const particles = [];
    const particleCount = 60;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            size: Math.random() * 2.5 + 0.5,
            opacity: Math.random() * 0.4 + 0.1,
            hue: Math.random() > 0.5 ? 260 : 340
        });
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue}, 70%, 70%, ${p.opacity})`;
            ctx.fill();

            // Glow
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue}, 70%, 70%, ${p.opacity * 0.15})`;
            ctx.fill();
        });

        // Connection lines
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `hsla(260, 60%, 60%, ${(1 - dist / 120) * 0.08})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animateParticles);
    }

    animateParticles();
}

// --- イベントリスナー ---
function setupEventListeners() {
    // テキストウィンドウクリック
    const textWindow = document.getElementById('textWindow');
    if (textWindow) {
        textWindow.addEventListener('click', (e) => {
            if (e.target.closest('.ctrl-btn')) return;
            advanceText();
        });
    }

    // キーボード操作
    document.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            advanceText();
        }
        if (e.key === 'Escape') {
            if (document.querySelector('#settingsScreen.active')) {
                closeSettings();
            } else if (document.querySelector('#logScreen.active')) {
                closeLog();
            } else if (document.querySelector('#saveLoadScreen.active')) {
                closeSaveLoad();
            }
        }
    });
}

// --- 画面遷移 ---
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const screen = document.getElementById(screenId);
    if (screen) {
        screen.classList.add('active');
    }
}

function transition(callback, duration = 500) {
    const overlay = document.getElementById('transitionOverlay');
    overlay.classList.add('active');

    setTimeout(() => {
        callback();
        setTimeout(() => {
            overlay.classList.remove('active');
        }, duration);
    }, duration);
}

// --- ゲーム開始 ---
function startGame() {
    if (!gameState.ageVerified) {
        showScreen('ageVerifyScreen');
        return;
    }

    transition(() => {
        gameState.currentScene = null;
        gameState.affection = { ren: 0, takumi: 0 };
        gameState.log = [];
        showScreen('gameScreen');
        playScene('prologue_1');
    });
}

function verifyAge(isAdult) {
    if (isAdult) {
        gameState.ageVerified = true;
        localStorage.setItem('bl_vn_age_verified', 'true');
        transition(() => {
            showScreen('gameScreen');
            gameState.currentScene = null;
            gameState.affection = { ren: 0, takumi: 0 };
            gameState.log = [];
            playScene('prologue_1');
        });
    } else {
        alert('このゲームは18歳以上を対象としています。');
    }
}

// --- シーン再生 ---
function playScene(sceneId) {
    if (!sceneId || !STORY[sceneId]) {
        console.error('Scene not found:', sceneId);
        return;
    }

    gameState.currentScene = sceneId;
    const scene = STORY[sceneId];

    // チャプター表示
    if (scene.chapter) {
        showChapterTitle(scene.chapter);
    }

    // 背景設定
    setBackground(scene.bg);

    // CG表示
    if (scene.cg) {
        showCG(scene.cg);
    } else {
        hideCG();
    }

    // キャラクター表示
    updateCharacters(scene.characters || []);

    // 選択肢
    if (scene.type === 'choice') {
        showChoices(scene.choices);
        return;
    }

    // テキスト表示
    showDialogue(scene.speaker, scene.text);

    // エンディング処理
    if (scene.ending) {
        unlockEnding(scene.ending);
    }
}

// --- 背景設定 ---
function setBackground(bgType) {
    const bg = document.getElementById('gameBackground');
    bg.className = 'game-bg';
    if (bgType) {
        bg.classList.add(`bg-${bgType}`);
    }
}

// --- キャラクター表示 ---
function updateCharacters(chars) {
    const slots = {
        left: document.getElementById('charLeft'),
        center: document.getElementById('charCenter'),
        right: document.getElementById('charRight')
    };

    // 全スロットクリア
    Object.values(slots).forEach(slot => {
        slot.innerHTML = '';
        slot.classList.remove('speaking');
        slot.style.opacity = '0';
    });

    if (!chars || chars.length === 0) return;

    const scene = STORY[gameState.currentScene];

    chars.forEach(char => {
        const slot = slots[char.position];
        if (!slot) return;

        const svg = createCharacterSVG(char.id, char.expression);
        slot.innerHTML = svg;
        slot.style.opacity = '1';
        slot.style.transition = 'all 0.4s ease';

        // スピーキング判定
        if (scene.speaker === char.id) {
            slot.classList.add('speaking');
        }
    });
}

// --- CG表示 ---
function showCG(cgId) {
    const overlay = document.getElementById('cgOverlay');
    const image = document.getElementById('cgImage');

    overlay.classList.remove('hidden');
    image.innerHTML = createCGScene(cgId);

    // CG解放
    if (!gameState.unlockedCGs.includes(cgId)) {
        gameState.unlockedCGs.push(cgId);
        saveSaveData();
    }
}

function hideCG() {
    const overlay = document.getElementById('cgOverlay');
    overlay.classList.add('hidden');
}

// --- テキスト表示 ---
function showDialogue(speakerId, text) {
    const speakerEl = document.getElementById('speakerName');
    const textEl = document.getElementById('dialogueText');
    const indicator = document.getElementById('clickIndicator');

    // スピーカー名
    if (speakerId && CHARACTERS[speakerId]) {
        speakerEl.textContent = CHARACTERS[speakerId].nameShort;
        speakerEl.style.background = `linear-gradient(135deg, ${CHARACTERS[speakerId].color}, ${adjustColor(CHARACTERS[speakerId].color, -30)})`;
        speakerEl.classList.add('visible');
    } else {
        speakerEl.textContent = '';
        speakerEl.classList.remove('visible');
    }

    // タイプライターエフェクト
    gameState.currentText = text;
    gameState.displayedChars = 0;
    gameState.isTyping = true;
    indicator.style.opacity = '0';
    textEl.textContent = '';

    clearInterval(gameState.typeTimer);

    const speed = 110 - (document.getElementById('textSpeed').value * 10);

    gameState.typeTimer = setInterval(() => {
        if (gameState.displayedChars < gameState.currentText.length) {
            gameState.displayedChars++;
            textEl.textContent = gameState.currentText.substring(0, gameState.displayedChars);
        } else {
            clearInterval(gameState.typeTimer);
            gameState.isTyping = false;
            indicator.style.opacity = '1';

            // ログに追加
            gameState.log.push({
                speaker: speakerId ? CHARACTERS[speakerId].nameShort : '',
                text: text
            });

            // オート進行
            if (gameState.isAuto) {
                const autoDelay = (11 - document.getElementById('autoSpeed').value) * 500;
                gameState.autoTimer = setTimeout(() => advanceText(), autoDelay);
            }

            // スキップ進行
            if (gameState.isSkip) {
                gameState.skipTimer = setTimeout(() => advanceText(), 50);
            }
        }
    }, speed);
}

// --- テキスト進行 ---
function advanceText() {
    if (!gameState.currentScene) return;

    const scene = STORY[gameState.currentScene];

    if (gameState.isTyping) {
        // テキスト即時表示
        clearInterval(gameState.typeTimer);
        const textEl = document.getElementById('dialogueText');
        textEl.textContent = gameState.currentText;
        gameState.displayedChars = gameState.currentText.length;
        gameState.isTyping = false;
        document.getElementById('clickIndicator').style.opacity = '1';

        // ログに追加
        gameState.log.push({
            speaker: scene.speaker ? CHARACTERS[scene.speaker].nameShort : '',
            text: scene.text
        });

        return;
    }

    clearTimeout(gameState.autoTimer);
    clearTimeout(gameState.skipTimer);

    if (scene.next) {
        playScene(scene.next);
    } else {
        // エンディング - タイトルに戻る
        transition(() => {
            showScreen('titleScreen');
            hideCG();
        });
    }
}

// --- 選択肢表示 ---
function showChoices(choices) {
    const overlay = document.getElementById('choiceOverlay');
    const container = document.getElementById('choiceContainer');

    overlay.classList.remove('hidden');
    container.innerHTML = '';

    choices.forEach((choice, index) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = choice.text;
        btn.style.animationDelay = `${index * 0.15}s`;

        btn.addEventListener('click', () => {
            overlay.classList.add('hidden');

            // 好感度処理
            if (choice.affection) {
                Object.entries(choice.affection).forEach(([charId, value]) => {
                    if (gameState.affection[charId] !== undefined) {
                        gameState.affection[charId] += value;
                        if (value > 0) {
                            showAffection(charId, value);
                        }
                    }
                });
            }

            // ログに追加
            gameState.log.push({
                speaker: '【選択】',
                text: choice.text
            });

            playScene(choice.next);
        });

        container.appendChild(btn);
    });
}

// --- 好感度表示 ---
function showAffection(charId, value) {
    const display = document.getElementById('affectionDisplay');
    const icon = document.getElementById('affectionIcon');
    const text = document.getElementById('affectionText');

    const charName = CHARACTERS[charId] ? CHARACTERS[charId].nameShort : charId;

    icon.textContent = value >= 3 ? '💕' : '❤️';
    text.textContent = `${charName}の好感度 +${value}`;

    display.classList.remove('hidden');

    // リセット再表示のため
    const popup = display.querySelector('.affection-popup');
    popup.style.animation = 'none';
    popup.offsetHeight; // force reflow
    popup.style.animation = '';

    setTimeout(() => {
        display.classList.add('hidden');
    }, 3000);
}

// --- チャプタータイトル表示 ---
function showChapterTitle(title) {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        display: flex; align-items: center; justify-content: center;
        z-index: 45; background: rgba(0,0,0,0.8); backdrop-filter: blur(5px);
        animation: fadeIn 0.5s ease;
    `;

    const titleEl = document.createElement('div');
    titleEl.style.cssText = `
        font-family: 'Noto Serif JP', serif;
        font-size: 2rem; color: #f0c27f;
        letter-spacing: 0.3em; text-align: center;
        animation: titleFloat 2s ease-in-out;
        text-shadow: 0 0 30px rgba(240, 194, 127, 0.5);
    `;
    titleEl.textContent = title;

    overlay.appendChild(titleEl);
    document.body.appendChild(overlay);

    setTimeout(() => {
        overlay.style.opacity = '0';
        overlay.style.transition = 'opacity 0.5s ease';
        setTimeout(() => overlay.remove(), 500);
    }, 2500);
}

// --- オート/スキップ ---
function toggleAuto() {
    gameState.isAuto = !gameState.isAuto;
    gameState.isSkip = false;

    document.getElementById('btnAuto').classList.toggle('active', gameState.isAuto);
    document.getElementById('btnSkip').classList.remove('active');

    clearTimeout(gameState.skipTimer);

    if (gameState.isAuto && !gameState.isTyping) {
        const autoDelay = (11 - document.getElementById('autoSpeed').value) * 500;
        gameState.autoTimer = setTimeout(() => advanceText(), autoDelay);
    }
}

function toggleSkip() {
    gameState.isSkip = !gameState.isSkip;
    gameState.isAuto = false;

    document.getElementById('btnSkip').classList.toggle('active', gameState.isSkip);
    document.getElementById('btnAuto').classList.remove('active');

    clearTimeout(gameState.autoTimer);

    if (gameState.isSkip && !gameState.isTyping) {
        gameState.skipTimer = setTimeout(() => advanceText(), 50);
    }
}

// --- ログ ---
function openLog() {
    gameState.previousScreen = 'gameScreen';
    const logContent = document.getElementById('logContent');
    logContent.innerHTML = '';

    gameState.log.forEach(entry => {
        const div = document.createElement('div');
        div.className = 'log-entry';

        if (entry.speaker) {
            const speaker = document.createElement('div');
            speaker.className = 'log-speaker';
            speaker.textContent = entry.speaker;
            div.appendChild(speaker);
        }

        const text = document.createElement('div');
        text.className = 'log-text';
        text.textContent = entry.text;
        div.appendChild(text);

        logContent.appendChild(div);
    });

    logContent.scrollTop = logContent.scrollHeight;
    showScreen('logScreen');
}

function closeLog() {
    showScreen(gameState.previousScreen);
}

// --- 設定 ---
function openSettings() {
    gameState.previousScreen = document.querySelector('#gameScreen.active') ? 'gameScreen' : 'titleScreen';
    showScreen('settingsScreen');
}

function closeSettings() {
    saveSettings();
    showScreen(gameState.previousScreen);
}

function toggleFullscreen() {
    const btn = document.getElementById('fullscreenToggle');
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => { });
        btn.textContent = 'ON';
        btn.classList.add('active');
    } else {
        document.exitFullscreen();
        btn.textContent = 'OFF';
        btn.classList.remove('active');
    }
}

function saveSettings() {
    const settings = {
        textSpeed: document.getElementById('textSpeed').value,
        autoSpeed: document.getElementById('autoSpeed').value,
        bgmVolume: document.getElementById('bgmVolume').value,
        seVolume: document.getElementById('seVolume').value
    };
    localStorage.setItem('bl_vn_settings', JSON.stringify(settings));
}

function loadSettings() {
    const saved = localStorage.getItem('bl_vn_settings');
    if (saved) {
        const settings = JSON.parse(saved);
        document.getElementById('textSpeed').value = settings.textSpeed || 5;
        document.getElementById('autoSpeed').value = settings.autoSpeed || 5;
        document.getElementById('bgmVolume').value = settings.bgmVolume || 70;
        document.getElementById('seVolume').value = settings.seVolume || 80;
    }

    if (localStorage.getItem('bl_vn_age_verified') === 'true') {
        gameState.ageVerified = true;
    }
}

// --- セーブ/ロード ---
function openSaveScreen() {
    gameState.isSaveMode = true;
    gameState.previousScreen = 'gameScreen';
    document.getElementById('saveLoadTitle').textContent = 'セーブ';
    renderSaveSlots();
    showScreen('saveLoadScreen');
}

function openLoadScreen() {
    gameState.isSaveMode = false;
    gameState.previousScreen = document.querySelector('#gameScreen.active') ? 'gameScreen' : 'titleScreen';
    document.getElementById('saveLoadTitle').textContent = 'ロード';
    renderSaveSlots();
    showScreen('saveLoadScreen');
}

function closeSaveLoad() {
    showScreen(gameState.previousScreen);
}

function renderSaveSlots() {
    const container = document.getElementById('saveSlots');
    container.innerHTML = '';

    for (let i = 1; i <= 10; i++) {
        const slot = document.createElement('div');
        slot.className = 'save-slot';

        const saveData = gameState.saves[`slot_${i}`];

        slot.innerHTML = `
            <div class="slot-number">${String(i).padStart(2, '0')}</div>
            <div class="slot-info">
                ${saveData
                ? `<div class="slot-scene">${saveData.sceneName || 'シーン不明'}</div>
                       <div class="slot-date">${saveData.date || ''}</div>`
                : `<div class="slot-empty">— 空きスロット —</div>`
            }
            </div>
        `;

        slot.addEventListener('click', () => {
            if (gameState.isSaveMode) {
                saveToSlot(i);
            } else {
                loadFromSlot(i);
            }
        });

        container.appendChild(slot);
    }
}

function saveToSlot(slotNum) {
    if (!gameState.currentScene) return;

    const scene = STORY[gameState.currentScene];
    const now = new Date();

    gameState.saves[`slot_${slotNum}`] = {
        sceneId: gameState.currentScene,
        sceneName: scene.chapter || scene.text.substring(0, 30) + '...',
        affection: { ...gameState.affection },
        log: [...gameState.log],
        date: `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    };

    saveSaveData();
    renderSaveSlots();

    // 保存通知
    showNotification('セーブしました');
}

function loadFromSlot(slotNum) {
    const saveData = gameState.saves[`slot_${slotNum}`];
    if (!saveData) {
        showNotification('データがありません');
        return;
    }

    transition(() => {
        gameState.affection = { ...saveData.affection };
        gameState.log = [...(saveData.log || [])];
        showScreen('gameScreen');
        playScene(saveData.sceneId);
    });
}

function saveSaveData() {
    const data = {
        saves: gameState.saves,
        unlockedCGs: gameState.unlockedCGs,
        unlockedEndings: gameState.unlockedEndings
    };
    localStorage.setItem('bl_vn_savedata', JSON.stringify(data));
}

function loadSaveData() {
    const saved = localStorage.getItem('bl_vn_savedata');
    if (saved) {
        const data = JSON.parse(saved);
        gameState.saves = data.saves || {};
        gameState.unlockedCGs = data.unlockedCGs || [];
        gameState.unlockedEndings = data.unlockedEndings || [];
    }
}

function continueGame() {
    openLoadScreen();
}

// --- エンディング管理 ---
function unlockEnding(endingId) {
    if (!gameState.unlockedEndings.includes(endingId)) {
        gameState.unlockedEndings.push(endingId);
        saveSaveData();
    }
}

// --- ギャラリー ---
function openGallery() {
    gameState.previousScreen = 'titleScreen';
    showScreen('galleryScreen');
    switchGalleryTab('cg');
}

function closeGallery() {
    showScreen('titleScreen');
}

function switchGalleryTab(tab) {
    const content = document.getElementById('galleryContent');
    const tabs = document.querySelectorAll('.tab-btn');

    tabs.forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');

    if (tab === 'cg') {
        const allCGs = ['rooftop_kiss', 'night_embrace', 'sakura_confession'];
        content.innerHTML = allCGs.map(cgId => {
            const isUnlocked = gameState.unlockedCGs.includes(cgId);
            const cgNames = {
                'rooftop_kiss': '屋上のキス',
                'night_embrace': '月夜の抱擁',
                'sakura_confession': '桜の告白'
            };
            return `
                <div class="gallery-item ${isUnlocked ? '' : 'locked'}" 
                     onclick="${isUnlocked ? `showGalleryCG('${cgId}')` : ''}"
                     style="background: linear-gradient(135deg, rgba(108,92,231,0.3), rgba(253,121,168,0.2)); display:flex; align-items:center; justify-content:center;">
                    <span style="color: ${isUnlocked ? 'var(--text-primary)' : 'var(--text-dim)'}; font-size: 0.8rem;">
                        ${isUnlocked ? cgNames[cgId] || cgId : '???'}
                    </span>
                </div>
            `;
        }).join('');
    } else {
        const allEndings = [
            { id: 'ren_ending', name: 'エンディングA: 蒼穹に咲く恋', color: '#fd79a8' },
            { id: 'takumi_ending', name: 'エンディングB: 月下の約束', color: '#00b894' },
            { id: 'alone_ending', name: 'エンディングC: 独りの空', color: '#6c5ce7' }
        ];
        content.innerHTML = allEndings.map(ending => {
            const isUnlocked = gameState.unlockedEndings.includes(ending.id);
            return `
                <div class="gallery-item ${isUnlocked ? '' : 'locked'}" 
                     style="background: linear-gradient(135deg, ${isUnlocked ? ending.color + '33' : 'rgba(50,50,80,0.3)'}, rgba(20,20,40,0.5)); display:flex; align-items:center; justify-content:center;">
                    <span style="color: ${isUnlocked ? 'var(--text-primary)' : 'var(--text-dim)'}; font-size: 0.8rem;">
                        ${isUnlocked ? ending.name : '???'}
                    </span>
                </div>
            `;
        }).join('');
    }
}

function showGalleryCG(cgId) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        z-index: 60; background: rgba(0,0,0,0.95);
        display: flex; align-items: center; justify-content: center;
        cursor: pointer; animation: fadeIn 0.3s ease;
    `;

    const content = document.createElement('div');
    content.style.cssText = 'width: 80%; max-width: 800px; aspect-ratio: 16/9;';
    content.innerHTML = createCGScene(cgId);

    modal.appendChild(content);
    document.body.appendChild(modal);

    modal.addEventListener('click', () => {
        modal.style.opacity = '0';
        modal.style.transition = 'opacity 0.3s ease';
        setTimeout(() => modal.remove(), 300);
    });
}

// --- 通知 ---
function showNotification(message) {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
        padding: 12px 30px; background: rgba(108, 92, 231, 0.9);
        border: 1px solid rgba(253, 121, 168, 0.5);
        border-radius: 50px; color: white; font-size: 0.9rem;
        z-index: 100; backdrop-filter: blur(10px);
        animation: fadeIn 0.3s ease;
        font-family: 'Noto Sans JP', sans-serif;
        letter-spacing: 0.1em;
    `;
    notif.textContent = message;
    document.body.appendChild(notif);

    setTimeout(() => {
        notif.style.opacity = '0';
        notif.style.transition = 'opacity 0.3s ease';
        setTimeout(() => notif.remove(), 300);
    }, 1500);
}

// --- ユーティリティ ---
function adjustColor(hex, amount) {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = Math.max(0, Math.min(255, (num >> 16) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amount));
    const b = Math.max(0, Math.min(255, (num & 0x0000FF) + amount));
    return `#${(1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1)}`;
}
