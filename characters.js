// ===== キャラクター定義 =====
const CHARACTERS = {
    kaito: {
        name: '蒼井 海斗',
        nameShort: '海斗',
        color: '#6c5ce7',
        description: '生徒会長。クールで完璧主義だが、本当は寂しがり屋。',
        age: 18,
        height: '178cm',
        birthday: '11月15日',
        hobby: 'ピアノ、読書',
        expressions: ['normal', 'smile', 'blush', 'serious', 'tender']
    },
    ren: {
        name: '緋色 蓮',
        nameShort: '蓮',
        color: '#fd79a8',
        description: '転校生。明るく天真爛漫だが、過去に秘密を持つ。',
        age: 17,
        height: '172cm',
        birthday: '4月7日',
        hobby: '写真、散歩',
        expressions: ['normal', 'smile', 'blush', 'sad', 'surprised']
    },
    takumi: {
        name: '神崎 拓海',
        nameShort: '拓海',
        color: '#00b894',
        description: '海斗の幼馴染。穏やかでお人好し。密かに海斗に想いを寄せている。',
        age: 18,
        height: '175cm',
        birthday: '8月23日',
        hobby: '料理、バスケ',
        expressions: ['normal', 'smile', 'blush', 'jealous', 'hurt']
    }
};

// ===== SVGキャラクター生成 =====
function createCharacterSVG(charId, expression = 'normal') {
    const char = CHARACTERS[charId];
    if (!char) return '';

    switch(charId) {
        case 'kaito': return createKaitoSVG(expression);
        case 'ren': return createRenSVG(expression);
        case 'takumi': return createTakumiSVG(expression);
        default: return '';
    }
}

function createKaitoSVG(expression) {
    const eyeExpression = getEyeExpression('kaito', expression);
    const mouthExpression = getMouthExpression('kaito', expression);
    const blush = expression === 'blush' || expression === 'tender' ? 
        `<circle cx="135" cy="208" r="12" fill="rgba(253, 121, 168, 0.3)" />
         <circle cx="175" cy="208" r="12" fill="rgba(253, 121, 168, 0.3)" />` : '';

    return `<svg viewBox="0 0 300 500" class="char-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="kaitoHair" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#1a1a3e"/>
                <stop offset="50%" stop-color="#2d2b69"/>
                <stop offset="100%" stop-color="#1a1a3e"/>
            </linearGradient>
            <linearGradient id="kaitoShirt" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f8f8ff"/>
                <stop offset="100%" stop-color="#e8e8f0"/>
            </linearGradient>
            <linearGradient id="kaitoJacket" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#1a1a2e"/>
                <stop offset="100%" stop-color="#2d2d4e"/>
            </linearGradient>
            <filter id="kaitoGlow">
                <feGaussianBlur stdDeviation="2" result="glow"/>
                <feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
        </defs>

        <!-- 体 - ブレザー -->
        <path d="M 100 280 Q 80 300 70 380 L 70 500 L 230 500 L 230 380 Q 220 300 200 280 L 170 270 L 130 270 Z" 
              fill="url(#kaitoJacket)" stroke="#151530" stroke-width="1"/>
        
        <!-- シャツ -->
        <path d="M 130 270 L 150 330 L 170 270" fill="url(#kaitoShirt)" stroke="#ddd" stroke-width="0.5"/>
        
        <!-- ネクタイ -->
        <path d="M 145 275 L 150 340 L 155 275 Z" fill="#6c5ce7" stroke="#4a3db5" stroke-width="0.5"/>
        <rect x="143" y="272" width="14" height="8" rx="2" fill="#6c5ce7" stroke="#4a3db5" stroke-width="0.5"/>
        
        <!-- 首 -->
        <rect x="140" y="250" width="20" height="25" rx="5" fill="#fde8d0" stroke="#f0d0b0" stroke-width="0.5"/>
        
        <!-- 顔 -->
        <ellipse cx="150" cy="200" rx="50" ry="60" fill="#fde8d0" stroke="#f0d0b0" stroke-width="0.5"/>
        
        <!-- 髪の毛 - メイン -->
        <path d="M 95 190 Q 95 120 150 110 Q 205 120 205 190 L 200 170 Q 195 140 150 135 Q 105 140 100 170 Z" 
              fill="url(#kaitoHair)"/>
        
        <!-- 髪の毛 - 前髪 -->
        <path d="M 105 170 Q 115 155 125 175 Q 130 160 140 175 Q 145 158 155 178 Q 160 155 170 172 Q 178 152 190 170 L 195 165 Q 195 140 150 130 Q 105 140 105 165 Z"
              fill="url(#kaitoHair)"/>
        
        <!-- 髪の毛 - サイド -->
        <path d="M 100 175 Q 92 200 95 230 Q 96 220 100 200 Z" fill="url(#kaitoHair)"/>
        <path d="M 200 175 Q 208 200 205 230 Q 204 220 200 200 Z" fill="url(#kaitoHair)"/>
        
        <!-- 眉毛 -->
        <path d="M 120 183 Q 132 ${expression === 'serious' ? '178' : '180'} 142 183" 
              stroke="#2d2b69" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M 158 183 Q 168 ${expression === 'serious' ? '178' : '180'} 180 183" 
              stroke="#2d2b69" stroke-width="2" fill="none" stroke-linecap="round"/>
        
        <!-- 目 -->
        ${eyeExpression}
        
        <!-- 頬の赤み -->
        ${blush}
        
        <!-- 鼻 -->
        <path d="M 150 205 L 148 215" stroke="#e8c8a8" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        
        <!-- 口 -->
        ${mouthExpression}
        
        <!-- 耳 -->
        <ellipse cx="100" cy="200" rx="8" ry="12" fill="#fde8d0" stroke="#f0d0b0" stroke-width="0.5"/>
        <ellipse cx="200" cy="200" rx="8" ry="12" fill="#fde8d0" stroke="#f0d0b0" stroke-width="0.5"/>
        
        <!-- ボタン -->
        <circle cx="150" cy="350" r="3" fill="#6c5ce7" opacity="0.7"/>
        <circle cx="150" cy="380" r="3" fill="#6c5ce7" opacity="0.7"/>
        <circle cx="150" cy="410" r="3" fill="#6c5ce7" opacity="0.7"/>
    </svg>`;
}

