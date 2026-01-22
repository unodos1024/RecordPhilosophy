const state = {
    currentScreen: 'home',
    records: JSON.parse(localStorage.getItem('zen_records')) || [],
    isRecording: false,
    currentFilter: 'all',
    searchQuery: '',
    isSearchOpen: false,
    customEmotions: JSON.parse(localStorage.getItem('zen_emotions')) || ['행복', '고요', '성장', '몰입', '영감'],
    drafts: {
        daily_tags: []
    }
};

const icons = {
    mic: `<svg viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>`,
    stop: `<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>`,
    share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><polyline points="16 6 12 2 8 6"></polyline><line x1="12" y1="2" x2="12" y2="15"></line></svg>`,
    delete: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`,
    trajectory: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
    insight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`,
    set: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,
    back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`
};

const dailyPrompts = [
    { text: "영혼은 그 생각의 색으로 물든다.", author: "마르쿠스 아우렐리우스" },
    { text: "살아야 할 '이유'가 있는 사람은 거의 모든 '어떻게'를 견뎌낸다.", author: "프리드리히 니체" },
    { text: "천 리 길도 한 걸음부터 시작된다.", author: "노자" },
    { text: "반성하지 않는 삶은 살 가치가 없다.", author: "소크라테스" },
    { text: "외부의 것이 아니라 그에 대한 당신의 판단이 당신을 괴롭히는 것이다.", author: "에픽테토스" },
    { text: "우리는 우리가 반복적으로 하는 행위의 결과물이다.", author: "아리스토텔레스" },
    { text: "어둠을 탓하기보다 한 자루의 촛불을 켜는 것이 낫다.", author: "공자" }
];

let lastScrollTop = 0;

function getDailyPrompt() {
    const day = new Date().getDate();
    return dailyPrompts[day % dailyPrompts.length];
}

const recognition = window.webkitSpeechRecognition ? new webkitSpeechRecognition() : null;
if (recognition) {
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'ko-KR';
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerText = message;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

function updateNav() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
        const sid = item.getAttribute('data-screen');
        if (sid === state.currentScreen) {
            item.classList.add('active');
        } else if (sid === 'home' && ['daily', 'thinking', 'knowledge', 'dream', 'success'].includes(state.currentScreen)) {
            item.classList.add('active');
        }
    });
}

function handleInput(el, max, draftKey) {
    const val = el.value;
    if (draftKey) state.drafts[draftKey] = val;
}

function toggleDailyTag(tag) {
    if (!state.drafts.daily_tags) state.drafts.daily_tags = [];
    const idx = state.drafts.daily_tags.indexOf(tag);
    if (idx > -1) {
        state.drafts.daily_tags.splice(idx, 1);
    } else {
        if (state.drafts.daily_tags.length >= 5) {
            return showToast('태그는 최대 5개까지 가능합니다.', 'error');
        }
        state.drafts.daily_tags.push(tag);
    }
    render();
}

