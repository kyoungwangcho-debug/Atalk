const i18n = {
    kr: {
        sidebarTitle: "채팅",
        langToggle: "EN",
        themeToggle: "라이트모드",
        themeToggleDark: "다크모드",
        searchPlaceholder: "채팅방, 메시지 통합 검색...",
        createRoom: "+ 새 대화방 만들기",
        apiSettings: "API 키 설정",
        exportJson: "데이터 백업",
        importJson: "데이터 복원",
        emptyStateTitle: "대화방을 선택하거나 생성해주세요.",
        emptyStateDesc: "좌측 목록에서 방을 고르면 대화가 격리되어 시작됩니다.",
        roomModalTitle: "대화방 설정",
        roomEmoji: "아이콘",
        roomName: "방 이름",
        aiModel: "기본 담당 AI 모델",
        systemPrompt: "시스템 프롬프트 (이 방의 고정 주제/역할)",
        deleteRoom: "방 삭제",
        cancel: "취소",
        save: "저장",
        apiSettingsTitle: "API KEY 입력",
        getKey: "키 발급받기 ↗",
        mockReply: (model, userText) => `안녕하세요! ${model}예요 😊\n"${userText}" 라고 말씀하셨네요.\n\n지금은 API 키가 없어 체험용 데모 응답으로 대화하고 있어요. 왼쪽 ⚙️ 버튼에서 API KEY를 입력하면 실제 AI의 답변을 받을 수 있어요.`,
        mockReplyDemoOnly: (model, userText) => `안녕하세요! ${model}예요 😊\n"${userText}" 라고 말씀하셨네요.\n\n${model}는 아직 체험용 데모 응답으로만 대화할 수 있어요. 실제 연동은 곧 지원될 예정이에요.`,
        apiSettingsDesc: "키가 없으면 <b>[무키 테스트 모드]</b>로 동작하여 기능 검증이 가능합니다. 키는 브라우저 로컬스토리지에만 저장됩니다.",
        forwardTitle: "아이디어 다른 방으로 전달",
        forwardDesc: "해당 방에 어떻게 전달할지 선택하세요.",
        roomSettings: "방 설정",
        clearChat: "비우기",
        inputPlaceholder: "메시지 입력 (Enter: 전송, Shift+Enter: 줄바꿈)",
        sendBtn: "전송",
        copy: "복사",
        forward: "전달 ➔",
        insertQuote: "입력창에 삽입",
        sendImmediate: "즉시 전송",
        mockModePrefix: "[테스트 모드]",
        copied: "클립보드에 복사되었습니다.",
        confirmDelete: "정말 이 방을 삭제하시겠습니까? 데이터는 복구할 수 없습니다.",
        confirmClear: "이 방의 모든 대화를 지우시겠습니까?",
        forwardTemplate: (roomName, text) => `[전달된 아이디어 - ${roomName}]\n"${text}"\n\n위 내용에 대해 `,
        searchEmpty: "일치하는 검색 결과가 없습니다.",
        typing: "입력 중...",
        noOtherRooms: "전달할 다른 방이 없습니다.",
        importSuccess: "데이터 복원이 완료되었습니다.",
        importError: "올바르지 않은 백업 파일입니다.",
        inviteAI: "+ AI 초대",
        inviteModalTitle: "AI 초대 (다중 모델)",
        participatingAIs: "참여 AI:",
        inviteSelectDesc: "이 방에 참여할 AI 모델을 선택하세요 (다중 선택 및 동시 응답).",
        inviteMinOne: "최소 1개 이상의 모델을 선택해야 합니다.",
        am: "오전",
        pm: "오후",
        noMessagesYet: "대화를 시작해보세요.",
        participants: "참여",
        close: "닫기",
        roleBtn: "역할",
        roleModalTitle: "역할 배정",
        roleTargetLabel: "대상 AI (클릭하면 입력창에 @이름이 자동 입력됩니다)",
        roleListTitle: "배정된 역할",
        roleNone: "배정된 역할 없음",
        roleInputPlaceholder: "예: @Claude 너는 이제부터 일본 요리사야. 일본 요리 관점으로만 대답해",
        roleSave: "역할 저장",
        roleEdit: "수정",
        roleDelete: "삭제",
        roleNeedTag: "역할을 줄 AI를 @이름 으로 지정하거나 위 격자에서 선택해 주세요.",
        roleNeedText: "역할 내용을 입력해 주세요.",
        roleConfirmDelete: "이 AI의 배정된 역할을 삭제할까요?"
    },
    en: {
        sidebarTitle: "Chats",
        langToggle: "KR",
        themeToggle: "Light Mode",
        themeToggleDark: "Dark Mode",
        searchPlaceholder: "Search rooms & messages...",
        createRoom: "+ New Room",
        apiSettings: "API Keys",
        exportJson: "Export JSON",
        importJson: "Import JSON",
        emptyStateTitle: "Select or Create a Room",
        emptyStateDesc: "Select a room from the left to start an isolated chat.",
        roomModalTitle: "Room Settings",
        roomEmoji: "Icon",
        roomName: "Room Name",
        aiModel: "Primary AI Model",
        systemPrompt: "System Prompt (Role/Topic)",
        deleteRoom: "Delete",
        cancel: "Cancel",
        save: "Save",
        apiSettingsTitle: "Enter API KEY",
        getKey: "Get a key ↗",
        mockReply: (model, userText) => `Hi! I'm ${model} 😊\nYou said: "${userText}"\n\nNo API key is set, so I'm replying with a demo response. Open ⚙️ on the left and enter your API KEY to talk to the real AI.`,
        mockReplyDemoOnly: (model, userText) => `Hi! I'm ${model} 😊\nYou said: "${userText}"\n\n${model} currently replies with demo responses only. Real integration is coming soon.`,
        apiSettingsDesc: "If empty, <b>[Mock Test Mode]</b> will be used for testing. Keys are saved in local storage only.",
        forwardTitle: "Forward Idea to Another Room",
        forwardDesc: "Choose how to forward this idea.",
        roomSettings: "Room Settings",
        clearChat: "Clear",
        inputPlaceholder: "Type a message... (Enter: Send, Shift+Enter: New line)",
        sendBtn: "Send",
        copy: "Copy",
        forward: "Forward ➔",
        insertQuote: "Insert",
        sendImmediate: "Send",
        mockModePrefix: "[Mock Mode]",
        copied: "Copied to clipboard.",
        confirmDelete: "Delete this room permanently?",
        confirmClear: "Clear all messages in this room?",
        forwardTemplate: (roomName, text) => `[Forwarded Idea - ${roomName}]\n"${text}"\n\nRegarding the above: `,
        searchEmpty: "No matching results found.",
        typing: "Typing...",
        noOtherRooms: "No other rooms available.",
        importSuccess: "Data restored successfully.",
        importError: "Invalid backup file.",
        inviteAI: "+ Invite AI",
        inviteModalTitle: "Invite AI (Multi-Model)",
        participatingAIs: "AIs:",
        inviteSelectDesc: "Select AI models to participate (multiple selections will respond simultaneously).",
        inviteMinOne: "You must select at least one model.",
        am: "AM",
        pm: "PM",
        noMessagesYet: "Start a conversation.",
        participants: "AIs",
        close: "Close",
        roleBtn: "Role",
        roleModalTitle: "Assign Roles",
        roleTargetLabel: "Target AI (click to insert @name into the input)",
        roleListTitle: "Assigned Roles",
        roleNone: "No role assigned",
        roleInputPlaceholder: "e.g. @Claude You are a Japanese chef from now on. Answer only from a Japanese cooking perspective.",
        roleSave: "Save Role",
        roleEdit: "Edit",
        roleDelete: "Delete",
        roleNeedTag: "Tag the AI with @name or pick it in the grid above.",
        roleNeedText: "Please enter the role description.",
        roleConfirmDelete: "Delete this AI's assigned role?"
    }
};

let state = {
    theme: 'light',
    lang: 'kr',
    sidebarWidth: 280,
    keys: { gemini: '', openai: '', claude: '', grok: '', groq: '' },
    rooms: [],
    activeRoomId: null
};