function createRenSVG(expression) {
    const eyeExpression = getEyeExpression('ren', expression);
    const mouthExpression = getMouthExpression('ren', expression);
    const blush = expression === 'blush' || expression === 'surprised' ? 
        `<circle cx="130" cy="208" r="12" fill="rgba(253, 121, 168, 0.35)" />
         <circle cx="170" cy="208" r="12" fill="rgba(253, 121, 168, 0.35)" />` : '';

    return `<svg viewBox="0 0 300 500" class="char-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="renHair" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#d4a574"/>
                <stop offset="50%" stop-color="#c08050"/>
                <stop offset="100%" stop-color="#b87040"/>
            </linearGradient>
            <linearGradient id="renShirt" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fff"/>
                <stop offset="100%" stop-color="#f0f0f0"/>
            </linearGradient>
            <linearGradient id="renCardigan" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#e8d5b7"/>
                <stop offset="100%" stop-color="#d4b896"/>
            </linearGradient>
        </defs>

        <!-- 体 - カーディガン -->
        <path d="M 100 280 Q 80 300 72 380 L 72 500 L 228 500 L 228 380 Q 220 300 200 280 L 170 270 L 130 270 Z" 
              fill="url(#renCardigan)" stroke="#c8a878" stroke-width="1"/>
        
        <!-- シャツ -->
        <path d="M 125 270 L 150 340 L 175 270" fill="url(#renShirt)" stroke="#ddd" stroke-width="0.5"/>
        
        <!-- リボンタイ -->
        <path d="M 140 278 L 150 290 L 160 278" fill="#fd79a8" stroke="#e84393" stroke-width="0.5"/>
        <path d="M 140 278 L 150 265 L 160 278" fill="#fd79a8" stroke="#e84393" stroke-width="0.5"/>
        <circle cx="150" cy="278" r="4" fill="#e84393"/>
        
        <!-- 首 -->
        <rect x="140" y="250" width="20" height="25" rx="5" fill="#fde8d0" stroke="#f0d0b0" stroke-width="0.5"/>
        
        <!-- 顔 -->
        <ellipse cx="150" cy="200" rx="48" ry="58" fill="#fde8d0" stroke="#f0d0b0" stroke-width="0.5"/>
        
        <!-- 髪の毛 - メイン（ふわふわ） -->
        <path d="M 92 195 Q 88 115 150 105 Q 212 115 208 195 L 205 175 Q 200 130 150 125 Q 100 130 95 175 Z" 
              fill="url(#renHair)"/>
        
        <!-- 髪の毛 - 前髪（やわらかく） -->
        <path d="M 100 170 Q 108 148 118 172 Q 123 150 133 175 Q 138 152 148 170 Q 155 145 165 170 Q 170 152 180 172 Q 188 150 198 168 L 200 162 Q 200 130 150 120 Q 100 130 100 162 Z"
              fill="url(#renHair)"/>
        
        <!-- 髪の毛 - サイド（長め） -->
        <path d="M 95 180 Q 85 220 88 270 Q 90 250 95 220 Z" fill="url(#renHair)"/>
        <path d="M 205 180 Q 215 220 212 270 Q 210 250 205 220 Z" fill="url(#renHair)"/>
        
        <!-- アホ毛 -->
        <path d="M 150 110 Q 145 85 155 80 Q 160 90 155 105" fill="url(#renHair)" stroke="none"/>
        
        <!-- 眉毛 -->
        <path d="M 118 183 Q 128 ${expression === 'sad' ? '185' : '179'} 140 ${expression === 'sad' ? '186' : '182'}" 
              stroke="#c08050" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M 160 ${expression === 'sad' ? '186' : '182'} Q 172 ${expression === 'sad' ? '185' : '179'} 182 183" 
              stroke="#c08050" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        
        <!-- 目 -->
        ${eyeExpression}
        
        <!-- 頬の赤み -->
        ${blush}
        
        <!-- 鼻 -->
        <path d="M 150 206 L 149 215" stroke="#e8c8a8" stroke-width="1.2" fill="none" stroke-linecap="round"/>
        
        <!-- 口 -->
        ${mouthExpression}
        
        <!-- 耳 -->
        <ellipse cx="102" cy="198" rx="7" ry="11" fill="#fde8d0" stroke="#f0d0b0" stroke-width="0.5"/>
        <ellipse cx="198" cy="198" rx="7" ry="11" fill="#fde8d0" stroke="#f0d0b0" stroke-width="0.5"/>
    </svg>`;
}