function addCustomDailyTag() {
    const input = document.getElementById('custom-tag-input');
    let val = input.value.trim().replace(/#/g, '');
    if (val) {
        if (val.length < 2 || val.length > 8) return showToast('2-8글자로 입력해주세요.', 'error');
        toggleDailyTag(val);
        input.value = '';
    }
}

const screens = {
    home: () => {
        state.drafts = { daily_tags: [] };
        const prompt = getDailyPrompt();
        return `
        <div class="stagger-in">
            <div class="header-nav" style="margin-bottom: 32px;">
                <span class="date-label">${new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <header style="text-align: center; margin-bottom: 40px;">
                <div class="hero-card delay-1" style="margin-bottom: 40px;">
                    <div style="margin-bottom: 24px;">
                        <span class="date-label">Daily Wisdom</span>
                        <p style="font-size: 1.2rem; font-style: italic; color: #374151; margin: 16px 0; line-height: 1.4;">"${prompt.text}"</p>
                        <p style="font-size: 0.8rem; color: #6B7280; font-weight: 600;">— ${prompt.author}</p>
                    </div>
                    <div style="border-top: 1px solid rgba(0,0,0,0.06); padding-top: 24px;">
                        <h1 style="font-size: 1.8rem; margin-bottom: 24px;">오늘, 무엇을<br>기억할 가치가 있나요?</h1>
                        <button class="btn-premium primary" style="margin: 0 auto;" onclick="navigateTo('thinking')">사유 시작하기</button>
                    </div>
                </div>
            </header>
            <div class="bento-grid delay-2" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
                <div class="glass-card type-daily" style="padding: 24px; text-align: left; cursor: pointer;" onclick="navigateTo('daily')">
                    <span class="date-label" style="color: var(--c-daily); font-size: 0.65rem;">SCENE</span>
                    <h2 style="font-size: 1.1rem; margin-top: 4px;">일상의 순간</h2>
                </div>
                <div class="glass-card type-thinking" style="padding: 24px; text-align: left; cursor: pointer;" onclick="navigateTo('thinking')">
                    <span class="date-label" style="color: var(--c-thinking); font-size: 0.65rem;">MIND</span>
                    <h2 style="font-size: 1.1rem; margin-top: 4px;">철학적 사색</h2>
                </div>
                <div class="glass-card type-knowledge" style="padding: 24px; text-align: left; cursor: pointer;" onclick="navigateTo('knowledge')">
                    <span class="date-label" style="color: var(--c-knowledge); font-size: 0.65rem;">LEARN</span>
                    <h2 style="font-size: 1.1rem; margin-top: 4px;">지식의 기록</h2>
                </div>
                <div class="glass-card type-dream" style="padding: 24px; text-align: left; cursor: pointer;" onclick="navigateTo('dream')">
                    <span class="date-label" style="color: var(--c-dream); font-size: 0.65rem;">DREAM</span>
                    <h2 style="font-size: 1.1rem; margin-top: 4px;">꿈의 파편</h2>
                </div>
            </div>
        </div>`;
    },

    daily: () => {
        const currentTags = state.drafts.daily_tags || [];
        return `
        <div class="stagger-in detail-page">
            <div class="detail-header" style="margin-bottom: 32px;">
                <button class="back-btn" onclick="navigateTo('home')">${icons.back}</button>
                <h2 style="font-size: 1.3rem; margin:0; font-weight: 800;">DAILY</h2>
            </div>
            
            <div class="glass-card delay-1" style="margin-bottom: 16px;">
                <span class="date-label" style="color: var(--text-dim);">01. 순간의 메모</span>
                <div class="input-wrapper" style="margin-top: 12px;">
                    <textarea class="premium-input" id="record-content-q1" placeholder="오늘 당신의 눈에 머문 풍경은?" rows="6" maxlength="200" oninput="handleInput(this, 200, 'daily_q1')">${state.drafts.daily_q1 || ''}</textarea>
                    <button class="voice-btn" onclick="toggleVoice('record-content-q1', this)">${icons.mic}</button>
                </div>
            </div>

            <div class="glass-card delay-2" style="margin-bottom: 16px;">
                <span class="date-label" style="color: var(--text-dim);">02. 마음의 잔상</span>
                <div class="input-wrapper" style="margin-top: 12px;">
                    <textarea class="premium-input" id="record-content-q2" placeholder="그 마음이 남긴 여운을 자유롭게 적어보세요." rows="4" maxlength="100" oninput="handleInput(this, 100, 'daily_q2')">${state.drafts.daily_q2 || ''}</textarea>
                    <button class="voice-btn" onclick="toggleVoice('record-content-q2', this)">${icons.mic}</button>
                </div>
            </div>

            <div class="glass-card delay-3">
                <span class="date-label" style="color: var(--text-dim);">03. 사유의 매듭</span>
                <div class="tag-input-capsule" style="margin-top: 16px;">
                    <span class="tag-hash">#</span>
                    <input type="text" id="custom-tag-input" class="tag-naked-input" placeholder="태그 입력..." maxlength="12" onkeydown="if(event.key==='Enter') addCustomDailyTag()">
                    <button class="tag-add-btn" onclick="addCustomDailyTag()">${icons.plus}</button>
                </div>
                <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px;">
                    ${state.customEmotions.map(e => `
                        <div class="action-btn ${currentTags.includes(e) ? 'active' : ''}" onclick="toggleDailyTag('${e}')" 
                             style="padding: 10px 16px; border-radius: 12px; border: 1px solid ${currentTags.includes(e) ? 'var(--text-pure)' : 'var(--glass-border)'}; 
                             font-size: 0.85rem; cursor: pointer; transition: 0.2s; 
                             background: ${currentTags.includes(e) ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.03)'}; 
                             font-weight: 800; color: ${currentTags.includes(e) ? 'var(--text-pure)' : 'var(--text-dim)'};">
                             #${e}
                        </div>`).join('')}
                    ${currentTags.filter(t => !state.customEmotions.includes(t)).map(t => `
                        <div class="action-btn active" onclick="toggleDailyTag('${t}')" 
                             style="padding: 10px 16px; border-radius: 12px; border: 1px solid var(--text-pure); 
                             font-size: 0.85rem; cursor: pointer; transition: 0.2s; 
                             background: rgba(255,255,255,0.1); 
                             font-weight: 800; color: var(--text-pure);">
                             #${t}
                        </div>`).join('')}
                </div>
            </div>

            <button class="btn-premium primary delay-4" style="width: 100%; margin-top: 48px;" onclick="saveRecord('daily')">기억 보관하기</button>
        </div>`;
    },

    timeline: () => {
        const filters = [{ id: 'all', label: 'ALL' }, { id: 'daily', label: 'DAILY' }, { id: 'thinking', label: 'MIND' }, { id: 'knowledge', label: 'LEARN' }, { id: 'dream', label: 'DREAM' }];
        let filtered = state.records.filter(r => state.currentFilter === 'all' || r.type === state.currentFilter);

        if (state.searchQuery) {
            const q = state.searchQuery.toLowerCase();
            filtered = filtered.filter(r =>
                r.content.toLowerCase().includes(q) ||
                (r.secondary && r.secondary.toLowerCase().includes(q)) ||
                (r.tags && r.tags.some(t => t.toLowerCase().includes(q)))
            );
        }

        const grouped = {};
        filtered.slice().reverse().forEach(r => {
            const dateStr = new Date(r.timestamp).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' });
            if (!grouped[dateStr]) grouped[dateStr] = [];
            grouped[dateStr].push(r);
        });

        return `
        <div class="stagger-in">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                <h1 style="font-weight: 900; letter-spacing: -0.02em;">TRACE</h1>
                <button class="search-toggle-btn ${state.isSearchOpen ? 'active' : ''}" onclick="toggleSearch()">
                    ${icons.search}
                </button>
            </div>

            <div class="search-bar-container ${state.isSearchOpen ? 'open' : ''}">
                <div class="search-input-wrapper">
                    <input type="text" id="timeline-search-input" class="search-naked-input" 
                           placeholder="과거의 사유 검색..." value="${state.searchQuery}"
                           oninput="updateSearch(this.value)">
                    ${state.searchQuery ? `<span class="search-clear" onclick="updateSearch(''); document.getElementById('timeline-search-input').value='';">✕</span>` : ''}
                </div>
            </div>

            <div class="filter-wrapper">
                <div class="filter-container">
                    ${filters.map(f => `<div class="filter-chip ${state.currentFilter === f.id ? 'active' : ''}" onclick="setFilter('${f.id}')">${f.label}</div>`).join('')}
                </div>
            </div>
            
            <div class="timeline-container">
                ${Object.keys(grouped).length === 0 ? `
                    <div class="glass-card" style="text-align:center; padding: 80px 20px; margin-left: -20px;">
                        <p style="color:var(--text-dim); font-weight: 800; letter-spacing: 0.05em;">NO MEMORIES FOUND</p>
                    </div>
                ` : Object.entries(grouped).map(([date, items]) => `
                    <div class="date-group-header stagger-in">
                        <h2>${date}</h2>
                    </div>
                    ${items.map(r => `
                        <div class="timeline-item stagger-in">
                            <div class="glass-card">
                                <span class="category-tag">${r.type.toUpperCase()}</span>
                                <span class="archive-time">${new Date(r.timestamp).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}</span>
                                <p class="archive-content">${highlightText(r.content, state.searchQuery)}</p>
                                ${r.secondary ? `<div class="archive-secondary">${highlightText(r.secondary, state.searchQuery)}</div>` : ''}
                                ${r.tags && r.tags.length > 0 ? `
                                    <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 16px;">
                                        ${r.tags.map(t => `<span style="font-size: 0.75rem; font-weight: 800; color: ${state.searchQuery && t.toLowerCase().includes(state.searchQuery.toLowerCase()) ? 'var(--text-pure)' : 'var(--text-dim)'}; opacity: 0.6;">#${t}</span>`).join('')}
                                    </div>
                                ` : ''}
                                <div style="display: flex; gap: 20px; margin-top: 24px; justify-content: flex-end; align-items: center;">
                                    <span style="cursor: pointer; opacity: 0.35; width: 18px; height: 18px; display: flex;" onclick="exportAsImage(${r.id})">${icons.share}</span>
                                    <span style="cursor: pointer; opacity: 0.35; width: 18px; height: 18px; display: flex; color: #EF4444;" onclick="deleteRecord(${r.id})">${icons.delete}</span>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                `).join('')}
            </div>
        </div>`;
    },

    insight: () => {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const sevenDaysAgo = new Date(now.getTime() - (7 * 24 * 60 * 60 * 1000));

        const monthlyRecords = state.records.filter(r => new Date(r.timestamp) >= startOfMonth);
        const weeklyRecords = state.records.filter(r => new Date(r.timestamp) >= sevenDaysAgo);

        // Distribution
        const counts = { daily: 0, thinking: 0, knowledge: 0, dream: 0 };
        const tagMap = {};
        monthlyRecords.forEach(r => {
            if (counts[r.type] !== undefined) counts[r.type]++;
            if (r.tags) r.tags.forEach(t => { tagMap[t] = (tagMap[t] || 0) + 1; });
        });

        // Time Pattern Analysis
        const timeSlots = { MORN: 0, DAY: 0, EVE: 0, NIGHT: 0 };
        state.records.forEach(r => {
            const hour = new Date(r.timestamp).getHours();
            if (hour >= 5 && hour < 11) timeSlots.MORN++;
            else if (hour >= 11 && hour < 17) timeSlots.DAY++;
            else if (hour >= 17 && hour < 23) timeSlots.EVE++;
            else timeSlots.NIGHT++;
        });
        const maxTime = Math.max(...Object.values(timeSlots), 1);
        const topTime = Object.entries(timeSlots).reduce((a, b) => b[1] > a[1] ? b : a, ['없음', 0]);

        // Weekly Tone Analysis
        let toneLabel = "발견중", toneColor = "var(--text-dim)";
        if (weeklyRecords.length > 0) {
            const avgLen = weeklyRecords.reduce((acc, r) => acc + (r.content.length + (r.secondary ? r.secondary.length : 0)), 0) / weeklyRecords.length;
            const weekTags = weeklyRecords.flatMap(r => r.tags || []);
            const isHighEnergy = weekTags.some(t => ['행복', '성장', '영감'].includes(t));

            if (avgLen > 150) toneLabel = "심도 있는 탐구자";
            else if (isHighEnergy) toneLabel = "긍정의 에너지";
            else if (weekTags.includes('고요') || weekTags.includes('몰입')) toneLabel = "차분한 침잠";
            else toneLabel = "담백한 일상가";
        }

        const maxCount = Math.max(...Object.values(counts), 1);
        const sortedTags = Object.entries(tagMap).sort((a, b) => b[1] - a[1]).slice(0, 5);
        const topCategory = Object.entries(counts).reduce((a, b) => b[1] > a[1] ? b : a, ['없음', 0]);

        // Thought Constellation Generation
        const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
        const constellationDots = monthlyRecords.map(r => {
            const date = new Date(r.timestamp).getDate();
            const x = (date / daysInMonth) * 100;
            const y = Math.random() * 100;
            return { x, y, type: r.type };
        });

        return `
        <div class="stagger-in">
            <div class="insight-header">
                <h1 style="margin-bottom: 8px; font-weight: 900;">INSIGHT</h1>
                <p class="date-label">${now.toLocaleDateString('ko-KR', { month: 'long', year: 'numeric' })}의 통찰</p>
            </div>

            <div class="thought-garden-container stagger-in delay-1">
                <div class="garden-sky">
                    ${constellationDots.map(dot => `
                        <div class="star-point star-type-${dot.type}" style="left: ${dot.x}%; top: ${dot.y}%;"></div>
                    `).join('')}
                    ${constellationDots.length > 1 ? `
                        <svg class="constellation-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
                            ${constellationDots.slice(0, -1).map((dot, i) => {
            const next = constellationDots[i + 1];
            if (Math.abs(dot.x - next.x) < 20) {
                return `<line x1="${dot.x}" y1="${dot.y}" x2="${next.x}" y2="${next.y}" />`;
            }
            return '';
        }).join('')}
                        </svg>
                    ` : ''}
                </div>
                <div class="garden-overlay">
                    <span class="garden-title">사유의 별자리</span>
                    <span class="garden-subtitle">당신의 이번 달 궤적이 우주를 이루고 있습니다.</span>
                </div>
            </div>

            <div class="insight-summary-card stagger-in delay-2">
                <div class="insight-stat-number">${monthlyRecords.length}</div>
                <div class="insight-stat-label">이번 달 축적된 사유</div>
            </div>

            <div class="insight-grid-2col stagger-in delay-3">
                <div class="mini-stat-card">
                    <div class="insight-stat-label" style="font-size: 0.6rem; margin-bottom: 8px;">주요 사유 영역</div>
                    <div class="mini-stat-value" style="color: var(--c-${topCategory[0]})">${topCategory[0].toUpperCase()}</div>
                </div>
                <div class="mini-stat-card">
                    <div class="insight-stat-label" style="font-size: 0.6rem; margin-bottom: 8px;">주간 사유 톤</div>
                    <div class="mood-tone-badge" style="margin-top:0;">${toneLabel}</div>
                </div>
            </div>

            <div class="glass-card stagger-in delay-4" style="padding: 32px; margin-bottom: 16px;">
                <h3 class="insight-section-title">사유 에너지 분포</h3>
                ${Object.entries(counts).map(([type, count]) => `
                    <div class="insight-bar-item">
                        <div class="insight-bar-info">
                            <span class="insight-bar-label">${type.toUpperCase()}</span>
                            <span class="insight-bar-count">${count} items</span>
                        </div>
                        <div class="progress-track">
                            <div class="progress-fill" style="width: ${(count / maxCount) * 100}%; background: var(--c-${type})"></div>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="glass-card stagger-in delay-5" style="padding: 32px; margin-bottom: 16px;">
                <h3 class="insight-section-title">시간대별 패턴</h3>
                <div class="time-pattern-grid">
                    ${Object.entries(timeSlots).map(([label, count]) => `
                        <div class="time-slot ${topTime[0] === label ? 'active' : ''}">
                            <div class="time-slot-bar">
                                <div class="time-slot-fill" style="height: ${(count / maxTime) * 100}%"></div>
                            </div>
                            <span class="time-slot-label">${label}</span>
                        </div>
                    `).join('')}
                </div>
                <p style="margin-top: 20px; font-size: 0.75rem; color: var(--text-dim); text-align:center; font-weight: 700;">
                    ${topTime[0] === 'NIGHT' ? '고요한 밤의 몽상가이시군요.' :
                topTime[0] === 'MORN' ? '상쾌한 아침의 선구자이시군요.' :
                    topTime[0] === 'DAY' ? '열정적인 낮의 사유가이시군요.' :
                        topTime[0] === 'EVE' ? '낭만적인 저녁의 관찰자이시군요.' : '당신의 패턴을 읽는 중입니다.'}
                </p>
            </div>

            <div class="glass-card stagger-in delay-6" style="padding: 32px;">
                <h3 class="insight-section-title">응축된 사유의 매듭</h3>
                <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                    ${sortedTags.length > 0 ? sortedTags.map(([tag, count]) => `
                        <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--glass-border); padding: 12px 18px; border-radius: 16px;">
                            <span style="font-weight: 800; color: var(--text-pure); font-size: 0.85rem;">#${tag}</span>
                            <span style="font-size: 0.7rem; color: var(--text-dim); margin-left: 6px;">${count}</span>
                        </div>
                    `).join('') : '<p style="color: var(--text-dim); font-size: 0.8rem;">태그를 축적하는 중입니다.</p>'}
                </div>
            </div>

            <div class="insight-quote-card stagger-in delay-7">
                <p style="font-size: 0.9rem; line-height: 1.7; color: var(--text-dim); font-style: italic;">
                    "시간은 사유의 그릇입니다. 당신이 어느 시간에 머무르든, 그 기록은 미래의 당신에게 가장 따뜻한 위로가 될 것입니다."
                </p>
            </div>
        </div>`;
    },

    settings: () => `
        <div class="stagger-in">
            <h1 style="margin-bottom: 32px; font-weight: 900;">SETTINGS</h1>
            
            <div class="glass-card stagger-in delay-1" style="margin-bottom: 16px; padding: 28px;">
                <h3 style="margin-bottom: 20px; font-weight: 800; color: var(--text-pure); letter-spacing: -0.02em;">태그 관리</h3>
                
                <div class="tag-input-capsule" style="margin-bottom: 24px;">
                    <span class="tag-hash">#</span>
                    <input type="text" id="new-emotion-input" class="tag-naked-input" placeholder="새 태그 추가 (2-5자)" maxlength="5" onkeydown="if(event.key==='Enter') addEmotion()">
                    <button class="tag-add-btn" onclick="addEmotion()">${icons.plus}</button>
                </div>
                
                <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                    ${state.customEmotions.map((e, idx) => `
                        <div class="keyword-pill stagger-in" style="animation-delay: ${idx * 0.05}s">
                            <span>#${e}</span>
                            <span class="pill-remove" onclick="removeEmotion(${idx})">✕</span>
                        </div>`).join('')}
                </div>
            </div>

            <div class="glass-card stagger-in delay-2" style="margin-bottom: 32px; padding: 28px;">
                <h3 style="margin-bottom: 20px; font-weight: 800; color: var(--text-pure); letter-spacing: -0.02em;">데이터 관리</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                    <button class="btn-premium" onclick="exportData()" style="height: 52px; border: 1px solid var(--glass-border); width: 100%; font-size: 0.8rem; font-weight: 800; background: none; color: white;">백업</button>
                    <button class="btn-premium" onclick="document.getElementById('import-file').click()" style="height: 52px; border: 1px solid var(--glass-border); width: 100%; font-size: 0.8rem; font-weight: 800; background: none; color: white;">복원</button>
                    <input type="file" id="import-file" style="display: none;" onchange="importData(event)">
                </div>
            </div>

            <div class="stagger-in delay-3" style="text-align: center; margin-top: 40px; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 32px;">
                <button class="btn-premium" style="background: rgba(239, 68, 68, 0.05); color: #EF4444; width:100%; font-size: 0.8rem; height: 52px; border: 1px solid rgba(239, 68, 68, 0.1);" onclick="clearAllData()">모든 기록 초기화</button>
            </div>
        </div>`,

    success: () => `
        <div class="stagger-in detail-page" style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 70vh; text-align: center; padding: 0 24px;">
            <div style="width: 60px; height: 2px; background: var(--text-pure); margin-bottom: 32px; opacity: 0.2;"></div>
            <h1 style="margin-bottom: 12px; font-weight: 900;">RECORDED</h1>
            <p style="color: var(--text-dim); font-size: 1rem; line-height: 1.6;">사유가 아카이브에 안전하게 보관되었습니다.</p>
            <button class="btn-premium primary" style="margin-top: 48px; width: 200px;" onclick="navigateTo('home')">DONE</button>
        </div>`,

    dream: () => `
        <div class="stagger-in detail-page">
            <div class="detail-header" style="margin-bottom: 32px;">
                <button class="back-btn" onclick="navigateTo('home')">${icons.back}</button>
                <h2 style="font-size: 1.3rem; margin:0; font-weight: 800;">DREAM</h2>
            </div>
            <div class="glass-card delay-1">
                <div class="input-wrapper" style="margin-top: 12px;">
                    <textarea class="premium-input" id="record-content" placeholder="무의식의 그림자를 기록하세요..." rows="12" maxlength="500" oninput="handleInput(this, 500, 'dream_c')">${state.drafts.dream_c || ''}</textarea>
                    <button class="voice-btn" onclick="toggleVoice('record-content', this)">${icons.mic}</button>
                </div>
            </div>
            <button class="btn-premium delay-4" style="width:100%; margin-top:48px; background: var(--c-dream); color: white;" onclick="saveRecord('dream')">꿈의 파편 저장</button>
        </div>`,
    knowledge: () => `
        <div class="stagger-in detail-page">
            <div class="detail-header" style="margin-bottom: 32px;">
                <button class="back-btn" onclick="navigateTo('home')">${icons.back}</button>
                <h2 style="font-size: 1.3rem; margin:0; font-weight: 800;">LEARN</h2>
            </div>
            <div class="glass-card delay-1">
                <div class="input-wrapper" style="margin-top: 12px;">
                    <textarea class="premium-input" id="record-content" placeholder="지식의 정수를 요약하세요..." rows="10" maxlength="400" oninput="handleInput(this, 400, 'learn_c')">${state.drafts.learn_c || ''}</textarea>
                    <button class="voice-btn" onclick="toggleVoice('record-content', this)">${icons.mic}</button>
                </div>
            </div>
            <button class="btn-premium delay-4" style="width:100%; margin-top:48px; background: var(--c-knowledge); color: white;" onclick="saveRecord('knowledge')">배움 기록하기</button>
        </div>`,
    thinking: () => {
        const prompt = getDailyPrompt();
        return `
        <div class="stagger-in detail-page">
            <div class="detail-header" style="margin-bottom: 32px;">
                <button class="back-btn" onclick="navigateTo('home')">${icons.back}</button>
                <h2 style="font-size: 1.3rem; margin:0; font-weight: 800;">MIND</h2>
            </div>
            <div class="glass-card delay-1" style="margin-bottom: 20px; border-left: 4px solid var(--c-thinking);">
                <p style="font-size: 1.16rem; font-style: italic; line-height: 1.5;">"${prompt.text}"</p>
                <p style="font-size: 0.8rem; color: #9CA3AF; margin-top: 8px;">— ${prompt.author}</p>
            </div>
            <div class="glass-card delay-2">
                <div class="input-wrapper">
                    <textarea class="premium-input" id="record-content" placeholder="생각의 흐름을 적어보세요..." rows="12" maxlength="500" oninput="handleInput(this, 500, 'mind_c')">${state.drafts.mind_c || ''}</textarea>
                    <button class="voice-btn" onclick="toggleVoice('record-content', this)">${icons.mic}</button>
                </div>
            </div>
            <button class="btn-premium primary delay-4" style="width:100%; margin-top:48px;" onclick="saveRecord('thinking')">사유 깊게 새기기</button>
        </div>`;
    }
};

function navigateTo(screenId) {
    if (state.isRecording) stopVoice();
    state.currentScreen = screenId;
    render();
    updateNav();

    // Auto-hide nav on entry to detail pages
    const nav = document.getElementById('bottom-nav');
    if (['daily', 'thinking', 'knowledge', 'dream', 'success'].includes(screenId)) {
        nav.classList.add('nav-hidden');
    } else {
        nav.classList.remove('nav-hidden');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function render() {
    const container = document.getElementById('app-container');
    if (container) container.innerHTML = screens[state.currentScreen] ? screens[state.currentScreen]() : screens.home();
}

function initNav() {
    const nav = document.getElementById('bottom-nav');
    nav.innerHTML = `
        <div class="nav-item active" data-screen="home" onclick="navigateTo('home')">
            <span class="nav-icon">${icons.home}</span>
            <span class="nav-label">HOME</span>
        </div>
        <div class="nav-item" data-screen="timeline" onclick="navigateTo('timeline')">
            <span class="nav-icon">${icons.trajectory}</span>
            <span class="nav-label">TRACE</span>
        </div>
        <div class="nav-item" data-screen="insight" onclick="navigateTo('insight')">
            <span class="nav-icon">${icons.insight}</span>
            <span class="nav-label">INSIGHT</span>
        </div>
        <div class="nav-item" data-screen="settings" onclick="navigateTo('settings')">
            <span class="nav-icon">${icons.set}</span>
            <span class="nav-label">SETTINGS</span>
        </div>
    `;

    // Scroll-based nav behavior
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const nav = document.getElementById('bottom-nav');

        if (scrollTop > lastScrollTop && scrollTop > 50) {
            // Scrolling down
            nav.classList.add('nav-hidden');
        } else if (scrollTop < lastScrollTop) {
            // Scrolling up
            nav.classList.remove('nav-hidden');
        }
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, { passive: true });
}

function addEmotion() {
    const input = document.getElementById('new-emotion-input');
    let val = input.value.trim().replace(/#/g, '');
    if (val) {
        if (state.customEmotions.length >= 12) return showToast('Limit 12 tags', 'error');
        state.customEmotions.push(val);
        localStorage.setItem('zen_emotions', JSON.stringify(state.customEmotions));
        input.value = '';
        render();
        showToast('태그가 추가되었습니다.', 'success');
    }
}

function removeEmotion(idx) {
    state.customEmotions.splice(idx, 1);
    localStorage.setItem('zen_emotions', JSON.stringify(state.customEmotions));
    render();
    showToast('태그가 제거되었습니다.', 'info');
}

function saveRecord(type) {
    let content = '', secondary = '', tags = [];
    if (type === 'daily') {
        content = document.getElementById('record-content-q1')?.value || '';
        secondary = document.getElementById('record-content-q2')?.value || '';
        tags = [...(state.drafts.daily_tags || [])];
    } else {
        content = document.getElementById('record-content')?.value || '';
    }
    if (!content.trim()) return showToast('내용을 입력해주세요.', 'error');
    state.records.push({ id: Date.now(), type, content, secondary, tags, timestamp: new Date().toISOString() });
    localStorage.setItem('zen_records', JSON.stringify(state.records));
    state.drafts = { daily_tags: [] };
    navigateTo('success');
    showToast('Saved', 'success');
}

function deleteRecord(id) {
    if (confirm('삭제하시겠습니까?')) {
        state.records = state.records.filter(r => r.id !== id);
        localStorage.setItem('zen_records', JSON.stringify(state.records));
        render();
        showToast('삭제됨', 'info');
    }
}

function toggleVoice(targetId, btn) {
    if (state.isRecording) stopVoice(); else startVoice(targetId, btn);
}

function startVoice(targetId, btn) {
    if (!recognition) return showToast('지원 불가', 'error');
    state.isRecording = true;
    btn.classList.add('voice-recording');
    btn.innerHTML = icons.stop;
    const textarea = document.getElementById(targetId);
    let initialText = textarea.value;
    recognition.onresult = (event) => {
        let final = '', interim = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) final += event.results[i][0].transcript;
            else interim += event.results[i][0].transcript;
        }
        textarea.value = initialText + (initialText ? ' ' : '') + final + interim;
        const dKey = textarea.id === 'record-content-q1' ? 'daily_q1' :
            textarea.id === 'record-content-q2' ? 'daily_q2' :
                textarea.id === 'record-content' ? (state.currentScreen === 'dream' ? 'dream_c' : state.currentScreen === 'thinking' ? 'mind_c' : 'learn_c') : '';
        handleInput(textarea, textarea.getAttribute('maxlength'), dKey);
    };
    recognition.onend = () => { if (state.isRecording) recognition.start(); };
    recognition.start();
    showToast('당신의 목소리를 듣고 있습니다...', 'info');
}

function stopVoice() {
    state.isRecording = false;
    if (recognition) recognition.stop();
    document.querySelectorAll('.voice-btn').forEach(b => {
        b.classList.remove('voice-recording');
        b.innerHTML = icons.mic;
    });
    showToast('중지됨', 'info');
}

function exportAsImage(recordId) {
    const record = state.records.find(r => r.id === recordId);
    if (!record) return;
    showToast('Rendering...', 'info');
    const postcard = document.createElement('div');
    postcard.id = 'postcard-template';
    postcard.innerHTML = `<div class="postcard-content">
        <h2 style="color:#111827; font-weight: 900;">"${record.content}"</h2>
        <p style="margin-top:20px; color:#4B5563;">${record.secondary || ''}</p>
        <p style="margin-top:40px; font-size:0.8rem; color:#9CA3AF; font-weight: 800;">ARCHIVE | ${new Date(record.timestamp).toLocaleDateString()}</p>
    </div>`;
    document.body.appendChild(postcard);
    html2canvas(postcard, { scale: 2 }).then(canvas => {
        const link = document.createElement('a'); link.download = `arch_${recordId}.png`;
        link.href = canvas.toDataURL(); link.click();
        postcard.remove();
        showToast('Shared', 'success');
    });
}

function exportData() {
    const data = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state.records));
    const a = document.createElement('a'); a.href = data; a.download = "backup.json"; a.click();
    showToast('백업 완료', 'success');
}