let isSending = false;
const STORAGE_KEY = 'Atalk_Data_v1';
// UI에서 선택 가능한 AI 목록 (Grok/Llama는 현재 데모 응답으로만 동작)
const SUPPORTED_AIS = ['Gemini', 'ChatGPT', 'Claude', 'Grok', 'Llama'];
// @태그 인식용 이름/별칭 (공백이 포함된 이름도 가장 긴 이름부터 매칭하여 정확히 인식)
const AI_NAMES = {
    Gemini: ['Gemini', 'Google Gemini', '제미나이', '제미니'],
    ChatGPT: ['ChatGPT', 'GPT', 'OpenAI', '챗GPT', '챗지피티', '지피티'],
    Claude: ['Claude', 'Anthropic', '클로드'],
    Grok: ['Grok', 'xAI Grok', 'xAI', '그록'],
    Llama: ['Llama', 'Meta AI', 'Meta', '라마']
};
const MODELS = {
    Gemini: 'gemini-3.5-flash-lite',
    ChatGPT: 'gpt-4o-mini',
    Claude: 'claude-haiku-4-5',
    Grok: 'grok-3-latest',                  // xAI (OpenAI 호환 API)
    Llama: 'openai/gpt-oss-120b'            // Groq 경유 모델 (OpenAI 호환 API)
};
const SIDEBAR_DEFAULT_WIDTH = 280;
const SIDEBAR_MIN_WIDTH = 200;
const SIDEBAR_MAX_WIDTH = 520;
let currentEditRoomId = null;
let currentForwardMessage = null;

function generateId() {
    return 'id_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
}

function loadState() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            state = { ...state, ...parsed, keys: { ...state.keys, ...(parsed.keys || {}) } };
        } catch (e) {
            console.error("Failed to parse state", e);
        }
    }
    if (!Array.isArray(state.rooms) || state.rooms.length === 0) {
        state.rooms = [
            {
                id: generateId(),
                emoji: '💡',
                name: '자유 잡담방 / General Chat',
                model: 'Gemini',
                models: ['Gemini', 'Claude'],
                systemPrompt: '너는 사용자의 일상적인 대화와 가벼운 질문에 친절하게 답변하는 다재다능한 AI 조수야.',
                messages: [
                    { id: generateId(), role: 'ai', model: 'Gemini', text: '안녕하세요! 저는 Gemini예요 ✨ 이 방에는 Claude도 함께 참여하고 있어서, 질문을 하시면 두 AI가 차례로 답해 드려요. 편하게 말을 걸어 보세요!', timestamp: Date.now() },
                    { id: generateId(), role: 'ai', model: 'Claude', text: '안녕하세요, Claude입니다. Gemini와 함께 도와드릴게요. 궁금한 점이나 고민을 자유롭게 적어 주세요.', timestamp: Date.now() + 1 }
                ]
            },
            {
                id: generateId(),
                emoji: '🔍',
                name: '아이디어 검증방 / Idea Lab',
                model: 'Claude',
                models: ['Claude'],
                systemPrompt: '너는 냉철하고 분석적인 시니어 기획자야. 사용자의 아이디어를 비판적으로 검토하고 개선점을 제안해줘.',
                messages: [
                    { id: generateId(), role: 'ai', model: 'Claude', text: '아이디어 검증방에 오신 걸 환영해요! 떠오른 아이디어를 적어 주시면 장점과 보완할 점을 차근차근 짚어 드릴게요.', timestamp: Date.now() }
                ]
            }
        ];
    }

    normalizeRooms();
}

/* 저장 데이터 정규화: 손상/구버전 데이터(text가 없는 메시지 등) 때문에 렌더링이 중단되지 않게 한다 */
function normalizeRooms() {
    if (!Array.isArray(state.rooms)) state.rooms = [];
    state.rooms = state.rooms.filter(r => r && typeof r === 'object');
    state.rooms.forEach(room => {
        if (!room.id) room.id = generateId();
        if (typeof room.emoji !== 'string' || !room.emoji) room.emoji = '💡';
        if (typeof room.name !== 'string') room.name = '새 대화방';
        if (typeof room.systemPrompt !== 'string') room.systemPrompt = '';
        if (!SUPPORTED_AIS.includes(room.model)) room.model = (Array.isArray(room.models) && SUPPORTED_AIS.includes(room.models[0])) ? room.models[0] : 'Gemini';
        // 마이그레이션: models 배열이 없거나 비어 있으면 자동 생성
        if (!Array.isArray(room.models) || room.models.length === 0) {
            room.models = [room.model];
        }
        // 방별 AI 역할 배정 맵 { "Claude": "...", "Gemini": "..." }
        if (!room.rolePrompts || typeof room.rolePrompts !== 'object' || Array.isArray(room.rolePrompts)) room.rolePrompts = {};
        Object.keys(room.rolePrompts).forEach(k => {
            if (typeof room.rolePrompts[k] !== 'string' || !room.rolePrompts[k].trim()) delete room.rolePrompts[k];
        });
        if (!Array.isArray(room.messages)) room.messages = [];
        room.messages = room.messages.filter(m => m && typeof m === 'object');
        room.messages.forEach(m => {
            if (!m.id) m.id = generateId();
            if (m.role !== 'user' && m.role !== 'ai') m.role = 'ai';
            if (typeof m.text !== 'string' || !m.text) m.text = '(빈 응답)';
            if (!m.timestamp) m.timestamp = Date.now();
        });
    });
    if (!state.rooms.some(r => r.id === state.activeRoomId)) {
        state.activeRoomId = state.rooms.length > 0 ? state.rooms[0].id : null;
    }
}

function saveState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        console.error("Failed to save state", e);
    }
}

function t(key) {
    return i18n[state.lang][key] || key;
}