function createTakumiSVG(expression) {
    const eyeExpression = getEyeExpression('takumi', expression);
    const mouthExpression = getMouthExpression('takumi', expression);
    const blush = expression === 'blush' ? 
        `<circle cx="133" cy="208" r="12" fill="rgba(253, 121, 168, 0.3)" />
         <circle cx="173" cy="208" r="12" fill="rgba(253, 121, 168, 0.3)" />` : '';

    return `<svg viewBox="0 0 300 500" class="char-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="takumiHair" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#2d5a27"/>
                <stop offset="50%" stop-color="#1a4020"/>
                <stop offset="100%" stop-color="#173318"/>
            </linearGradient>
            <linearGradient id="takumiJacket" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#2d4a2d"/>
                <stop offset="100%" stop-color="#1a3a1a"/>
            </linearGradient>
        </defs>

        <!-- 体 - パーカー -->
        <path d="M 95 280 Q 75 300 68 380 L 68 500 L 232 500 L 232 380 Q 225 300 205 280 L 175 270 L 125 270 Z" 
              fill="url(#takumiJacket)" stroke="#153515" stroke-width="1"/>
        
        <!-- パーカー - フード -->
        <path d="M 115 270 Q 110 255 120 248 L 130 270" fill="url(#takumiJacket)" stroke="#153515" stroke-width="0.5"/>
        <path d="M 185 270 Q 190 255 180 248 L 170 270" fill="url(#takumiJacket)" stroke="#153515" stroke-width="0.5"/>
        
        <!-- インナーシャツ -->
        <path d="M 130 270 L 150 310 L 170 270" fill="#e8e8e8" stroke="#ddd" stroke-width="0.5"/>
        
        <!-- ジッパー -->
        <line x1="150" y1="280" x2="150" y2="450" stroke="#888" stroke-width="1.5"/>
        
        <!-- 首 -->
        <rect x="140" y="250" width="20" height="25" rx="5" fill="#f5dcc0" stroke="#e8c8a8" stroke-width="0.5"/>
        
        <!-- 顔 -->
        <ellipse cx="150" cy="200" rx="50" ry="58" fill="#f5dcc0" stroke="#e8c8a8" stroke-width="0.5"/>
        
        <!-- 髪の毛 - 短め -->
        <path d="M 97 190 Q 95 125 150 115 Q 205 125 203 190 L 200 170 Q 198 140 150 132 Q 102 140 100 170 Z" 
              fill="url(#takumiHair)"/>
        
        <!-- 髪の毛 - 前髪（ざっくり） -->
        <path d="M 105 170 Q 112 152 125 168 Q 135 148 148 168 Q 155 148 168 165 Q 175 148 190 165 Q 195 155 200 165 Q 200 140 150 128 Q 100 140 100 165 Z"
              fill="url(#takumiHair)"/>
        
        <!-- 眉毛 -->
        <path d="M 120 183 Q 130 180 142 183" 
              stroke="#1a4020" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M 158 183 Q 170 180 180 183" 
              stroke="#1a4020" stroke-width="2" fill="none" stroke-linecap="round"/>
        
        <!-- 目 -->
        ${eyeExpression}
        
        <!-- 頬の赤み -->
        ${blush}
        
        <!-- 鼻 -->
        <path d="M 150 205 L 148 215" stroke="#dab89a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        
        <!-- 口 -->
        ${mouthExpression}
        
        <!-- 耳 -->
        <ellipse cx="100" cy="198" rx="8" ry="12" fill="#f5dcc0" stroke="#e8c8a8" stroke-width="0.5"/>
        <ellipse cx="200" cy="198" rx="8" ry="12" fill="#f5dcc0" stroke="#e8c8a8" stroke-width="0.5"/>
    </svg>`;
}