function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const records = JSON.parse(e.target.result);
            if (Array.isArray(records)) {
                state.records = records;
                localStorage.setItem('zen_records', JSON.stringify(state.records));
                showToast('복원 완료', 'success');
                navigateTo('settings');
            }
        } catch (err) { showToast('파일 형식이 잘못되었습니다.', 'error'); }
    };
    reader.readAsText(file);
}

function clearAllData() {
    if (confirm('모든 기록과 설정이 사라집니다. 정말로 초기화하시겠습니까?')) {
        state.records = []; localStorage.removeItem('zen_records');
        showToast('초기화됨', 'info'); navigateTo('settings');
    }
}

function setFilter(filter) { state.currentFilter = filter; render(); }

function toggleSearch() {
    state.isSearchOpen = !state.isSearchOpen;
    if (!state.isSearchOpen) state.searchQuery = '';
    render();
    if (state.isSearchOpen) {
        setTimeout(() => document.getElementById('timeline-search-input')?.focus(), 100);
    }
}

function updateSearch(val) {
    state.searchQuery = val;
    render();
    const input = document.getElementById('timeline-search-input');
    if (input) {
        input.focus();
        input.setSelectionRange(val.length, val.length);
    }
}

function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark style="background: rgba(255,255,255,0.2); color: inherit; padding: 0 2px; border-radius: 4px;">$1</mark>');
}

window.onload = () => { initNav(); render(); updateNav(); };