function escapeHTML(str) {
    if (typeof str !== 'string') str = String(str ?? '');
    return str.replace(/[&<>'"]/g, tag => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[tag] || tag));
}

function highlightMatch(text, query) {
    const safeText = escapeHTML(text);
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${safeQuery})`, 'gi');
    return safeText.replace(regex, '<mark>$1</mark>');
}

/* 카카오톡 스타일 오전/오후 HH:MM 포맷 */
function formatDate(ts) {
    const d = new Date(ts);
    const hours = d.getHours();
    const minutes = d.getMinutes().toString().padStart(2, '0');
    const period = hours < 12 ? t('am') : t('pm');
    const hour12 = hours % 12 === 0 ? 12 : hours % 12;
    return `${period} ${hour12}:${minutes}`;
}

/* 화면 표시용 본문: AI 답변 맨 앞의 '[Claude]:' 같은 대괄호 이름 접두어만 제거 (저장 데이터는 그대로) */
function getDisplayText(msg) {
    const raw = String(msg && msg.text != null ? msg.text : '');
    if (!msg || msg.role !== 'ai') return raw;
    const cleaned = raw.replace(/^\s*\[[^\]\n]{1,30}\]\s*:\s*/, '');
    return cleaned.trim() ? cleaned : raw;
}

/* =========================================================================
   @AI 태그 파싱 / 참여 AI 미니 격자 / 시스템 프롬프트 조립
========================================================================= */
function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getRoomModels(room) {
    return (room.models && room.models.length > 0) ? room.models : [room.model];
}

// 이름이 긴 것부터 매칭 (예: 'Meta AI'가 'Meta'보다 먼저 인식되어 공백 포함 이름도 정확히 파싱)
const TAG_ENTRIES = (() => {
    const list = [];
    Object.entries(AI_NAMES).forEach(([model, names]) => names.forEach(name => list.push({ model, name })));
    list.sort((a, b) => b.name.length - a.name.length);
    return list;
})();
const TAG_REGEX_SRC = '@(' + TAG_ENTRIES.map(e => escapeRegExp(e.name)).join('|') + ')(?![A-Za-z0-9_])[ \\t]?';

/* 입력 텍스트에서 @AI이름 태그를 추출하고, 태그를 제거한 본문을 반환 */
function parseAiTags(text) {
    const re = new RegExp(TAG_REGEX_SRC, 'gi');
    const models = [];
    const cleaned = String(text || '').replace(re, (match, name) => {
        const lower = name.toLowerCase();
        const entry = TAG_ENTRIES.find(e => e.name.toLowerCase() === lower);
        if (entry && !models.includes(entry.model)) models.push(entry.model);
        return '';
    }).trim();
    return { models, text: cleaned };
}

function modelTagRegex(model) {
    const names = (AI_NAMES[model] || [model]).slice().sort((a, b) => b.length - a.length).map(escapeRegExp).join('|');
    return new RegExp('@(' + names + ')(?![A-Za-z0-9_])[ \\t]?', 'gi');
}

/* 격자 버튼 토글: 입력창 맨 앞에 @이름 삽입 / 이미 있으면 제거 */
function toggleTagInInput(inputEl, model) {
    if (!inputEl) return;
    const val = inputEl.value;
    if (parseAiTags(val).models.includes(model)) {
        inputEl.value = val.replace(modelTagRegex(model), '');
    } else {
        inputEl.value = `@${model} ` + val;
    }
    inputEl.dispatchEvent(new Event('input'));
    inputEl.focus();
}

function syncAiGrid(gridEl, inputEl) {
    if (!gridEl || !inputEl) return;
    const tags = parseAiTags(inputEl.value).models;
    gridEl.querySelectorAll('.ai-grid-btn').forEach(btn => {
        btn.classList.toggle('active', tags.includes(btn.dataset.model));
    });
}

/* 방에 초대된 AI를 2행 3열 미니 격자 버튼으로 렌더링 (최대 6개) */
function buildAiGrid(gridEl, room, inputEl, showKeyHint) {
    if (!gridEl) return;
    gridEl.innerHTML = '';
    getRoomModels(room).slice(0, 6).forEach((model, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ai-grid-btn';
        btn.dataset.model = model;
        btn.title = showKeyHint ? `@${model}  (Alt+${i + 1})` : `@${model}`;
        btn.innerHTML = `<span class="ai-grid-icon">${getModelAvatarIcon(model)}</span>`
            + `<span class="ai-grid-name">${escapeHTML(model)}</span>`
            + (showKeyHint ? `<span class="ai-grid-key">${i + 1}</span>` : '');
        btn.onclick = () => toggleTagInInput(inputEl, model);
        gridEl.appendChild(btn);
    });
    syncAiGrid(gridEl, inputEl);
}

/* API 호출용 시스템 프롬프트: 지정 역할(최우선) + 정체성 명시 + 방 시스템 프롬프트 */
/* 이름 정규화: 'ChatGPT' / 'chatgpt' / 'openai' / 'GPT' 등 어떤 표기든 같은 AI로 취급 */
function canonicalModelName(name) {
    const lower = String(name || '').trim().toLowerCase();
    const entry = TAG_ENTRIES.find(e => e.name.toLowerCase() === lower);
    return entry ? entry.model : String(name || '').trim();
}

/* room.rolePrompts에서 해당 AI의 역할 조회 (정확한 키 우선, 없으면 정규화된 다중 키 조회) */
function getAssignedRole(room, modelName) {
    const map = room && room.rolePrompts;
    if (!map || typeof map !== 'object') return '';
    if (typeof map[modelName] === 'string' && map[modelName].trim()) return map[modelName].trim();
    const target = canonicalModelName(modelName);
    for (const key of Object.keys(map)) {
        if (canonicalModelName(key) === target && typeof map[key] === 'string' && map[key].trim()) {
            return map[key].trim();
        }
    }
    return '';
}

function buildSystemPrompt(room, modelName) {
    const parts = [];
    const assignedRole = getAssignedRole(room, modelName);
    if (assignedRole) {
        parts.push(`당신은 반드시 '${assignedRole}' 페르소나와 전문 분야 관점만으로 답변해야 합니다. 다른 국가나 다른 분야의 일반적인 답변은 절대 하지 마세요.`);
        parts.push(`답변하기 전 반드시 아래 [당신의 지정 역할]을 먼저 확인하고, 모든 질문에 대해 오직 그 역할의 관점과 전문성으로만 대답하세요. 불필요한 칭찬이나 서두 감탄사는 생략하고 핵심만 답변하세요.\n[당신의 지정 역할]: ${assignedRole}`);
    }
    parts.push(`당신은 지금 멀티 AI 채팅방에 참여한 '${modelName}'입니다. 대화 내역의 [AI이름]: 표시는 해당 AI의 발언이므로 절대 다른 AI의 발언을 본인의 것으로 착각하지 마세요.`);
    if (room.systemPrompt) parts.push(room.systemPrompt);
    return parts.join('\n\n');
}

function getModelAvatarIcon(modelName) {
    if (modelName === 'Gemini') return '✨';
    if (modelName === 'ChatGPT') return '🟢';
    if (modelName === 'Claude') return '🟠';
    if (modelName === 'Grok') return '⚡';
    if (modelName === 'Llama') return '🦙';
    return '🤖';
}

/* =========================================================================
   Draggable Sidebar Resizer (스플릿 리사이저)
========================================================================= */
function applySidebarWidth(width) {
    const sidebar = document.getElementById('sidebarPanel');
    if (!sidebar) return;
    const clamped = Math.max(SIDEBAR_MIN_WIDTH, Math.min(SIDEBAR_MAX_WIDTH, Number(width) || SIDEBAR_DEFAULT_WIDTH));
    state.sidebarWidth = clamped;
    sidebar.style.width = clamped + 'px';
}

function initSidebarResizer() {
    const sidebar = document.getElementById('sidebarPanel');
    const resizer = document.getElementById('sidebarResizer');
    if (!sidebar || !resizer) return;

    applySidebarWidth(state.sidebarWidth || SIDEBAR_DEFAULT_WIDTH);

    let isResizing = false;
    let startX = 0;
    let startWidth = SIDEBAR_DEFAULT_WIDTH;

    resizer.addEventListener('mousedown', (e) => {
        if (window.innerWidth <= 768) return;
        e.preventDefault();
        isResizing = true;
        startX = e.clientX;
        startWidth = sidebar.getBoundingClientRect().width;
        resizer.classList.add('active');
        document.body.classList.add('resizing-sidebar');
    });

    window.addEventListener('mousemove', (e) => {
        if (!isResizing) return;
        const deltaX = e.clientX - startX;
        const nextWidth = Math.max(SIDEBAR_MIN_WIDTH, Math.min(SIDEBAR_MAX_WIDTH, startWidth + deltaX));
        sidebar.style.width = nextWidth + 'px';
        state.sidebarWidth = Math.round(nextWidth);
    });

    window.addEventListener('mouseup', () => {
        if (!isResizing) return;
        isResizing = false;
        resizer.classList.remove('active');
        document.body.classList.remove('resizing-sidebar');
        saveState();
    });

    resizer.addEventListener('dblclick', (e) => {
        if (window.innerWidth <= 768) return;
        e.preventDefault();
        applySidebarWidth(SIDEBAR_DEFAULT_WIDTH);
        saveState();
    });
}

function updateLanguageUI() {
    document.documentElement.lang = state.lang === 'kr' ? 'ko' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key === 'apiSettingsDesc') {
            el.innerHTML = t(key);
        } else {
            el.innerText = t(key);
        }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
    });

    const railLangLabel = document.getElementById('railLangLabel');
    if (railLangLabel) {
        railLangLabel.innerText = t('langToggle');
    }
}

function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', state.theme);
    saveState();
}

function toggleLang() {
    state.lang = state.lang === 'kr' ? 'en' : 'kr';
    updateLanguageUI();
    renderSidebarRooms();
    if (state.activeRoomId) renderChatArea();
    saveState();
}

/* 모바일 화면 전환 제어 (768px 이하) */
function openMobileChatView() {
    if (window.innerWidth <= 768) {
        document.body.classList.add('mobile-chat-open');
    }
}

function closeMobileChatView() {
    document.body.classList.remove('mobile-chat-open');
}

function renderSidebarRooms() {
    const container = document.getElementById('roomList');
    container.innerHTML = '';
    state.rooms.forEach(room => {
        const div = document.createElement('div');
        div.className = `room-item ${room.id === state.activeRoomId ? 'active' : ''}`;
        div.onclick = () => selectRoom(room.id, true);

        const activeModels = (room.models && room.models.length > 0) ? room.models : [room.model];
        const modelBadge = activeModels.length > 1
            ? `${activeModels[0]} +${activeModels.length - 1}`
            : activeModels[0];

        const participantCount = activeModels.length + 1; // AI 모델 수 + 나
        const lastMsg = room.messages && room.messages.length > 0
            ? getDisplayText(room.messages[room.messages.length - 1]).replace(/\n/g, ' ')
            : (room.systemPrompt || t('noMessagesYet'));

        div.innerHTML = `
            <div class="room-avatar">${room.emoji}</div>
            <div class="room-info">
                <div class="room-top-row">
                    <div class="room-name">${escapeHTML(room.name)}</div>
                    <span class="room-count-badge">${participantCount}</span>
                </div>
                <div class="room-bottom-row">
                    <div class="room-preview">${escapeHTML(lastMsg)}</div>
                    <span class="room-model-pill">${escapeHTML(modelBadge)}</span>
                </div>
            </div>
        `;
        // 마우스를 올리면 나타나는 휴지통(삭제) 버튼
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'room-delete-btn';
        delBtn.title = t('deleteRoom');
        delBtn.textContent = '🗑';
        delBtn.onclick = (e) => {
            e.stopPropagation();
            deleteRoomById(room.id);
        };
        const topRow = div.querySelector('.room-top-row');
        if (topRow) topRow.appendChild(delBtn);

        // [역할] 배지 버튼: 방별 AI 역할 배정 모달 열기
        const roleCount = activeModels.filter(m => room.rolePrompts && room.rolePrompts[m]).length;
        const roleBtn = document.createElement('button');
        roleBtn.type = 'button';
        roleBtn.className = 'room-role-btn' + (roleCount > 0 ? ' has-role' : '');
        roleBtn.title = t('roleModalTitle');
        roleBtn.textContent = roleCount > 0 ? `🎭 ${t('roleBtn')} ${roleCount}` : `🎭 ${t('roleBtn')}`;
        roleBtn.onclick = (e) => {
            e.stopPropagation();
            openRoleModal(room.id);
        };
        const bottomRow = div.querySelector('.room-bottom-row');
        if (bottomRow) bottomRow.appendChild(roleBtn);

        container.appendChild(div);
    });
}

function selectRoom(roomId, isUserAction = false) {
    if (isSending) return;
    state.activeRoomId = roomId;
    saveState();
    renderSidebarRooms();
    renderChatArea();

    if (isUserAction) {
        openMobileChatView();
    }
}

function renderChatArea() {
    const chatArea = document.getElementById('chatArea');
    const room = state.rooms.find(r => r.id === state.activeRoomId);

    if (!room) {
        chatArea.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">A톡</div>
                <h2>${t('emptyStateTitle')}</h2>
                <p>${t('emptyStateDesc')}</p>
            </div>
        `;
        return;
    }

    const activeModels = room.models && room.models.length > 0 ? room.models : [room.model];
    const modelsText = `${t('participatingAIs')} ${activeModels.join(', ')}`;

    chatArea.innerHTML = `
        <div class="chat-header">
            <div class="chat-header-left">
                <button type="button" class="btn-back-mobile" id="btnMobileBack" title="뒤로가기">←</button>
                <div class="chat-header-avatar">${room.emoji}</div>
                <div class="chat-header-info">
                    <div class="chat-header-title">${escapeHTML(room.name)}</div>
                    <div class="chat-header-desc" title="${escapeHTML(room.systemPrompt)}">
                        ${modelsText} · ${escapeHTML(room.systemPrompt)}
                    </div>
                </div>
            </div>
            <div class="ai-grid-wrap">
                <span class="ai-grid-label">[${t('participants')}]</span>
                <div class="ai-grid" id="aiGrid"></div>
            </div>
            <div class="chat-header-actions">
                <button type="button" id="btnInviteAI" class="hdr-btn hdr-btn-invite">${t('inviteAI')}</button>
                <button type="button" id="btnRoomSettings" class="hdr-btn">${t('roomSettings')}</button>
                <button type="button" id="btnClearChat" class="hdr-btn hdr-btn-danger">${t('clearChat')}</button>
                <button type="button" id="btnDeleteRoomHdr" class="hdr-btn hdr-btn-danger">${t('deleteRoom')}</button>
            </div>
        </div>
        <div class="chat-messages" id="chatMessages"></div>
        <div class="chat-input-container">
            <div class="chat-input-wrapper">
                <textarea id="chatInput" placeholder="${t('inputPlaceholder')}" rows="1"></textarea>
                <button type="button" class="send-btn" id="btnSend">${t('sendBtn')}</button>
            </div>
        </div>
    `;

    document.getElementById('btnMobileBack').onclick = closeMobileChatView;
    document.getElementById('btnInviteAI').onclick = openInviteModal;
    document.getElementById('btnRoomSettings').onclick = () => openRoomModal(room.id);
    document.getElementById('btnClearChat').onclick = () => clearChatHistory();
    document.getElementById('btnDeleteRoomHdr').onclick = () => deleteRoomById(room.id);

    const chatInput = document.getElementById('chatInput');
    const btnSend = document.getElementById('btnSend');

    let isComposing = false;
    chatInput.addEventListener('compositionstart', () => { isComposing = true; });
    chatInput.addEventListener('compositionend', () => { isComposing = false; });

    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            if (e.isComposing || isComposing || e.keyCode === 229) {
                e.preventDefault();
                if (isSending) return;
                setTimeout(() => handleSend(), 0);
                return;
            }
            e.preventDefault();
            if (isSending) return;
            handleSend();
        }
    });

    chatInput.addEventListener('input', function() {
        this.style.height = '36px';
        this.style.height = Math.min(this.scrollHeight, 120) + 'px';
        if (this.value.trim() === '') this.style.height = '36px';
    });

    btnSend.onclick = () => {
        if (isSending) return;
        handleSend();
    };

    // 참여 AI 미니 격자: 입력창의 @태그와 항상 동기화 (직접 타이핑/삭제해도 하이라이트 반영)
    const aiGridEl = document.getElementById('aiGrid');
    buildAiGrid(aiGridEl, room, chatInput, true);
    chatInput.addEventListener('input', () => syncAiGrid(aiGridEl, chatInput));

    renderMessages();
}