// ===== 目の表情 =====
function getEyeExpression(charId, expression) {
    const colors = {
        kaito: { iris: '#4a6cf7', pupil: '#1a2a6c', highlight: '#fff' },
        ren: { iris: '#e8a060', pupil: '#8b4513', highlight: '#fff' },
        takumi: { iris: '#4CAF50', pupil: '#1b5e20', highlight: '#fff' }
    };
    const c = colors[charId];
    
    switch(expression) {
        case 'smile':
            return `
                <path d="M 122 195 Q 131 188 140 195" stroke="${c.iris}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
                <path d="M 160 195 Q 169 188 178 195" stroke="${c.iris}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
        case 'blush':
            return `
                <ellipse cx="131" cy="195" rx="10" ry="8" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="131" cy="196" rx="7" ry="6" fill="${c.iris}"/>
                <ellipse cx="131" cy="195" rx="4" ry="4" fill="${c.pupil}"/>
                <circle cx="134" cy="192" r="2.5" fill="${c.highlight}" opacity="0.9"/>
                <ellipse cx="169" cy="195" rx="10" ry="8" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="169" cy="196" rx="7" ry="6" fill="${c.iris}"/>
                <ellipse cx="169" cy="195" rx="4" ry="4" fill="${c.pupil}"/>
                <circle cx="172" cy="192" r="2.5" fill="${c.highlight}" opacity="0.9"/>`;
        case 'serious':
            return `
                <ellipse cx="131" cy="195" rx="9" ry="6" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="131" cy="195" rx="6" ry="5" fill="${c.iris}"/>
                <ellipse cx="131" cy="195" rx="3.5" ry="3.5" fill="${c.pupil}"/>
                <circle cx="133" cy="193" r="2" fill="${c.highlight}" opacity="0.8"/>
                <ellipse cx="169" cy="195" rx="9" ry="6" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="169" cy="195" rx="6" ry="5" fill="${c.iris}"/>
                <ellipse cx="169" cy="195" rx="3.5" ry="3.5" fill="${c.pupil}"/>
                <circle cx="171" cy="193" r="2" fill="${c.highlight}" opacity="0.8"/>`;
        case 'sad':
            return `
                <ellipse cx="131" cy="197" rx="10" ry="7" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="131" cy="198" rx="7" ry="6" fill="${c.iris}"/>
                <ellipse cx="131" cy="198" rx="4" ry="4" fill="${c.pupil}"/>
                <circle cx="134" cy="195" r="2" fill="${c.highlight}" opacity="0.7"/>
                <ellipse cx="169" cy="197" rx="10" ry="7" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="169" cy="198" rx="7" ry="6" fill="${c.iris}"/>
                <ellipse cx="169" cy="198" rx="4" ry="4" fill="${c.pupil}"/>
                <circle cx="172" cy="195" r="2" fill="${c.highlight}" opacity="0.7"/>`;
        case 'surprised':
            return `
                <ellipse cx="131" cy="195" rx="12" ry="11" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="131" cy="196" rx="8" ry="8" fill="${c.iris}"/>
                <ellipse cx="131" cy="195" rx="5" ry="5" fill="${c.pupil}"/>
                <circle cx="135" cy="191" r="3" fill="${c.highlight}" opacity="0.9"/>
                <ellipse cx="169" cy="195" rx="12" ry="11" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="169" cy="196" rx="8" ry="8" fill="${c.iris}"/>
                <ellipse cx="169" cy="195" rx="5" ry="5" fill="${c.pupil}"/>
                <circle cx="173" cy="191" r="3" fill="${c.highlight}" opacity="0.9"/>`;
        case 'tender':
            return `
                <ellipse cx="131" cy="195" rx="10" ry="8" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="131" cy="196" rx="7" ry="6" fill="${c.iris}" opacity="0.9"/>
                <ellipse cx="131" cy="196" rx="4" ry="4" fill="${c.pupil}" opacity="0.8"/>
                <circle cx="134" cy="193" r="2.5" fill="${c.highlight}" opacity="0.9"/>
                <path d="M 121 195 Q 131 190 141 195" stroke="${c.iris}" stroke-width="0.5" fill="none" opacity="0.3"/>
                <ellipse cx="169" cy="195" rx="10" ry="8" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="169" cy="196" rx="7" ry="6" fill="${c.iris}" opacity="0.9"/>
                <ellipse cx="169" cy="196" rx="4" ry="4" fill="${c.pupil}" opacity="0.8"/>
                <circle cx="172" cy="193" r="2.5" fill="${c.highlight}" opacity="0.9"/>`;
        case 'jealous':
            return `
                <ellipse cx="131" cy="195" rx="9" ry="7" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="133" cy="196" rx="6" ry="5" fill="${c.iris}"/>
                <ellipse cx="133" cy="196" rx="3.5" ry="3.5" fill="${c.pupil}"/>
                <circle cx="135" cy="194" r="1.5" fill="${c.highlight}" opacity="0.7"/>
                <ellipse cx="169" cy="195" rx="9" ry="7" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="171" cy="196" rx="6" ry="5" fill="${c.iris}"/>
                <ellipse cx="171" cy="196" rx="3.5" ry="3.5" fill="${c.pupil}"/>
                <circle cx="173" cy="194" r="1.5" fill="${c.highlight}" opacity="0.7"/>`;
        case 'hurt':
            return `
                <ellipse cx="131" cy="197" rx="10" ry="7" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="131" cy="198" rx="6" ry="5" fill="${c.iris}" opacity="0.8"/>
                <ellipse cx="131" cy="199" rx="4" ry="3.5" fill="${c.pupil}"/>
                <circle cx="134" cy="196" r="1.5" fill="${c.highlight}" opacity="0.6"/>
                <ellipse cx="169" cy="197" rx="10" ry="7" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="169" cy="198" rx="6" ry="5" fill="${c.iris}" opacity="0.8"/>
                <ellipse cx="169" cy="199" rx="4" ry="3.5" fill="${c.pupil}"/>
                <circle cx="172" cy="196" r="1.5" fill="${c.highlight}" opacity="0.6"/>`;
        default: // normal
            return `
                <ellipse cx="131" cy="195" rx="10" ry="8" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="131" cy="196" rx="7" ry="6" fill="${c.iris}"/>
                <ellipse cx="131" cy="195" rx="4" ry="4" fill="${c.pupil}"/>
                <circle cx="134" cy="192" r="2.5" fill="${c.highlight}" opacity="0.9"/>
                <ellipse cx="169" cy="195" rx="10" ry="8" fill="white" stroke="#aaa" stroke-width="0.5"/>
                <ellipse cx="169" cy="196" rx="7" ry="6" fill="${c.iris}"/>
                <ellipse cx="169" cy="195" rx="4" ry="4" fill="${c.pupil}"/>
                <circle cx="172" cy="192" r="2.5" fill="${c.highlight}" opacity="0.9"/>`;
    }
}

// ===== 口の表情 =====
function getMouthExpression(charId, expression) {
    switch(expression) {
        case 'smile':
            return `<path d="M 140 225 Q 150 233 160 225" stroke="#c08060" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
        case 'blush':
            return `<path d="M 143 225 Q 150 230 157 225" stroke="#c08060" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
        case 'serious':
            return `<line x1="142" y1="226" x2="158" y2="226" stroke="#c08060" stroke-width="1.5" stroke-linecap="round"/>`;
        case 'sad':
            return `<path d="M 140 228 Q 150 222 160 228" stroke="#c08060" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
        case 'surprised':
            return `<ellipse cx="150" cy="228" rx="6" ry="8" fill="#d4a080" stroke="#c08060" stroke-width="1"/>`;
        case 'tender':
            return `<path d="M 142 225 Q 150 231 158 225" stroke="#c08060" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
        case 'jealous':
            return `<path d="M 142 226 Q 147 224 152 226 Q 157 224 162 226" stroke="#c08060" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
        case 'hurt':
            return `<path d="M 141 229 Q 150 223 159 229" stroke="#c08060" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
        default: // normal
            return `<path d="M 143 226 Q 150 228 157 226" stroke="#c08060" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
    }
}

// ===== CG Scene 生成 =====
function createCGScene(sceneId) {
    switch(sceneId) {
        case 'rooftop_kiss':
            return `<div class="cg-scene cg-rooftop-kiss">
                <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center;">
                    <svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:500px;">
                        <!-- Two silhouettes close together against sunset -->
                        <defs>
                            <linearGradient id="cgSunset" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stop-color="#ff6b6b"/>
                                <stop offset="50%" stop-color="#ffa07a"/>
                                <stop offset="100%" stop-color="#FFD700"/>
                            </linearGradient>
                        </defs>
                        <!-- Sun -->
                        <circle cx="300" cy="200" r="80" fill="#FFD700" opacity="0.8" filter="url(#kaitoGlow)"/>
                        <!-- Silhouette left -->
                        <path d="M 240 400 L 240 250 Q 240 220 250 200 Q 255 185 260 180 Q 265 175 270 180 Q 275 185 275 200 Q 280 210 282 250 L 282 400 Z" 
                              fill="rgba(30,20,60,0.85)"/>
                        <circle cx="260" cy="170" r="20" fill="rgba(30,20,60,0.85)"/>
                        <!-- Silhouette right -->
                        <path d="M 295 400 L 295 255 Q 295 225 305 205 Q 308 190 315 185 Q 320 180 325 185 Q 330 190 330 205 Q 335 225 335 255 L 335 400 Z" 
                              fill="rgba(30,20,60,0.85)"/>
                        <circle cx="315" cy="175" r="18" fill="rgba(30,20,60,0.85)"/>
                        <!-- Hearts -->
                        <text x="290" y="140" font-size="20" fill="rgba(253,121,168,0.6)">♥</text>
                        <text x="270" y="120" font-size="14" fill="rgba(253,121,168,0.4)">♥</text>
                        <text x="310" y="130" font-size="16" fill="rgba(253,121,168,0.5)">♥</text>
                    </svg>
                </div>
            </div>`;
            
        case 'night_embrace':
            return `<div class="cg-scene cg-night-embrace">
                <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center;">
                    <svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:500px;">
                        <!-- Moon -->
                        <circle cx="480" cy="80" r="40" fill="rgba(200,200,255,0.2)"/>
                        <circle cx="490" cy="75" r="35" fill="#0a0a2e"/>
                        <!-- Stars -->
                        <circle cx="100" cy="50" r="1.5" fill="white" opacity="0.8"/>
                        <circle cx="200" cy="80" r="1" fill="white" opacity="0.6"/>
                        <circle cx="350" cy="30" r="1.5" fill="white" opacity="0.7"/>
                        <circle cx="420" cy="120" r="1" fill="white" opacity="0.5"/>
                        <circle cx="150" cy="120" r="1" fill="white" opacity="0.8"/>
                        <!-- Embracing silhouettes -->
                        <path d="M 250 400 L 250 240 Q 250 200 265 185 Q 275 175 285 185 Q 295 195 295 220 Q 300 200 310 190 Q 320 180 330 190 Q 340 200 340 240 L 340 400 Z" 
                              fill="rgba(60,40,100,0.8)"/>
                        <circle cx="275" cy="170" r="22" fill="rgba(60,40,100,0.8)"/>
                        <circle cx="320" cy="175" r="20" fill="rgba(60,40,100,0.8)"/>
                        <!-- Glow -->
                        <ellipse cx="298" cy="250" rx="80" ry="120" fill="rgba(108,92,231,0.08)"/>
                    </svg>
                </div>
            </div>`;
            
        case 'sakura_confession':
            return `<div class="cg-scene cg-sakura-confession">
                <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center;">
                    <svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:500px;">
                        <!-- Sakura trees -->
                        <rect x="50" y="200" width="20" height="200" fill="#8B4513" rx="5"/>
                        <circle cx="60" cy="160" r="60" fill="rgba(244,143,177,0.5)"/>
                        <circle cx="40" cy="140" r="40" fill="rgba(248,187,208,0.4)"/>
                        <circle cx="80" cy="150" r="45" fill="rgba(252,228,236,0.4)"/>
                        
                        <rect x="500" y="180" width="22" height="220" fill="#8B4513" rx="5"/>
                        <circle cx="510" cy="140" r="65" fill="rgba(244,143,177,0.4)"/>
                        <circle cx="530" cy="120" r="45" fill="rgba(248,187,208,0.3)"/>
                        
                        <!-- Two figures facing each other -->
                        <path d="M 230 400 L 230 270 Q 230 240 245 225 L 255 225 Q 265 240 265 270 L 265 400 Z" 
                              fill="rgba(30,20,60,0.7)"/>
                        <circle cx="248" cy="210" r="18" fill="rgba(30,20,60,0.7)"/>
                        
                        <path d="M 320 400 L 320 275 Q 320 245 335 230 L 345 230 Q 355 245 355 275 L 355 400 Z" 
                              fill="rgba(80,50,30,0.7)"/>
                        <circle cx="338" cy="215" r="17" fill="rgba(80,50,30,0.7)"/>
                        
                        <!-- Hands reaching -->
                        <line x1="265" y1="280" x2="290" y2="290" stroke="rgba(30,20,60,0.6)" stroke-width="3" stroke-linecap="round"/>
                        <line x1="320" y1="285" x2="295" y2="290" stroke="rgba(80,50,30,0.6)" stroke-width="3" stroke-linecap="round"/>
                        
                        <!-- Petals -->
                        <text x="150" y="100" font-size="16" fill="rgba(244,143,177,0.7)" transform="rotate(20,150,100)">🌸</text>
                        <text x="300" y="80" font-size="12" fill="rgba(244,143,177,0.6)" transform="rotate(-15,300,80)">🌸</text>
                        <text x="400" y="150" font-size="14" fill="rgba(244,143,177,0.5)" transform="rotate(30,400,150)">🌸</text>
                        <text x="250" y="160" font-size="10" fill="rgba(244,143,177,0.4)" transform="rotate(-10,250,160)">🌸</text>
                    </svg>
                </div>
            </div>`;
            
        default:
            return '<div class="cg-scene" style="background:#1a1a2e;display:flex;align-items:center;justify-content:center;color:#666;">CG準備中...</div>';
    }
}