function renderMessages() {
    const container = document.getElementById('chatMessages');
    if (!container) return;
    const room = state.rooms.find(r => r.id === state.activeRoomId);
    if (!room) return;

    container.innerHTML = '';
    room.messages.forEach(msg => {
        const div = document.createElement('div');
        div.className = `message-wrapper ${msg.role}`;
        div.id = `msg_${msg.id}`;

        // 말풍선 클릭 시 모바일/데스크톱 도구 토글 지원
        div.onclick = (e) => {
            if (e.target.closest('button')) return;
            div.classList.toggle('tools-open');
        };

        const sideMetaHTML = `
            <div class="bubble-side-meta">
                <div class="message-tools">
                    <button type="button" class="tool-btn" onclick="copyText('${msg.id}')">${t('copy')}</button>
                    <button type="button" class="tool-btn" onclick="openForwardModal('${msg.id}')">${t('forward')}</button>
                </div>
                <span class="message-time">${formatDate(msg.timestamp)}</span>
            </div>
        `;

        if (msg.role === 'user') {
            const toLabel = (Array.isArray(msg.to) && msg.to.length > 0)
                ? `<span class="msg-to-label">[To: ${escapeHTML(msg.to.join(', '))}]</span>`
                : '';
            div.innerHTML = `
                <div class="bubble-row">
                    <div class="message-bubble">${toLabel}${escapeHTML(msg.text)}</div>
                    ${sideMetaHTML}
                </div>
            `;
        } else {
            const mName = msg.model || room.model;
            const avatarIcon = getModelAvatarIcon(mName);
            div.innerHTML = `
                <div class="ai-profile-avatar">${avatarIcon}</div>
                <div class="ai-msg-col">
                    <div class="ai-sender-name">${escapeHTML(mName)}</div>
                    <div class="bubble-row">
                        <div class="message-bubble">${escapeHTML(getDisplayText(msg))}</div>
                        ${sideMetaHTML}
                    </div>
                </div>
            `;
        }

        container.appendChild(div);
    });
    container.scrollTop = container.scrollHeight;
}

async function handleSend(forcedText = null) {
    if (isSending) return;

    const inputEl = document.getElementById('chatInput');
    const rawText = typeof forcedText === 'string' ? forcedText : (inputEl ? inputEl.value.trim() : '');
    let actualText = rawText;
    let taggedModels = [];
    if (typeof forcedText !== 'string') {
        // 입력창의 @AI이름 태그를 파싱하고, 전송 본문에서는 태그를 제거
        const parsed = parseAiTags(rawText);
        taggedModels = parsed.models;
        actualText = parsed.text;
    }
    if (!actualText) return;

    isSending = true;
    try {
        const room = state.rooms.find(r => r.id === state.activeRoomId);
        if (!room) return;

        // 호출 대상: 태그된 AI만(방에 초대된 AI 한정) / 태그가 없으면 방의 AI 전원
        const roomModels = getRoomModels(room);
        const tagged = roomModels.filter(m => taggedModels.includes(m));
        const targetModels = tagged.length > 0 ? tagged : roomModels;

        if (typeof forcedText !== 'string' && inputEl) {
            inputEl.value = '';
            inputEl.style.height = '36px';
            syncAiGrid(document.getElementById('aiGrid'), inputEl);
        }

        const userMsg = { id: generateId(), role: 'user', text: actualText, timestamp: Date.now() };
        if (tagged.length > 0) userMsg.to = tagged.slice();
        room.messages.push(userMsg);
        saveState();
        renderMessages();
        renderSidebarRooms();

        const btnSend = document.getElementById('btnSend');
        if (btnSend) btnSend.disabled = true;

        // 동시 호출: 각 AI의 '입력 중...' 말풍선을 병렬로 띄우고, 응답이 오는 대로 반영
        const loaders = new Set();
        const refreshWithLoaders = () => {
            renderMessages();
            const container = document.getElementById('chatMessages');
            if (container) {
                loaders.forEach(d => container.appendChild(d));
                container.scrollTop = container.scrollHeight;
            }
        };

        const askModel = async (targetModel) => {
            const container = document.getElementById('chatMessages');
            const avatarIcon = getModelAvatarIcon(targetModel);

            let loadDiv = null;
            if (container) {
                loadDiv = document.createElement('div');
                loadDiv.className = 'message-wrapper ai loading-msg';
                loadDiv.innerHTML = `
                    <div class="ai-profile-avatar">${avatarIcon}</div>
                    <div class="ai-msg-col">
                        <div class="ai-sender-name">${escapeHTML(targetModel)}</div>
                        <div class="bubble-row">
                            <div class="message-bubble loading-indicator">${t('typing')}</div>
                        </div>
                    </div>
                `;
                container.appendChild(loadDiv);
                container.scrollTop = container.scrollHeight;
                loaders.add(loadDiv);
            }

            try {
                let aiResponseText = '';
                let isNotice = false;
                const keyMap = { Gemini: 'gemini', ChatGPT: 'openai', Claude: 'claude', Grok: 'grok', Llama: 'groq' };
                const key = state.keys[keyMap[targetModel]];

                if (!key && (targetModel === 'Grok' || targetModel === 'Llama')) {
                    // Grok/Llama(Groq)는 실연동 전용: 키가 없으면 데모 대신 안내 말풍선
                    isNotice = true;
                    aiResponseText = `⚙️ API 설정에서 ${targetModel === 'Grok' ? 'Grok' : 'Groq'} 키를 먼저 입력해주세요`;
                } else if (!key) {
                    await new Promise(r => setTimeout(r, 800));
                    const snippet = actualText.length > 30 ? actualText.substring(0, 30) + '...' : actualText;
                    aiResponseText = t('mockReply')(targetModel, snippet);
                } else {
                    aiResponseText = await callRealAPI(room, key, targetModel);
                }

                // 어떤 모델이든 빈 응답은 말풍선으로 만들지 않고 원인 메시지로 대체
                if (typeof aiResponseText !== 'string' || !aiResponseText.trim()) {
                    throw new Error(`${targetModel}가 빈 응답을 반환했습니다.`);
                }

                const aiMsg = { id: generateId(), role: 'ai', model: targetModel, text: aiResponseText, timestamp: Date.now() };
                if (isNotice) aiMsg.notice = true; // 안내 말풍선은 다른 AI에게 맥락으로 전달하지 않는다
                room.messages.push(aiMsg);
            } catch (e) {
                room.messages.push({ id: generateId(), role: 'ai', model: targetModel, text: `[Error] ${e.message}`, timestamp: Date.now() });
            } finally {
                if (loadDiv) {
                    loaders.delete(loadDiv);
                    if (loadDiv.parentNode) loadDiv.parentNode.removeChild(loadDiv);
                }
                saveState();
                refreshWithLoaders();
                renderSidebarRooms();
            }
        };

        // askModel은 내부에서 모든 오류를 처리하므로 reject되지 않는다
        await Promise.all(targetModels.map(askModel));
    } finally {
        // 어떤 오류가 나도 전송 잠금은 반드시 해제
        isSending = false;
        const btnSendEl = document.getElementById('btnSend');
        if (btnSendEl) btnSendEl.disabled = false;
        const inputNow = document.getElementById('chatInput');
        if (inputNow) inputNow.focus();
    }
}

/* 그룹채팅 역할 매핑:
   호출 대상 AI 본인의 이전 답변만 assistant, 사용자 및 다른 AI 답변은 user([모델명]: 라벨).
   연속된 같은 역할은 병합하며, 마지막 메시지는 항상 user로 끝난다. */
function buildChatMessages(room, targetModel) {
    const out = [];
    room.messages.forEach(m => {
        if (m.notice) return; // 키 안내 같은 시스템 안내 말풍선은 제외
        const sender = m.role === 'ai' ? (m.model || room.model) : null;
        const isOwn = sender === targetModel;
        const role = isOwn ? 'assistant' : 'user';
        // API 전송용: AI가 쓴 이전 메시지에는 항상 [모델명]: 태그를 붙인다 (화면 렌더링 텍스트는 별개)
        const text = sender ? `[${sender}]: ${getDisplayText(m)}` : m.text;

        const last = out[out.length - 1];
        if (last && last.role === role) {
            last.content += `\n\n${text}`;
        } else {
            out.push({ role, content: text });
        }
    });

    if (out.length > 0 && out[0].role === 'assistant') {
        out.unshift({ role: 'user', content: '(대화 시작)' });
    }
    if (out.length === 0 || out[out.length - 1].role === 'assistant') {
        out.push({ role: 'user', content: '(이어서 답변해 주세요)' });
    }
    return out;
}

async function callRealAPI(room, key, targetModel) {
    const chatMessages = buildChatMessages(room, targetModel);
    const sysPrompt = buildSystemPrompt(room, targetModel);

    if (targetModel === 'Gemini') {
        const contents = chatMessages.map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }]
        }));

        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODELS.Gemini}:generateContent`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
            body: JSON.stringify({
                systemInstruction: { parts: [{ text: sysPrompt }] },
                contents
            })
        });
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(`Gemini API Error: ${errData.error?.message || res.status}`);
        }
        const data = await res.json();
        return data.candidates[0].content.parts.map(p => p.text || '').join('');
    }
    else if (targetModel === 'ChatGPT') {
        const messages = [{ role: 'system', content: sysPrompt }, ...chatMessages];

        const res = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
            body: JSON.stringify({ model: MODELS.ChatGPT, messages })
        });
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(`OpenAI API Error: ${errData.error?.message || res.status}`);
        }
        const data = await res.json();
        return data.choices[0].message.content;
    }
    else if (targetModel === 'Claude') {
        const messages = chatMessages;

        const res = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': key,
                'anthropic-version': '2023-06-01',
                'anthropic-dangerous-direct-browser-access': 'true'
            },
            body: JSON.stringify({
                model: MODELS.Claude,
                system: sysPrompt,
                max_tokens: 4096,
                messages
            })
        });
        if (!res.ok) {
            const raw = await res.text().catch(() => '');
            let detail = '';
            try {
                const errData = JSON.parse(raw);
                detail = errData.error?.message || '';
            } catch (_) {
                detail = raw.slice(0, 200);
            }
            throw new Error(`Anthropic API Error (HTTP ${res.status}, model: ${MODELS.Claude}): ${detail || res.statusText || '알 수 없는 오류'}`);
        }
        const data = await res.json().catch(() => null);
        if (!data || !Array.isArray(data.content)) {
            throw new Error('Anthropic 응답 형식이 올바르지 않습니다 (content 배열 없음).');
        }
        const text = data.content
            .filter(b => b && b.type === 'text' && typeof b.text === 'string')
            .map(b => b.text)
            .join('')
            .trim();
        if (!text) {
            const reason = data.stop_reason ? `stop_reason: ${data.stop_reason}` : 'stop_reason 없음';
            throw new Error(`Claude가 빈 응답을 반환했습니다 (${reason}, model: ${MODELS.Claude}).`);
        }
        return text;
    }
    else if (targetModel === 'Grok') {
        return callOpenAICompatible({
            label: 'xAI Grok',
            url: 'https://api.x.ai/v1/chat/completions',
            key,
            model: MODELS.Grok,
            messages: [{ role: 'system', content: sysPrompt }, ...chatMessages]
        });
    }
    else if (targetModel === 'Llama') {
        return callOpenAICompatible({
            label: 'Groq (Llama)',
            url: 'https://api.groq.com/openai/v1/chat/completions',
            key,
            model: MODELS.Llama,
            messages: [{ role: 'system', content: sysPrompt }, ...chatMessages]
        });
    }
    return "Model not supported.";
}

/* OpenAI 호환 Chat Completions 공통 호출 (xAI Grok, Groq 경유 Llama) */
async function callOpenAICompatible({ label, url, key, model, messages }) {
    let res;
    try {
        res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
            body: JSON.stringify({ model, messages })
        });
    } catch (e) {
        throw new Error(`${label} 연결 실패: 네트워크 또는 브라우저 CORS 차단일 수 있습니다 (${e.message}).`);
    }

    if (!res.ok) {
        const raw = await res.text().catch(() => '');
        let detail = '';
        try {
            const errData = JSON.parse(raw);
            detail = (errData.error && (errData.error.message || errData.error)) || errData.message || '';
            if (typeof detail !== 'string') detail = JSON.stringify(detail);
        } catch (_) {
            detail = raw.slice(0, 200);
        }
        throw new Error(`${label} API Error (HTTP ${res.status}, model: ${model}): ${detail || res.statusText || '알 수 없는 오류'}`);
    }

    const data = await res.json().catch(() => null);
    const content = data && data.choices && data.choices[0] && data.choices[0].message
        ? data.choices[0].message.content : null;
    const text = Array.isArray(content)
        ? content.map(c => (c && c.text) || '').join('')
        : (typeof content === 'string' ? content : '');
    if (!text.trim()) {
        const reason = data && data.choices && data.choices[0] && data.choices[0].finish_reason;
        throw new Error(`${label}가 빈 응답을 반환했습니다 (finish_reason: ${reason || '없음'}, model: ${model}).`);
    }
    return text;
}

/* =========================================================================
   Global Search Engine
========================================================================= */
function runGlobalSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const roomList = document.getElementById('roomList');
    const btnClear = document.getElementById('btnClearSearch');

    if (!searchInput || !searchResults || !roomList) return;

    const rawQuery = searchInput.value.trim();
    const q = rawQuery.toLowerCase();

    if (!q) {
        searchResults.style.display = 'none';
        roomList.style.display = 'block';
        searchResults.innerHTML = '';
        if (btnClear) btnClear.style.display = 'none';
        return;
    }

    if (btnClear) btnClear.style.display = 'block';
    roomList.style.display = 'none';

    let html = '';
    let matchCount = 0;

    state.rooms.forEach(room => {
        const rName = room.name || '';
        const rPrompt = room.systemPrompt || '';
        if (rName.toLowerCase().includes(q) || rPrompt.toLowerCase().includes(q)) {
            html += `
                <div class="search-result-item" onclick="jumpToMessage('${room.id}', '')">
                    <div class="search-result-title">${room.emoji} ${highlightMatch(rName, rawQuery)}</div>
                    <div class="search-result-meta">방 제목 / 설정 주제 일치</div>
                    <div class="search-result-text">${highlightMatch(rPrompt.slice(0, 60), rawQuery)}</div>
                </div>
            `;
            matchCount++;
        }

        (room.messages || []).forEach(msg => {
            const text = msg.text || '';
            const idx = text.toLowerCase().indexOf(q);
            if (idx !== -1) {
                const start = Math.max(0, idx - 18);
                const end = Math.min(text.length, idx + rawQuery.length + 28);
                const snippet = (start > 0 ? '...' : '') + text.slice(start, end) + (end < text.length ? '...' : '');
                const sender = msg.role === 'user' ? '나' : (msg.model || room.model);

                html += `
                    <div class="search-result-item" onclick="jumpToMessage('${room.id}', '${msg.id}')">
                        <div class="search-result-title">${room.emoji} ${escapeHTML(rName)}</div>
                        <div class="search-result-meta">${sender} · ${formatDate(msg.timestamp)}</div>
                        <div class="search-result-text">${highlightMatch(snippet, rawQuery)}</div>
                    </div>
                `;
                matchCount++;
            }
        });
    });

    if (matchCount === 0) {
        html = `<div style="padding:14px; font-size:12px; color:var(--text-muted); text-align:center;">${t('searchEmpty')}</div>`;
    }

    searchResults.innerHTML = html;
    searchResults.style.display = 'block';
}

window.jumpToMessage = function(roomId, msgId) {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const roomList = document.getElementById('roomList');
    const btnClear = document.getElementById('btnClearSearch');

    if (searchResults) searchResults.style.display = 'none';
    if (roomList) roomList.style.display = 'block';
    if (btnClear) btnClear.style.display = 'none';
    if (searchInput) searchInput.value = '';

    selectRoom(roomId, true);

    if (msgId) {
        setTimeout(() => {
            const el = document.getElementById(`msg_${msgId}`);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                el.classList.add('highlight-msg');
                setTimeout(() => el.classList.remove('highlight-msg'), 2200);
            }
        }, 120);
    }
};

/* =========================================================================
   Forwarding & Copy
========================================================================= */
window.copyText = (msgId) => {
    const room = state.rooms.find(r => r.id === state.activeRoomId);
    const msg = room.messages.find(m => m.id === msgId);
    navigator.clipboard.writeText(msg.text).then(() => alert(t('copied')));
};

window.openForwardModal = (msgId) => {
    const room = state.rooms.find(r => r.id === state.activeRoomId);
    currentForwardMessage = room.messages.find(m => m.id === msgId);

    const list = document.getElementById('forwardList');
    list.innerHTML = '';

    const otherRooms = state.rooms.filter(r => r.id !== state.activeRoomId);
    if (otherRooms.length === 0) {
        list.innerHTML = `<div style="font-size:12px; color:var(--text-muted); text-align:center;">${t('noOtherRooms')}</div>`;
    } else {
        otherRooms.forEach(or => {
            list.innerHTML += `
                <div class="forward-item">
                    <div style="font-size:14px; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
                        ${or.emoji} <b>${escapeHTML(or.name)}</b>
                    </div>
                    <div class="forward-actions">
                        <button type="button" class="btn-modal" onclick="executeForward('${or.id}', 'insert')">${t('insertQuote')}</button>
                        <button type="button" class="btn-primary" onclick="executeForward('${or.id}', 'send')">${t('sendImmediate')}</button>
                    </div>
                </div>
            `;
        });
    }
    document.getElementById('forwardModal').classList.add('active');
};

document.getElementById('closeForwardModal').onclick = () => document.getElementById('forwardModal').classList.remove('active');

window.executeForward = (targetRoomId, mode) => {
    document.getElementById('forwardModal').classList.remove('active');
    const sourceRoom = state.rooms.find(r => r.id === state.activeRoomId);
    const formattedText = t('forwardTemplate')(sourceRoom.name, currentForwardMessage.text);
    selectRoom(targetRoomId, true);

    setTimeout(() => {
        const inputEl = document.getElementById('chatInput');
        if (mode === 'insert') {
            inputEl.value = formattedText;
            inputEl.style.height = Math.min(inputEl.scrollHeight, 120) + 'px';
            inputEl.focus();
        } else if (mode === 'send') {
            handleSend(formattedText);
        }
    }, 50);
};

/* =========================================================================
   Modals & Room CRUD
========================================================================= */
document.querySelectorAll('.emoji-option').forEach(el => {
    el.onclick = () => {
        document.querySelectorAll('.emoji-option').forEach(e => e.classList.remove('selected'));
        el.classList.add('selected');
    };
});

function getSelectedEmoji() {
    const el = document.querySelector('.emoji-option.selected');
    return el ? el.innerText.trim() : '💡';
}

function setSelectedEmoji(emoji) {
    document.querySelectorAll('.emoji-option').forEach(el => {
        if (el.innerText === emoji) {
            document.querySelectorAll('.emoji-option').forEach(e => e.classList.remove('selected'));
            el.classList.add('selected');
        }
    });
}

function openInviteModal() {
    const room = state.rooms.find(r => r.id === state.activeRoomId);
    const models = room.models || [room.model];

    document.querySelectorAll('.ai-invite-cb').forEach(cb => {
        cb.checked = models.includes(cb.value);
    });
    document.getElementById('inviteModal').classList.add('active');
}

document.getElementById('closeInviteModal').onclick = () => document.getElementById('inviteModal').classList.remove('active');
document.getElementById('btnCancelInvite').onclick = () => document.getElementById('inviteModal').classList.remove('active');

document.getElementById('btnSaveInvite').onclick = () => {
    const selected = Array.from(document.querySelectorAll('.ai-invite-cb:checked')).map(cb => cb.value);
    if (selected.length === 0) {
        alert(t('inviteMinOne'));
        return;
    }
    const room = state.rooms.find(r => r.id === state.activeRoomId);
    room.models = selected;
    room.model = selected[0];
    saveState();
    renderChatArea();
    renderSidebarRooms();
    document.getElementById('inviteModal').classList.remove('active');
};

document.getElementById('btnCreateRoom').onclick = () => {
    currentEditRoomId = null;
    setSelectedEmoji('💡');
    document.getElementById('inputRoomName').value = '';
    document.getElementById('inputSystemPrompt').value = '';
    document.getElementById('inputRoomModel').value = 'Gemini';
    document.getElementById('btnDeleteRoom').style.display = 'none';
    document.getElementById('roomModalTitle').innerText = t('roomModalTitle');
    document.getElementById('roomModal').classList.add('active');
};

function openRoomModal(roomId) {
    currentEditRoomId = roomId;
    const room = state.rooms.find(r => r.id === roomId);
    document.getElementById('inputRoomName').value = room.name;
    document.getElementById('inputSystemPrompt').value = room.systemPrompt;
    document.getElementById('inputRoomModel').value = room.model;
    setSelectedEmoji(room.emoji);
    document.getElementById('btnDeleteRoom').style.display = 'block';
    document.getElementById('roomModalTitle').innerText = t('roomModalTitle');
    document.getElementById('roomModal').classList.add('active');
}

document.getElementById('closeRoomModal').onclick = () => document.getElementById('roomModal').classList.remove('active');
document.getElementById('btnCancelRoom').onclick = () => document.getElementById('roomModal').classList.remove('active');

document.getElementById('btnSaveRoom').onclick = () => {
    const name = document.getElementById('inputRoomName').value.trim() || '새 대화방';
    const systemPrompt = document.getElementById('inputSystemPrompt').value.trim() || '너는 도움이 되는 AI입니다.';
    const model = document.getElementById('inputRoomModel').value;
    const emoji = getSelectedEmoji();

    const editTarget = currentEditRoomId ? state.rooms.find(r => r.id === currentEditRoomId) : null;

    if (editTarget) {
        const room = editTarget;
        room.name = name;
        room.systemPrompt = systemPrompt;
        // 초대된 다중 AI 구성을 유지하고, 대표 모델이 바뀐 경우에만 해당 자리를 교체
        const prevModels = (room.models && room.models.length > 0) ? room.models : [room.model];
        const oldPrimary = room.model;
        let nextModels = prevModels.map(m => (m === oldPrimary ? model : m));
        nextModels = nextModels.filter((m, i) => nextModels.indexOf(m) === i);
        if (!nextModels.includes(model)) nextModels.unshift(model);
        room.model = model;
        room.models = nextModels;
        room.emoji = emoji;
    } else {
        const newRoom = { id: generateId(), emoji, name, model, models: [model], systemPrompt, rolePrompts: {}, messages: [] };
        state.rooms.push(newRoom);
        state.activeRoomId = newRoom.id;
        openMobileChatView();
    }

    saveState();
    // 렌더링 중 오류가 나더라도 데이터는 이미 저장됐으므로 모달은 반드시 닫는다
    try {
        renderSidebarRooms();
        if (state.activeRoomId) renderChatArea();
    } catch (err) {
        console.error('Render error after saving room', err);
    } finally {
        currentEditRoomId = null;
        document.getElementById('roomModal').classList.remove('active');
    }
};

/* 방 삭제 공통 로직 (헤더 버튼 / 방 설정 모달 / 사이드바 휴지통 공용)
   confirm 1회 → state.rooms에서 제거 → localStorage 저장 → 활성 방이면 남은 첫 방(없으면 빈 화면)으로 전환 */
function deleteRoomById(roomId) {
    const target = state.rooms.find(r => r.id === roomId);
    if (!target) return false;
    if (!confirm(`${t('confirmDelete')}\n[${target.emoji} ${target.name}]`)) return false;

    state.rooms = state.rooms.filter(r => r.id !== roomId);
    if (state.activeRoomId === roomId) {
        state.activeRoomId = state.rooms.length > 0 ? state.rooms[0].id : null;
    }
    if (currentEditRoomId === roomId) currentEditRoomId = null;
    saveState();

    try {
        renderSidebarRooms();
        renderChatArea();
    } catch (err) {
        console.error('Render error after deleting room', err);
    }
    closeMobileChatView();
    return true;
}

document.getElementById('btnDeleteRoom').onclick = () => {
    if (deleteRoomById(currentEditRoomId)) {
        document.getElementById('roomModal').classList.remove('active');
    }
};

function clearChatHistory() {
    if (confirm(t('confirmClear'))) {
        const room = state.rooms.find(r => r.id === state.activeRoomId);
        if (room) {
            room.messages = [];
            saveState();
            renderMessages();
            renderSidebarRooms();
        }
    }
}

/* =========================================================================
   방별 역할 배정 모달 (room.rolePrompts = { "Claude": "...", ... })
========================================================================= */
let currentRoleRoomId = null;

function getRoleRoom() {
    return state.rooms.find(r => r.id === currentRoleRoomId) || null;
}

function openRoleModal(roomId) {
    currentRoleRoomId = roomId;
    const room = getRoleRoom();
    if (!room) return;
    const input = document.getElementById('roleInput');
    input.value = '';
    document.getElementById('roleModalRoomName').textContent = `${room.emoji} ${room.name}`;
    buildAiGrid(document.getElementById('roleAiGrid'), room, input, false);
    renderRoleList();
    document.getElementById('roleModal').classList.add('active');
}

function closeRoleModal() {
    document.getElementById('roleModal').classList.remove('active');
    currentRoleRoomId = null;
}

function renderRoleList() {
    const room = getRoleRoom();
    const list = document.getElementById('roleList');
    if (!room || !list) return;
    const input = document.getElementById('roleInput');
    list.innerHTML = '';

    getRoomModels(room).forEach(model => {
        const role = (room.rolePrompts && room.rolePrompts[model]) || '';
        const item = document.createElement('div');
        item.className = 'role-item';

        const name = document.createElement('div');
        name.className = 'role-item-name';
        name.textContent = `${getModelAvatarIcon(model)} ${model}`;

        const text = document.createElement('div');
        text.className = 'role-item-text' + (role ? '' : ' empty');
        text.textContent = role || t('roleNone');

        const actions = document.createElement('div');
        actions.className = 'role-item-actions';

        // 수정: 입력창에 "@이름 기존역할"을 채워 넣어 바로 고쳐 저장
        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'role-mini-btn';
        editBtn.textContent = t('roleEdit');
        editBtn.onclick = () => {
            input.value = role ? `@${model} ${role}` : `@${model} `;
            input.dispatchEvent(new Event('input'));
            input.focus();
        };
        actions.appendChild(editBtn);

        if (role) {
            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'role-mini-btn role-mini-btn-danger';
            delBtn.textContent = t('roleDelete');
            delBtn.onclick = () => {
                if (!confirm(t('roleConfirmDelete'))) return;
                delete room.rolePrompts[model];
                saveState();
                renderRoleList();
                renderSidebarRooms();
            };
            actions.appendChild(delBtn);
        }

        item.appendChild(name);
        item.appendChild(text);
        item.appendChild(actions);
        list.appendChild(item);
    });
}

function saveRoleFromInput() {
    const room = getRoleRoom();
    if (!room) return;
    const input = document.getElementById('roleInput');
    const parsed = parseAiTags(input.value.trim());
    const targets = getRoomModels(room).filter(m => parsed.models.includes(m));
    if (targets.length === 0) {
        alert(t('roleNeedTag'));
        return;
    }
    if (!parsed.text) {
        alert(t('roleNeedText'));
        return;
    }
    if (!room.rolePrompts || typeof room.rolePrompts !== 'object') room.rolePrompts = {};
    targets.forEach(m => { room.rolePrompts[m] = parsed.text; });
    saveState();
    input.value = '';
    input.dispatchEvent(new Event('input'));
    renderRoleList();
    renderSidebarRooms();
}

document.getElementById('closeRoleModal').onclick = closeRoleModal;
document.getElementById('btnCloseRole').onclick = closeRoleModal;
document.getElementById('btnSaveRole').onclick = saveRoleFromInput;
document.getElementById('roleInput').addEventListener('input', () => {
    syncAiGrid(document.getElementById('roleAiGrid'), document.getElementById('roleInput'));
});
document.getElementById('roleInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.ctrlKey && !e.isComposing) {
        e.preventDefault();
        saveRoleFromInput();
    }
});

/* Alt + 1~6: 상단 참여 AI 격자(역할 모달이 열려 있으면 모달 격자) 순서대로 선택/해제 */
document.addEventListener('keydown', (e) => {
    if (!e.altKey || e.ctrlKey || e.metaKey) return;
    const m = /^(?:Digit|Numpad)([1-6])$/.exec(e.code || '');
    if (!m) return;

    const roleOpen = document.getElementById('roleModal').classList.contains('active');
    if (!roleOpen && document.querySelector('.modal-overlay.active')) return; // 다른 모달이 열려 있으면 무시

    const gridEl = document.getElementById(roleOpen ? 'roleAiGrid' : 'aiGrid');
    const btn = gridEl ? gridEl.querySelectorAll('.ai-grid-btn')[Number(m[1]) - 1] : null;
    if (!btn) return;
    e.preventDefault();
    btn.click();
});

document.getElementById('btnSettings').onclick = () => {
    document.getElementById('keyGemini').value = state.keys.gemini || '';
    document.getElementById('keyOpenAI').value = state.keys.openai || '';
    document.getElementById('keyClaude').value = state.keys.claude || '';
    document.getElementById('keyGrok').value = state.keys.grok || '';
    document.getElementById('keyGroq').value = state.keys.groq || '';
    document.getElementById('settingsModal').classList.add('active');
};

document.getElementById('closeSettingsModal').onclick = () => document.getElementById('settingsModal').classList.remove('active');
document.getElementById('btnCancelSettings').onclick = () => document.getElementById('settingsModal').classList.remove('active');

document.getElementById('btnSaveSettings').onclick = () => {
    state.keys.gemini = document.getElementById('keyGemini').value.trim();
    state.keys.openai = document.getElementById('keyOpenAI').value.trim();
    state.keys.claude = document.getElementById('keyClaude').value.trim();
    state.keys.grok = document.getElementById('keyGrok').value.trim();
    state.keys.groq = document.getElementById('keyGroq').value.trim();
    saveState();
    document.getElementById('settingsModal').classList.remove('active');
};

document.getElementById('btnExport').onclick = () => {
    // 보안: 백업 파일에는 API 키를 포함하지 않는다
    const exportData = { ...state, keys: { gemini: '', openai: '', claude: '', grok: '', groq: '' } };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const a = document.createElement('a');
    a.href = dataStr;
    a.download = `Atalk_backup_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
};

document.getElementById('btnImport').onclick = () => document.getElementById('fileImport').click();

document.getElementById('fileImport').onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        try {
            const parsed = JSON.parse(ev.target.result);
            if (parsed && parsed.rooms) {
                // 현재 기기의 API 키는 유지하고, 백업에 값이 있는 키만 덮어쓴다
                const importedKeys = {};
                Object.entries(parsed.keys || {}).forEach(([k, v]) => { if (v) importedKeys[k] = v; });
                state = { ...state, ...parsed, keys: { ...state.keys, ...importedKeys } };
                normalizeRooms();
                saveState();
                applySidebarWidth(state.sidebarWidth || SIDEBAR_DEFAULT_WIDTH);
                updateLanguageUI();
                document.body.setAttribute('data-theme', state.theme || 'light');
                renderSidebarRooms();
                renderChatArea();
                alert(t('importSuccess'));
            }
        } catch (err) {
            alert(t('importError'));
        }
    };
    reader.readAsText(file);
    e.target.value = '';
};

document.getElementById('btnToggleLang').onclick = toggleLang;
document.getElementById('btnToggleTheme').onclick = toggleTheme;

function init() {
    loadState();
    initSidebarResizer();
    document.body.setAttribute('data-theme', state.theme || 'light');
    updateLanguageUI();
    renderSidebarRooms();
    if (!state.activeRoomId && state.rooms.length > 0) {
        state.activeRoomId = state.rooms[0].id;
    }
    renderChatArea();

    const searchInput = document.getElementById('searchInput');
    const btnClearSearch = document.getElementById('btnClearSearch');
    const railBtnRooms = document.getElementById('railBtnRooms');
    const railBtnSearch = document.getElementById('railBtnSearch');

    if (railBtnRooms) {
        railBtnRooms.onclick = () => {
            railBtnRooms.classList.add('active');
            if (railBtnSearch) railBtnSearch.classList.remove('active');
            closeMobileChatView();
            if (searchInput && searchInput.value) {
                searchInput.value = '';
                runGlobalSearch();
            }
        };
    }

    if (railBtnSearch) {
        railBtnSearch.onclick = () => {
            railBtnSearch.classList.add('active');
            if (railBtnRooms) railBtnRooms.classList.remove('active');
            closeMobileChatView();
            if (searchInput) {
                searchInput.focus();
            }
        };
    }

    if (searchInput) {
        searchInput.addEventListener('input', runGlobalSearch);
        searchInput.addEventListener('keyup', runGlobalSearch);
        searchInput.addEventListener('compositionend', runGlobalSearch);
        searchInput.addEventListener('focus', () => {
            if (railBtnSearch) railBtnSearch.classList.add('active');
            if (railBtnRooms) railBtnRooms.classList.remove('active');
            runGlobalSearch();
        });
    }

    if (btnClearSearch) {
        btnClearSearch.onclick = () => {
            searchInput.value = '';
            runGlobalSearch();
            searchInput.focus();
        };
    }
}

window.addEventListener('DOMContentLoaded', init);