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
        roleConfirmDelete: "이 AI의 배정된 역할을 삭제할까요?",
        oldFolder: "📁 OLD 채팅",
        oldEmpty: "보관된 채팅이 없습니다.",
        archivedReadonly: "📁 보관방 · 읽기 전용",
        pinnedContext: "압축메모",
        memoTitle: "📌 압축메모 (모든 AI에게 항상 전달됩니다)",
        memoPlaceholder: "확정된 결정사항, 핵심 아이디어, 유지할 규칙을 적어 두세요. 모든 AI가 대화 시작 시 이 내용을 공유합니다.",
        memoSaved: "저장되었습니다 ✓",
        summarize: "내용정리",
        searchInRoom: "대화 내 검색",
        searchInRoomPlaceholder: "이 방에서 검색...",
        prevMatch: "이전",
        nextMatch: "다음",
        confirmSummarize: "현재 대화를 [📁 OLD 채팅]에 백업하고, 핵심 맥락을 압축메모로 정리한 뒤 이 방의 대화를 비웁니다.\n계속하시겠습니까?",
        nothingToSummarize: "정리할 대화 내용이 없습니다.",
        progressTitle: "내용정리 진행 중",
        progress1: "📁 OLD 채팅 폴더에 원본 대화 누적 백업 중...",
        progress2: "📌 서기 AI가 핵심 맥락 압축 요약 중...",
        progress3: "✅ 방 내용 복사 및 압축 정리가 완료되었습니다!",
        progressBackupOnly: "✅ 원본 백업이 완료되었습니다.",
        summarySkippedNoKey: "원본 대화는 [📁 OLD 채팅]에 백업되었습니다.\n사용 가능한 API 키가 없어 압축 요약은 건너뛰었고, 현재 방의 대화는 그대로 유지됩니다.",
        summaryAllFailed: "원본 대화는 [📁 OLD 채팅]에 백업되었습니다.\n모든 AI의 요약 호출이 실패하여 압축 요약은 건너뛰었고, 현재 방의 대화는 그대로 유지됩니다.",
        oldDivider: (d) => `──────── ${d} 정리 ────────`,
        memoSysHeader: "[공유 압축 메모 — 이전 대화에서 확정된 맥락입니다. 반드시 참고하여 이어서 답변하세요]",
        summarizePrompt: "기존 압축 메모와 이번 대화 내용을 통합하여, 다음 대화를 이어가기 위해 모든 AI가 반드시 공유해야 할 [1. 확정된 결정사항 2. 핵심 아이디어·논리 3. 유지할 규칙·제약]만 불릿 포인트로 500자 이내로 직설적이고 명확하게 압축 정리하라.",
        sumExistingMemo: "[기존 압축 메모]",
        sumNone: "(없음)",
        sumConversation: "[이번 대화]",
        sumMe: "나",
        titleRooms: "채팅방 목록",
        titleSearch: "통합 검색",
        titleSettings: "API 키 설정",
        titleTheme: "라이트/다크 테마 전환",
        titleLang: "한/영 언어 전환",
        titleNewRoom: "새 대화방 만들기",
        titleResizer: "드래그하여 너비 조절 / 더블클릭 시 기본 너비(280px) 복원",
        titleBack: "뒤로가기",
        roomNamePh: "예: 코딩 질문방",
        promptPh: "예: 너는 파이썬 시니어 개발자야. 코드만 짧게 줘.",
        searchMetaRoom: "방 제목 / 설정 주제 일치",
        me: "나",
        keyNotice: (name) => `⚙️ API 설정에서 ${name} 키를 먼저 입력해주세요`,
        attachBtn: "파일 첨부 (이미지·문서·오디오·동영상)",
        attachDropHint: "여기에 파일을 놓아 첨부하세요",
        attachMax: "한 번에 최대 5개까지만 첨부할 수 있습니다.",
        attachProcessing: "처리 중...",
        attachRemove: "첨부 삭제",
        attachUnsupported: (n) => `지원하지 않는 파일 형식입니다: ${n}`,
        attachFailed: (n) => `파일을 처리하지 못했습니다: ${n}`,
        attachAudioTooBig: (n) => `오디오 파일이 너무 큽니다(최대 20MB): ${n}`,
        attachExpired: "세션 만료됨",
        attachNoImage: "이미지 없음",
        attachExpand: "내용 펼치기 / 접기",
        attachNoText: "(저장된 본문이 없습니다)",
        attachClose: "닫기",
        attachSent: "📎 첨부",
        attachDocHeader: (n) => `[첨부 문서: ${n}]`,
        attachPdfFallback: "[텍스트 추출 불가 PDF - 파일명만 전달]",
        attachTruncated: "\n…(이하 생략)",
        attachVideoFrames: (n) => `[첨부 동영상 '${n}'의 대표 프레임(15%, 50%, 85% 지점)]`,
        attachNoVision: (n) => `(시스템 안내: 사용자가 이미지/동영상 '${n}'을 첨부했으나 현재 모델은 시각 인식을 지원하지 않으므로 텍스트 맥락을 바탕으로 응답하세요)`,
        attachAudioNote: (n) => `(시스템 안내: 사용자가 오디오 파일 '${n}'을 첨부했습니다)`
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
        roleConfirmDelete: "Delete this AI's assigned role?",
        oldFolder: "📁 OLD Chats",
        oldEmpty: "No archived chats.",
        archivedReadonly: "📁 Archived · Read-only",
        pinnedContext: "Pinned Context",
        memoTitle: "📌 Pinned Context (always shared with every AI)",
        memoPlaceholder: "Write down confirmed decisions, key ideas and rules to keep. Every AI shares this at the start of each conversation.",
        memoSaved: "Saved ✓",
        summarize: "Summarize",
        searchInRoom: "Search in chat",
        searchInRoomPlaceholder: "Search this chat...",
        prevMatch: "Previous",
        nextMatch: "Next",
        confirmSummarize: "This will back up the current conversation to [📁 OLD Chats], condense the key context into the Pinned Context, and clear this room's messages.\nContinue?",
        nothingToSummarize: "There is no conversation to summarize.",
        progressTitle: "Summarizing...",
        progress1: "📁 Backing up the original chat to OLD Chats...",
        progress2: "📌 Scribe AI is condensing the key context...",
        progress3: "✅ Chat copied and context condensed successfully!",
        progressBackupOnly: "✅ Original chat backup completed.",
        summarySkippedNoKey: "The original chat was backed up to [📁 OLD Chats].\nNo usable API key was found, so the summary was skipped and this room's messages were kept.",
        summaryAllFailed: "The original chat was backed up to [📁 OLD Chats].\nEvery AI failed to produce a summary, so it was skipped and this room's messages were kept.",
        oldDivider: (d) => `──────── Summarized ${d} ────────`,
        memoSysHeader: "[Shared Pinned Context — decisions and context confirmed in earlier conversation. Always refer to it when replying]",
        summarizePrompt: "Merge the existing pinned memo with this conversation and condense only what every AI must share to continue the next conversation — [1. Confirmed decisions 2. Key ideas & reasoning 3. Rules & constraints to keep] — as bullet points, within 500 characters, direct and clear. Write the memo in English.",
        sumExistingMemo: "[Existing pinned memo]",
        sumNone: "(none)",
        sumConversation: "[This conversation]",
        sumMe: "User",
        titleRooms: "Chat list",
        titleSearch: "Global search",
        titleSettings: "API key settings",
        titleTheme: "Toggle light/dark theme",
        titleLang: "Switch language (KO / EN)",
        titleNewRoom: "Create a new room",
        titleResizer: "Drag to resize / double-click to reset (280px)",
        titleBack: "Back",
        roomNamePh: "e.g. Coding Q&A",
        promptPh: "e.g. You are a senior Python developer. Keep answers short.",
        searchMetaRoom: "Room title / topic match",
        me: "Me",
        keyNotice: (name) => `⚙️ Please enter the ${name} API key in API Keys first`,
        attachBtn: "Attach files (image, document, audio, video)",
        attachDropHint: "Drop files here to attach",
        attachMax: "You can attach up to 5 files per message.",
        attachProcessing: "Processing...",
        attachRemove: "Remove attachment",
        attachUnsupported: (n) => `Unsupported file type: ${n}`,
        attachFailed: (n) => `Could not process file: ${n}`,
        attachAudioTooBig: (n) => `Audio file is too large (max 20MB): ${n}`,
        attachExpired: "session expired",
        attachNoImage: "image unavailable",
        attachExpand: "Expand / collapse content",
        attachNoText: "(no stored text)",
        attachClose: "Close",
        attachSent: "📎 Attachment",
        attachDocHeader: (n) => `[Attached document: ${n}]`,
        attachPdfFallback: "[PDF text could not be extracted - filename only]",
        attachTruncated: "\n…(truncated)",
        attachVideoFrames: (n) => `[Key frames of attached video '${n}' (at 15%, 50%, 85%)]`,
        attachNoVision: (n) => `(System note: the user attached the image/video '${n}', but this model has no vision support. Please answer based on the text context.)`,
        attachAudioNote: (n) => `(System note: the user attached the audio file '${n}')`
    }
};

let state = {
    theme: 'light',
    lang: 'kr',
    sidebarWidth: 280,
    oldFolderOpen: true,
    folders: [],          // [{ id, name, open }] 채팅방 상위 폴더 (선택 기능)
    uncatOpen: true,      // '미분류' 섹션 펼침 상태
    keys: { gemini: '', openai: '', claude: '', grok: '', groq: '', nvidia: '' },
    rooms: [],
    activeRoomId: null
};

let isSending = false;
const STORAGE_KEY = 'Atalk_Data_v1';
const LANG_KEY = 'Atalk_Lang'; // 'ko' | 'en'
// UI에서 선택 가능한 AI 목록 (Grok/Llama는 현재 데모 응답으로만 동작)
const SUPPORTED_AIS = ['Gemini', 'ChatGPT', 'Claude', 'Grok', 'Llama', 'Nvidia'];
// @태그 인식용 이름/별칭 (공백이 포함된 이름도 가장 긴 이름부터 매칭하여 정확히 인식)
const AI_NAMES = {
    Gemini: ['Gemini', 'Google Gemini', '제미나이', '제미니'],
    ChatGPT: ['ChatGPT', 'GPT', 'OpenAI', '챗GPT', '챗지피티', '지피티'],
    Claude: ['Claude', 'Anthropic', '클로드'],
    Grok: ['Grok', 'xAI Grok', 'xAI', '그록'],
    Llama: ['Llama', 'Meta AI', 'Meta', '라마'],
    Nvidia: ['Nvidia', 'NVIDIA', 'NIM', '엔비디아']
};
const MODELS = {
    Gemini: 'gemini-3.8-flash',
    ChatGPT: 'gpt-4o-mini',
    Claude: 'claude-haiku-4-5',
    Grok: 'grok-3-latest',                  // xAI (OpenAI 호환 API)
    GrokVision: 'grok-4',                   // xAI 이미지 입력 지원 모델 (이미지 첨부 시에만 사용)
    Nvidia: '',                             // NVIDIA NIM: /v1/models 조회로 자동 결정 (nvidiaLiveModel)
    Llama: 'openai/gpt-oss-120b'// Groq 경유 모델 (OpenAI 호환 API)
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
    // 언어 설정은 별도 키(ko/en)에 저장되어 새로고침 후에도 유지된다
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === 'ko') state.lang = 'kr';
    else if (savedLang === 'en') state.lang = 'en';
    if (state.lang !== 'kr' && state.lang !== 'en') state.lang = 'kr';

    // 폴더 마이그레이션: folderId 없는 기존 방은 '미분류'로 표시 (데이터는 건드리지 않음)
    if (!Array.isArray(state.folders)) state.folders = [];
    state.folders = state.folders.filter(f => f && typeof f.id === 'string' && typeof f.name === 'string')
        .map(f => ({ id: f.id, name: f.name, open: f.open !== false }));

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
        if (typeof room.compressedMemo !== 'string') room.compressedMemo = '';
        room.isArchived = room.isArchived === true;
        if (!Array.isArray(room.messages)) room.messages = [];
        room.messages = room.messages.filter(m => m && typeof m === 'object');
        room.messages.forEach(m => {
            if (!m.id) m.id = generateId();
            if (m.role !== 'user' && m.role !== 'ai') m.role = 'ai';
            m.attachments = sanitizeAttachments(m.attachments);
            if (typeof m.text !== 'string') m.text = '';
            if (!m.text && m.attachments.length === 0) m.text = '(빈 응답)';
            if (m.attachments.length === 0) delete m.attachments;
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
        localStorage.setItem(LANG_KEY, state.lang === 'en' ? 'en' : 'ko');
    } catch (e) {
        console.error("Failed to save state", e);
    }
}

function t(key) {
    const v = (i18n[state.lang] || i18n.kr)[key];
    return v !== undefined ? v : key;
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
    if (!raw && msg && Array.isArray(msg.attachments) && msg.attachments.length) {
        return `${t('attachSent')}: ${msg.attachments.map(a => a.name).join(', ')}`;
    }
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
    // 압축메모는 항상 컨텍스트 맨 앞단에 포함 (OLD 보관방 제외)
    if (!room.isArchived && room.compressedMemo && room.compressedMemo.trim()) {
        parts.push(`${t('memoSysHeader')}\n${room.compressedMemo.trim()}`);
    }
    const assignedRole = getAssignedRole(room, modelName);
    if (assignedRole) {
        parts.push(`당신은 반드시 '${assignedRole}' 페르소나와 전문 분야 관점만으로 답변해야 합니다. 다른 국가나 다른 분야의 일반적인 답변은 절대 하지 마세요.`);
        parts.push(`답변하기 전 반드시 아래 [당신의 지정 역할]을 먼저 확인하고, 모든 질문에 대해 오직 그 역할의 관점과 전문성으로만 대답하세요. 불필요한 칭찬이나 서두 감탄사는 생략하고 핵심만 답변하세요.\n[당신의 지정 역할]: ${assignedRole}`);
    }
    parts.push(`당신은 지금 멀티 AI 채팅방에 참여한 '${modelName}'입니다. 대화 내역의 ${modelName === 'Claude' ? '(AI이름 의견)' : '[AI이름]:'} 표시는 해당 AI의 발언이므로 절대 다른 AI의 발언을 본인의 것으로 착각하지 마세요.`);
    if (room.systemPrompt) parts.push(room.systemPrompt);
    return parts.join('\n\n');
}

// 전용 Cloudflare Worker 프록시 (브라우저 CORS 우회)
const NVIDIA_ENDPOINT = 'https://atalk-nvidia-proxy.kyoungwangcho.workers.dev';
let nvidiaLiveModel = null; // 마지막으로 성공한 NIM 모델 (이후 호출은 여기서부터 시도)
let nvidiaModelList = [];   // /v1/models에서 골라낸 nvidia/ 채팅 모델 후보 (우선순위 순)
const NVIDIA_NON_CHAT = /embed|rerank|reward|guard|safety|parse|ocr|vl|vision|retriev|clip|asr|tts|speech|audio|riva|cosmos|diffusion|bge|nv-/i;

/* Worker 경유 GET /v1/models → nvidia/ 접두어의 순수 채팅/인스트럭트 모델만 추려 우선순위 정렬 */
async function discoverNvidiaModels(key) {
    let res;
    try {
        res = await fetch(NVIDIA_ENDPOINT + '/v1/models', { method: 'GET', headers: { 'Authorization': `Bearer ${key}` } });
    } catch (e) {
        throw new Error(`NVIDIA NIM 모델 목록 조회 실패: 네트워크 또는 Worker 접속 오류 (${e.message}).`);
    }
    if (!res.ok) throw new Error(`NVIDIA NIM 모델 목록 조회 실패 (HTTP ${res.status}). Worker가 GET /v1/models 경로를 전달하는지 확인하세요.`);
    const data = await res.json().catch(() => null);
    const ids = ((data && data.data) || []).map(m => m && m.id).filter(id => typeof id === 'string'
        && id.startsWith('nvidia/') && !NVIDIA_NON_CHAT.test(id.slice(7)));
    if (ids.length === 0) throw new Error('NVIDIA NIM 모델 목록에서 사용 가능한 nvidia/ 채팅 모델을 찾지 못했습니다.');
    const score = (id) => (/nemotron/i.test(id) ? 4 : 0) + (/super|ultra/i.test(id) ? 2 : 0) + (/instruct|chat/i.test(id) ? 1 : 0);
    return ids.sort((a, b) => score(b) - score(a) || b.localeCompare(a));
}

/* ===== AI 모델 최신화 (Atalk_Dynamic_Models) ===== */
const DYNAMIC_MODELS_KEY = 'Atalk_Dynamic_Models';
function loadDynamicModels() {
    try {
        const d = JSON.parse(localStorage.getItem(DYNAMIC_MODELS_KEY) || '{}');
        return (d && typeof d === 'object') ? d : {};
    } catch (e) { return {}; }
}
// 저장된 모델 ID를 최우선 적용 (없는 AI는 기존 기본값 유지)
(function applyDynamicModels() {
    const d = loadDynamicModels();
    // 구버전(1.x/2.x) Gemini 값이 저장돼 있으면 폐기하고 새 기본값(gemini-3.8-flash) 사용
    ['Gemini', 'gemini'].forEach(k => {
        if (typeof d[k] === 'string' && /^gemini-[012](\.|-)/.test(d[k])) {
            delete d[k];
            try { localStorage.setItem(DYNAMIC_MODELS_KEY, JSON.stringify(d)); } catch (e) {}
        }
    });
    ['Gemini', 'ChatGPT', 'Claude', 'Grok', 'Llama'].forEach(k => {
        if (typeof d[k] === 'string' && d[k]) MODELS[k] = d[k];
    });
    if (typeof d.Nvidia === 'string' && d.Nvidia) nvidiaLiveModel = d.Nvidia;
})();

// 정렬 키(배열) 사전식 비교: 큰 쪽이 우선
function compareKeys(a, b) {
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
        const x = a[i] || 0, y = b[i] || 0;
        if (x !== y) return x > y ? 1 : -1;
    }
    return 0;
}
function versionNum(id) {
    const m = id.match(/(\d+(?:\.\d+)?)/);
    return m ? parseFloat(m[1]) : 0;
}
function pickBest(ids, keyFn) {
    if (!ids.length) return null;
    return ids.map(id => ({ id, k: keyFn(id) })).sort((a, b) => compareKeys(b.k, a.k) || b.id.localeCompare(a.id))[0].id;
}
const MR_DATED = /-\d{4}-\d{2}-\d{2}$|-\d{8}$|-\d{4}$/;

async function mrFetchJson(url, headers) {
    const res = await fetch(url, { method: 'GET', headers: headers || {} });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}
const mrIds = (data) => ((data && data.data) || []).map(m => m && m.id).filter(id => typeof id === 'string');

const MODEL_FETCHERS = {
    Gemini: async (key) => {
        const data = await mrFetchJson(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}&pageSize=1000`);
        const ids = ((data && data.models) || [])
            .filter(m => m && Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
            .map(m => String(m.name || '').replace(/^models\//, ''))
            .filter(id => id.startsWith('gemini-') && !/embedding|imagen|veo|aqa|vision|tts|image|live|audio|robotics|computer-use/i.test(id));
        // gemini-3 이상만 허용(1.x/2.x 레거시 제외), 가장 높은 버전 우선 → 같은 버전이면 pro > flash > lite, 정식 > preview
        const gver = (id) => { const m = id.match(/^gemini-(\d+)(?:\.(\d+))?/); return m ? [parseInt(m[1], 10), parseInt(m[2] || '0', 10)] : [0, 0]; };
        const modern = ids.filter(id => gver(id)[0] >= 3);
        return pickBest(modern, id => [...gver(id), /pro/i.test(id) ? 1 : 0, /lite/i.test(id) ? 0 : 1, /preview|exp|latest/i.test(id) ? 0 : 1]);
    },
    ChatGPT: async (key) => {
        const ids = mrIds(await mrFetchJson('https://api.openai.com/v1/models', { 'Authorization': `Bearer ${key}` }))
            .filter(id => /^(gpt-|o1-|o3-|o4-)/.test(id) && !/realtime|audio|transcribe|tts|dall-e|embedding|search|moderation|image|instruct|codex|healthcare/i.test(id));
        return pickBest(ids, id => [/mini|nano|preview/i.test(id) ? 0 : 1, versionNum(id), MR_DATED.test(id) ? 0 : 1]);
    },
    Claude: async (key) => {
        const ids = mrIds(await mrFetchJson('https://api.anthropic.com/v1/models?limit=1000', {
            'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true'
        })).filter(id => id.startsWith('claude-'));
        // 버전 숫자: claude-sonnet-4-5 / claude-opus-4-1 / claude-3-5-sonnet 모두 대응
        const ver = (id) => { const n = id.replace(/-\d{8}$/, '').match(/\d+(?:-\d+)?/); return n ? parseFloat(n[0].replace('-', '.')) : 0; };
        return pickBest(ids, id => [/sonnet|opus/i.test(id) ? 1 : 0, ver(id), /opus/i.test(id) ? 1 : 0]);
    },
    Grok: async (key) => {
        const ids = mrIds(await mrFetchJson('https://api.x.ai/v1/models', { 'Authorization': `Bearer ${key}` }))
            .filter(id => id.startsWith('grok-') && !/vision|image|embed|video/i.test(id));
        return pickBest(ids, id => [/mini|fast/i.test(id) ? 0 : 1, versionNum(id)]);
    },
    Llama: async (key) => {
        const ids = mrIds(await mrFetchJson('https://api.groq.com/openai/v1/models', { 'Authorization': `Bearer ${key}` }))
            .filter(id => (id.startsWith('meta-llama/') || /llama/i.test(id)) && !/deepseek|qwen|whisper|guard|tts|gpt-oss|compound|allam|kimi/i.test(id));
        const size = (id) => { const m = id.match(/(\d+)b/i); return m ? parseInt(m[1], 10) : 0; };
        return pickBest(ids, id => [versionNum(id.replace(/^.*llama-?/i, '')), size(id)]);
    },
    Nvidia: async (key) => {
        const list = await discoverNvidiaModels(key);
        return list[0] || null;
    }
};
const MR_KEY_MAP = { Gemini: 'gemini', ChatGPT: 'openai', Claude: 'claude', Grok: 'grok', Llama: 'groq', Nvidia: 'nvidia' };
const MR_KEY_INPUT = { Gemini: 'keyGemini', ChatGPT: 'keyOpenAI', Claude: 'keyClaude', Grok: 'keyGrok', Llama: 'keyGroq', Nvidia: 'keyNvidia' };

let modelRefreshing = false;
async function refreshAiModels() {
    if (modelRefreshing) return;
    modelRefreshing = true;
    const modal = document.getElementById('modelRefreshModal');
    const statusEl = document.getElementById('modelRefreshStatus');
    const summaryEl = document.getElementById('modelRefreshSummary');
    const noticeEl = document.getElementById('modelRefreshNotice');
    summaryEl.textContent = ''; noticeEl.textContent = '';
    statusEl.textContent = '⏳ 6대 AI 모델 목록을 조회하는 중...';
    modal.classList.add('active');
    try {
        const names = Object.keys(MODEL_FETCHERS);
        const keyOf = (n) => {
            const el = document.getElementById(MR_KEY_INPUT[n]);
            return ((el && el.value.trim()) || state.keys[MR_KEY_MAP[n]] || '').trim();
        };
        const targets = names.filter(n => keyOf(n));
        const results = await Promise.allSettled(targets.map(n => MODEL_FETCHERS[n](keyOf(n))));
        const stored = loadDynamicModels();
        const lines = [];
        let updated = 0;
        const byName = {};
        targets.forEach((n, i) => { byName[n] = results[i]; });
        names.forEach(n => {
            const r = byName[n];
            if (!r) { lines.push(`⚪ ${n}: API 키 없음 → 기존 기본값 유지 (${stored[n] || MODELS[n] || '자동'})`); return; }
            if (r.status === 'fulfilled' && r.value) {
                stored[n] = r.value; updated++;
                lines.push(`✅ ${n}: ${r.value}`);
            } else {
                const why = r.status === 'rejected' ? (r.reason && r.reason.message || '조회 실패') : '조건에 맞는 모델 없음';
                lines.push(`⚠️ ${n}: 조회 실패 (${why}) → 기존 값 유지 (${stored[n] || MODELS[n] || '자동'})`);
            }
        });
        if (updated > 0) localStorage.setItem(DYNAMIC_MODELS_KEY, JSON.stringify(stored));
        statusEl.textContent = `조회 완료 — ${updated}개 AI 갱신`;
        summaryEl.textContent = lines.join('\n');
        modal.classList.add('active');
        noticeEl.textContent = '';
        const msg = document.createElement('div');
        const btn = document.createElement('button');
        btn.type = 'button'; btn.className = 'btn-primary'; btn.style.marginTop = '10px';
        if (updated > 0) {
            // 갱신 결과는 메모리에도 즉시 반영 (재시작 전에도 새 모델 사용). 새로고침은 버튼 클릭 시에만 수행
            ['Gemini', 'ChatGPT', 'Claude', 'Grok', 'Llama'].forEach(k => { if (stored[k]) MODELS[k] = stored[k]; });
            if (stored.Nvidia) nvidiaLiveModel = stored.Nvidia;
            msg.textContent = '모델 목록 확인 후 아래 버튼을 누르면 창을 닫고 최신 버전 적용을 위해 다시 실행합니다.';
            btn.textContent = '확인 및 다시 시작';
            btn.onclick = () => { modal.classList.remove('active'); location.reload(); };
        } else {
            msg.textContent = '갱신된 모델이 없어 기존 설정을 유지합니다.';
            btn.textContent = '닫기';
            btn.onclick = () => modal.classList.remove('active');
        }
        noticeEl.append(msg, btn);
        modelRefreshing = false;
    } catch (e) {
        statusEl.textContent = '오류: ' + e.message;
        modelRefreshing = false;
    }
}

/* Nvidia: 시그니처 그린(#76B900) 칩/번개 아이콘 (인라인 SVG) */
const NVIDIA_ICON_SVG = '<svg class="nv-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="#76B900" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2.5"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/><path d="M12.8 8.5 9.8 12.6h2.6l-1 3 3.2-4.2h-2.6z" fill="#76B900" stroke="none"/></svg>';

function getModelAvatarIcon(modelName) {
    if (modelName === 'Gemini') return '✨';
    if (modelName === 'ChatGPT') return '🟢';
    if (modelName === 'Claude') return '🟠';
    if (modelName === 'Grok') return '⚡';
    if (modelName === 'Llama') return '🦙';
    if (modelName === 'Nvidia') return NVIDIA_ICON_SVG;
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

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        el.title = t(el.getAttribute('data-i18n-title'));
    });
    document.title = state.lang === 'kr' ? 'A톡 - 멀티 AI 메신저 v1.4' : 'A-Talk - Multi-AI Messenger v1.4';

    const railLangLabel = document.getElementById('railLangLabel');
    if (railLangLabel) {
        railLangLabel.innerHTML = state.lang === 'kr' ? '[<b>한</b> / EN]' : '[한 / <b>EN</b>]';
    }
    refreshProgressText();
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

/* 📁 OLD 채팅 폴더: 보관방(isArchived)을 원래 이름 그대로 표시. 0개여도 헤더는 항상 표시 */
function renderOldFolder() {
    const folder = document.getElementById('oldFolder');
    const list = document.getElementById('oldFolderList');
    const label = document.getElementById('oldFolderLabel');
    const header = document.getElementById('oldFolderHeader');
    if (!folder || !list || !label) return;
    const archived = state.rooms.filter(r => r.isArchived);
    label.textContent = `${t('oldFolder')} (${archived.length})`;
    folder.classList.toggle('collapsed', !state.oldFolderOpen);
    header.onclick = () => {
        state.oldFolderOpen = !state.oldFolderOpen;
        folder.classList.toggle('collapsed', !state.oldFolderOpen);
        saveState();
    };

    list.innerHTML = '';
    if (archived.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'old-empty';
        empty.textContent = t('oldEmpty');
        list.appendChild(empty);
        return;
    }
    archived.forEach(room => {
        const real = room.messages.filter(m => !m.divider);
        const lastMsg = real.length > 0 ? getDisplayText(real[real.length - 1]).replace(/\n/g, ' ') : t('noMessagesYet');
        const div = document.createElement('div');
        div.className = `room-item old-room-item ${room.id === state.activeRoomId ? 'active' : ''}`;
        div.onclick = () => selectRoom(room.id, true);
        div.innerHTML = `
            <div class="room-avatar">${escapeHTML(room.emoji)}</div>
            <div class="room-info">
                <div class="room-top-row">
                    <div class="room-name">${escapeHTML(room.name)}</div>
                </div>
                <div class="room-bottom-row">
                    <div class="room-preview">${escapeHTML(lastMsg)}</div>
                </div>
            </div>
        `;
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'room-delete-btn';
        delBtn.title = t('deleteRoom');
        delBtn.textContent = '🗑';
        delBtn.onclick = (e) => {
            e.stopPropagation();
            deleteRoomById(room.id);
        };
        div.querySelector('.room-top-row').appendChild(delBtn);
        list.appendChild(div);
    });
}

/* ===== 채팅방 폴더(카테고리) / 빠른 찾기 ===== */
const tf = (kr, en) => (state.lang === 'en' ? en : kr);
const roomFolderOf = (room) => (room.folderId && state.folders.some(f => f.id === room.folderId)) ? room.folderId : '';

function renderSidebarRooms() {
    const container = document.getElementById('roomList');
    container.innerHTML = '';
    renderOldFolder();
    const fInput = document.getElementById('roomFilterInput');
    const fq = fInput ? fInput.value.trim().toLowerCase() : '';
    const fClear = document.getElementById('btnClearRoomFilter');
    if (fClear) fClear.style.display = fq ? 'block' : 'none';

    const rooms = state.rooms.filter(r => !r.isArchived);
    const matches = (r) => !fq || String(r.name || '').toLowerCase().includes(fq);

    if (state.folders.length === 0) {
        // 폴더가 없으면 기존과 동일한 단일 목록
        const shown = rooms.filter(matches);
        shown.forEach(room => container.appendChild(buildRoomItem(room)));
        if (fq && shown.length === 0) container.appendChild(buildFilterEmpty());
        return;
    }

    const sections = state.folders.map(f => ({ id: f.id, name: f.name, folder: f, open: f.open }));
    sections.push({ id: '', name: tf('미분류', 'Uncategorized'), folder: null, open: state.uncatOpen });
    let anyShown = false;
    sections.forEach(sec => {
        const inSec = rooms.filter(r => roomFolderOf(r) === sec.id);
        const shown = inSec.filter(matches);
        if (fq && shown.length === 0) return;           // 검색 중에는 일치하는 방이 없는 폴더 숨김
        if (!sec.folder && inSec.length === 0) return;   // 비어 있는 미분류는 숨김
        anyShown = true;
        const open = fq ? true : sec.open !== false;      // 검색 중에는 상위 폴더 자동 펼침(저장값은 유지)
        const wrap = document.createElement('div');
        wrap.className = 'rf-section' + (open ? '' : ' collapsed');
        const head = document.createElement('div');
        head.className = 'rf-header';
        head.innerHTML = `<span class="rf-arrow">▾</span><span class="rf-name">${sec.folder ? '📁' : '🗂'} ${escapeHTML(sec.name)}</span><span class="rf-badge">${fq ? shown.length : inSec.length}</span>`;
        head.onclick = () => {
            if (fq) return;
            if (sec.folder) sec.folder.open = !open; else state.uncatOpen = !open;
            saveState();
            renderSidebarRooms();
        };
        if (sec.folder) {
            const mk = (txt, title, fn) => {
                const b = document.createElement('button');
                b.type = 'button'; b.className = 'rf-btn'; b.textContent = txt; b.title = title;
                b.onclick = (e) => { e.stopPropagation(); fn(); };
                head.appendChild(b);
            };
            mk('✏️', tf('폴더 이름 변경', 'Rename folder'), () => renameFolder(sec.id));
            mk('🗑', tf('폴더 삭제', 'Delete folder'), () => deleteFolder(sec.id));
        }
        wrap.appendChild(head);
        const body = document.createElement('div');
        body.className = 'rf-body';
        shown.forEach(room => body.appendChild(buildRoomItem(room)));
        wrap.appendChild(body);
        container.appendChild(wrap);
    });
    if (fq && !anyShown) container.appendChild(buildFilterEmpty());
}

function buildFilterEmpty() {
    const d = document.createElement('div');
    d.className = 'old-empty';
    d.textContent = tf('일치하는 채팅방이 없습니다.', 'No matching rooms.');
    return d;
}

function createFolder() {
    const name = (prompt(tf('새 폴더 이름을 입력하세요.', 'Enter a new folder name.'), '') || '').trim();
    if (!name) return;
    state.folders.push({ id: generateId(), name, open: true });
    saveState();
    renderSidebarRooms();
}
function renameFolder(id) {
    const f = state.folders.find(x => x.id === id);
    if (!f) return;
    const name = (prompt(tf('폴더 이름 변경', 'Rename folder'), f.name) || '').trim();
    if (!name) return;
    f.name = name;
    saveState();
    renderSidebarRooms();
}
function deleteFolder(id) {
    const f = state.folders.find(x => x.id === id);
    if (!f) return;
    if (!confirm(tf(`'${f.name}' 폴더를 삭제할까요?\n폴더 안의 채팅방은 삭제되지 않고 '미분류'로 이동합니다.`,
        `Delete folder '${f.name}'?\nRooms inside are kept and moved to 'Uncategorized'.`))) return;
    state.rooms.forEach(r => { if (r.folderId === id) delete r.folderId; });
    state.folders = state.folders.filter(x => x.id !== id);
    saveState();
    renderSidebarRooms();
}
function moveRoomToFolder(roomId, folderId) {
    const room = state.rooms.find(r => r.id === roomId);
    if (!room) return;
    if (folderId) { room.folderId = folderId; const f = state.folders.find(x => x.id === folderId); if (f) f.open = true; }
    else delete room.folderId;
    saveState();
    renderSidebarRooms();
}
// 방 이동 팝업 메뉴 (📁 버튼 / 우클릭)
function showRoomMoveMenu(room, x, y) {
    closeRoomMoveMenu();
    const menu = document.createElement('div');
    menu.id = 'roomMoveMenu';
    menu.className = 'room-move-menu';
    const cur = roomFolderOf(room);
    const add = (label, fid) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = (cur === fid ? '✔ ' : '') + label;
        b.onclick = (e) => { e.stopPropagation(); closeRoomMoveMenu(); moveRoomToFolder(room.id, fid); };
        menu.appendChild(b);
    };
    const title = document.createElement('div');
    title.className = 'rmm-title';
    title.textContent = tf('폴더로 이동', 'Move to folder');
    menu.appendChild(title);
    add('🗂 ' + tf('미분류', 'Uncategorized'), '');
    state.folders.forEach(f => add('📁 ' + f.name, f.id));
    document.body.appendChild(menu);
    const r = menu.getBoundingClientRect();
    menu.style.left = Math.max(4, Math.min(x, window.innerWidth - r.width - 4)) + 'px';
    menu.style.top = Math.max(4, Math.min(y, window.innerHeight - r.height - 4)) + 'px';
}
function closeRoomMoveMenu() {
    const m = document.getElementById('roomMoveMenu');
    if (m) m.remove();
}
document.addEventListener('click', closeRoomMoveMenu);
window.addEventListener('resize', closeRoomMoveMenu);

function buildRoomItem(room) {
    {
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

        // 📁 폴더 이동 버튼 + 우클릭 메뉴
        const moveBtn = document.createElement('button');
        moveBtn.type = 'button';
        moveBtn.className = 'room-delete-btn room-move-btn';
        moveBtn.title = tf('폴더로 이동', 'Move to folder');
        moveBtn.textContent = '📁';
        moveBtn.onclick = (e) => {
            e.stopPropagation();
            const rc = moveBtn.getBoundingClientRect();
            showRoomMoveMenu(room, rc.left, rc.bottom + 2);
        };
        if (topRow) topRow.insertBefore(moveBtn, delBtn);
        div.oncontextmenu = (e) => { e.preventDefault(); showRoomMoveMenu(room, e.clientX, e.clientY); };

        return div;
    }
}

function selectRoom(roomId, isUserAction = false) {
    if (isSending) return;
    if (roomId !== state.activeRoomId) resetRoomPanels();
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

    const archived = room.isArchived === true;
    const activeModels = room.models && room.models.length > 0 ? room.models : [room.model];
    const modelsText = `${t('participatingAIs')} ${activeModels.join(', ')}`;

    chatArea.innerHTML = `
        <div class="chat-header">
            <div class="chat-header-left">
                <button type="button" class="btn-back-mobile" id="btnMobileBack" title="${t('titleBack')}">←</button>
                <div class="chat-header-avatar">${room.emoji}</div>
                <div class="chat-header-info">
                    <div class="chat-header-title">${escapeHTML(room.name)}</div>
                    <div class="chat-header-desc" title="${escapeHTML(room.systemPrompt)}">
                        ${modelsText} · ${escapeHTML(room.systemPrompt)}
                    </div>
                </div>
            </div>
            ${archived ? `<span class="readonly-badge">${t('archivedReadonly')}</span>` : `<div class="ai-grid-wrap">
                <span class="ai-grid-label">[${t('participants')}]</span>
                <div class="ai-grid" id="aiGrid"></div>
            </div>`}
            <div class="chat-header-actions">
                <button type="button" id="btnRoomSearch" class="hdr-btn hdr-icon-btn" title="${t('searchInRoom')}">🔍</button>
                ${archived ? '' : `<button type="button" id="btnPinMemo" class="hdr-btn hdr-icon-btn" title="${t('pinnedContext')}">📌${room.compressedMemo && room.compressedMemo.trim() ? '<span class="pin-dot"></span>' : ''}</button>
                <button type="button" id="btnSummarize" class="hdr-btn hdr-btn-summary">${t('summarize')}</button>
                <button type="button" id="btnInviteAI" class="hdr-btn hdr-btn-invite">${t('inviteAI')}</button>
                <button type="button" id="btnRoomSettings" class="hdr-btn">${t('roomSettings')}</button>
                <button type="button" id="btnClearChat" class="hdr-btn hdr-btn-danger">${t('clearChat')}</button>`}
                <button type="button" id="btnDeleteRoomHdr" class="hdr-btn hdr-btn-danger">${t('deleteRoom')}</button>
            </div>
        </div>
        ${archived ? '' : `<div class="chat-subpanel ${memoPanelOpen ? 'open' : ''}" id="memoPanel">
            <div class="memo-panel-title">${t('memoTitle')}</div>
            <textarea class="memo-textarea" id="memoTextarea" placeholder="${escapeHTML(t('memoPlaceholder'))}"></textarea>
            <div class="memo-actions">
                <span class="memo-status" id="memoStatus"></span>
                <button type="button" class="btn-modal" id="btnMemoClose">${t('close')}</button>
                <button type="button" class="btn-primary" id="btnMemoSave">${t('save')}</button>
            </div>
        </div>`}
        <div class="chat-subpanel room-search-bar ${roomSearchOpen ? 'open' : ''}" id="roomSearchBar">
            <input type="text" id="roomSearchInput" placeholder="${escapeHTML(t('searchInRoomPlaceholder'))}" autocomplete="off">
            <span class="room-search-count" id="roomSearchCount">0/0</span>
            <button type="button" id="roomSearchPrev" title="${t('prevMatch')}">▲</button>
            <button type="button" id="roomSearchNext" title="${t('nextMatch')}">▼</button>
            <button type="button" id="roomSearchClose" title="${t('close')}">✕</button>
        </div>
        <div class="chat-messages" id="chatMessages"></div>
        ${archived ? '' : `<div class="chat-input-container">
            <div class="pending-bar" id="pendingBar"></div>
            <div class="chat-input-wrapper">
                <button type="button" class="attach-btn" id="btnAttach" title="${escapeHTML(t('attachBtn'))}">+</button>
                <input type="file" id="fileAttach" multiple hidden accept="image/*,audio/*,video/*,.txt,.md,.csv,.json,.py,.js,.html,.css,.xml,.log,.pdf,.pptx">
                <textarea id="chatInput" placeholder="${t('inputPlaceholder')}" rows="1"></textarea>
                <button type="button" class="send-btn" id="btnSend">${t('sendBtn')}</button>
            </div>
        </div>`}
    `;

    document.getElementById('btnMobileBack').onclick = closeMobileChatView;
    document.getElementById('btnDeleteRoomHdr').onclick = () => deleteRoomById(room.id);
    setupRoomSearch(room);

    if (archived) {
        // OLD 보관방: 순수 열람 전용 (입력창/AI 호출/내용정리 없음)
        renderMessages();
        return;
    }

    document.getElementById('btnInviteAI').onclick = openInviteModal;
    document.getElementById('btnRoomSettings').onclick = () => openRoomModal(room.id);
    document.getElementById('btnClearChat').onclick = () => clearChatHistory();
    document.getElementById('btnSummarize').onclick = () => summarizeRoom();
    setupMemoPanel(room);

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

    // 파일 첨부: [+] 버튼 / Ctrl+V 이미지 붙여넣기 (드래그 앤 드롭은 initAttachments에서 #chatArea에 연결)
    const fileAttach = document.getElementById('fileAttach');
    document.getElementById('btnAttach').onclick = () => fileAttach.click();
    fileAttach.onchange = () => { addAttachments(Array.from(fileAttach.files)); fileAttach.value = ''; };
    chatInput.addEventListener('paste', (e) => {
        // 캡처 이미지 + 탐색기에서 Ctrl+C로 복사한 일반 파일(MP3, PDF, PPTX, 코드 등) 모두 처리
        const cd = e.clipboardData;
        const files = [];
        if (cd) {
            Array.from(cd.files || []).forEach(f => files.push(f));
            Array.from(cd.items || []).forEach(it => {
                if (it.kind !== 'file') return;
                const f = it.getAsFile();
                // clipboardData.files와 중복되는 동일 파일은 제외
                if (f && !files.some(x => x === f || (x.name === f.name && x.size === f.size && x.lastModified === f.lastModified))) files.push(f);
            });
        }
        if (files.length === 0) return; // 일반 텍스트만 있으면 기본 붙여넣기 유지
        e.preventDefault();
        addAttachments(files);
    });
    renderPendingBar();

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
        if (msg.divider) {
            // OLD 보관방의 [날짜·시간 정리 구분선]
            div.className = 'msg-divider-wrap message-wrapper';
            div.style.maxWidth = '100%';
            div.style.alignSelf = 'center';
            div.id = `msg_${msg.id}`;
            div.innerHTML = `<div class="msg-divider">${escapeHTML(msg.text)}</div>`;
            container.appendChild(div);
            return;
        }
        div.className = `message-wrapper ${msg.role}`;
        div.id = `msg_${msg.id}`;

        // 말풍선 클릭 시 모바일/데스크톱 도구 토글 지원
        div.onclick = (e) => {
            if (e.target.closest('button') || e.target.closest('.msg-attachments')) return;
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
            if (Array.isArray(msg.attachments) && msg.attachments.length) {
                const bubble = div.querySelector('.message-bubble');
                bubble.classList.add('has-attachments');
                if (!msg.text) bubble.classList.add('attachments-only');
                bubble.insertBefore(buildAttachmentsEl(msg.attachments), bubble.firstChild);
            }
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
    const useAttachments = typeof forcedText !== 'string' && pendingAttachments.length > 0;
    if (!actualText && !useAttachments) return;

    isSending = true;
    try {
        const room = state.rooms.find(r => r.id === state.activeRoomId);
        if (!room || room.isArchived) return; // OLD 보관방은 열람 전용: AI 응답 없음

        // 첨부: 전처리 완료를 기다린 뒤 성공한 파일만 메시지에 포함
        let sentAtts = [];
        let liveMedia = null;
        if (useAttachments) {
            const items = pendingAttachments.slice();
            await Promise.all(items.map(a => a.promise));
            sentAtts = items.filter(a => a.status === 'ready');
            if (!actualText && sentAtts.length === 0) return;
            await commitAttachments(sentAtts); // IndexedDB 저장 완료 후에만 AI 호출 시작
            liveMedia = new Map(sentAtts.map(a => [a.id, mediaCache.get(a.id)]).filter(e => e[1]));
            pendingAttachments = [];
            renderPendingBar();
        }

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
        if (sentAtts.length > 0) {
            userMsg.attachments = sentAtts.map(a => ({
                id: a.id, name: a.name, category: a.category, mimeType: a.mimeType, size: a.size, previewText: a.previewText || ''
            }));
        }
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
                const keyMap = KEY_MAP;
                const key = state.keys[keyMap[targetModel]];

                if (!key && (targetModel === 'Grok' || targetModel === 'Llama')) {
                    // Grok/Llama(Groq)는 실연동 전용: 키가 없으면 데모 대신 안내 말풍선
                    isNotice = true;
                    aiResponseText = t('keyNotice')(targetModel === 'Grok' ? 'Grok' : 'Groq');
                } else if (!key) {
                    await new Promise(r => setTimeout(r, 800));
                    const snippet = actualText.length > 30 ? actualText.substring(0, 30) + '...' : actualText;
                    aiResponseText = t('mockReply')(targetModel, snippet);
                } else {
                    aiResponseText = await callRealAPI(room, key, targetModel, null, liveMedia);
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
async function buildChatMessages(room, targetModel, liveMedia = null) {
    const out = [];
    for (const m of room.messages) {
        if (m.notice || m.divider) continue; // 키 안내 같은 시스템 안내 말풍선은 제외
        const sender = m.role === 'ai' ? (m.model || room.model) : null;
        const isOwn = sender === targetModel;
        const role = isOwn ? 'assistant' : 'user';
        // API 전송용: AI가 쓴 이전 메시지에는 항상 [모델명]: 태그를 붙인다 (화면 렌더링 텍스트는 별개)
        // Claude에는 대괄호 라벨 대신 "(Gemini 의견)" 형태로 전달해 다른 AI 대사를 이어 쓰는 현상을 차단
        let text = sender
            ? (targetModel === 'Claude' ? `(${sender} 의견) ${getDisplayText(m)}` : `[${sender}]: ${getDisplayText(m)}`)
            : m.text;
        let media = [];
        if (!sender && Array.isArray(m.attachments) && m.attachments.length) {
            const r = await buildAttachmentContext(m.attachments, targetModel, liveMedia);
            text = [text, ...r.lines].filter(Boolean).join('\n\n') || t('attachSent');
            media = r.media;
        }

        const last = out[out.length - 1];
        if (last && last.role === role) {
            last.content += `\n\n${text}`;
            if (media.length) last.media = (last.media || []).concat(media);
        } else {
            out.push({ role, content: text, media });
        }
    }
    // 토큰/요청 크기 보호: 이미지 프레임은 가장 최근 6장만 유지
    let imgBudget = 6;
    for (let i = out.length - 1; i >= 0; i--) {
        if (!out[i].media) continue;
        out[i].media = out[i].media.filter(x => x.type !== 'image' || imgBudget-- > 0);
    }

    if (out.length > 0 && out[0].role === 'assistant') {
        out.unshift({ role: 'user', content: '(대화 시작)' });
    }
    if (out.length === 0 || out[out.length - 1].role === 'assistant') {
        out.push({ role: 'user', content: '(이어서 답변해 주세요)' });
    }
    return out;
}

async function callRealAPI(room, key, targetModel, override = null, liveMedia = null) {
    // override: 내용정리처럼 방 히스토리 없이 단발 호출할 때 { sys, messages }
    const chatMessages = override ? override.messages : await buildChatMessages(room, targetModel, liveMedia);
    let sysPrompt = override ? override.sys : buildSystemPrompt(room, targetModel);
    if (!override && targetModel === 'Claude') {
        sysPrompt += '\n\n오직 너 자신(Claude)의 답변만 작성하라. 절대 [Gemini], [ChatGPT], [Grok], [Llama], [Nvidia] 등 다른 AI의 이름이나 대사를 대신 작성하지 마라.';
    } else if (!override && targetModel === 'Nvidia') {
        sysPrompt += '\n\n오직 너 자신(Nvidia)의 답변만 작성하라. 절대 [Gemini], [ChatGPT], [Claude], [Grok], [Llama] 등 다른 AI의 이름이나 대사를 대신 작성하지 마라.';
    }

    if (targetModel === 'Gemini') {
        const contents = chatMessages.map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }, ...(m.media || []).map(x => (
                { inline_data: { mime_type: x.mime, data: x.data } }
            ))]
        }));

        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${MODELS.Gemini}:generateContent`;
        const callGemini = (withThinking) => fetch(geminiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
            body: JSON.stringify({
                systemInstruction: { parts: [{ text: sysPrompt }] },
                contents,
                // 응답 속도 향상: 추론 강도 medium
                ...(withThinking ? { generationConfig: { thinkingConfig: { thinkingLevel: 'medium' } } } : {})
            })
        });
        let res = await callGemini(true);
        // 모델/엔드포인트가 thinkingConfig를 지원하지 않아 400이 나면 제거 후 1회만 재시도
        if (res.status === 400) res = await callGemini(false);
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(`Gemini API Error: ${errData.error?.message || res.status}`);
        }
        const data = await res.json();
        return data.candidates[0].content.parts.filter(p => !p.thought).map(p => p.text || '').join('');
    }
    else if (targetModel === 'ChatGPT') {
        const messages = [{ role: 'system', content: sysPrompt }, ...toOpenAIMessages(chatMessages)];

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
        const messages = chatMessages.map(m => {
            const imgs = (m.media || []).filter(x => x.type === 'image' && x.data);
            if (!imgs.length) return { role: m.role, content: m.content };
            return {
                role: m.role,
                content: [
                    ...imgs.map(x => ({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: x.data } })),
                    { type: 'text', text: m.content || '(첨부 이미지)' }
                ]
            };
        });
        const claudeImgs = messages.reduce((s, m) => s + (Array.isArray(m.content) ? m.content.length - 1 : 0), 0);
        if (claudeImgs) console.debug(`[Atalk] Claude request: ${claudeImgs} image block(s)`);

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
            // grok-3 계열은 이미지 입력을 지원하지 않으므로, 이미지가 포함된 요청만 비전 모델로 전송
            model: chatMessages.some(m => (m.media || []).some(x => x.type === 'image')) ? MODELS.GrokVision : MODELS.Grok,
            messages: [{ role: 'system', content: sysPrompt }, ...toOpenAIMessages(chatMessages)]
        });
    }
    else if (targetModel === 'Nvidia') {
        // 활성 모델이 없으면 /v1/models 목록에서 nvidia/ 채팅 모델을 자동 선택.
        // 모델이 종료(410)/없음(404)이면 목록의 다음 후보로 재시도, 성공한 모델은 세션 동안 기억
        if (!nvidiaLiveModel && nvidiaModelList.length === 0) nvidiaModelList = await discoverNvidiaModels(key);
        const candidates = [nvidiaLiveModel, ...nvidiaModelList].filter((m, i, arr) => m && arr.indexOf(m) === i);
        let lastErr = null;
        for (const model of candidates) {
            try {
                const text = await callOpenAICompatible({
                    label: 'NVIDIA NIM',
                    url: NVIDIA_ENDPOINT,
                    key,
                    model,
                    temperature: 0.7,
                    max_tokens: 1024,
                    messages: [{ role: 'system', content: sysPrompt }, ...chatMessages.map(m => ({ role: m.role, content: m.content }))]
                });
                nvidiaLiveModel = model;
                // 추론 모델의 <think>...</think> 블록 제거 (닫히지 않은 태그도 처리)
                const cleaned = text.replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/^[\s\S]*?<\/think>/i, '').replace(/<think>[\s\S]*$/i, '').trim();
                return cleaned || text.trim();
            } catch (e) {
                lastErr = e;
                if (!/HTTP (410|404)\b/.test(e.message)) throw e;
                if (model === nvidiaLiveModel) nvidiaLiveModel = null;
                console.warn(`NVIDIA NIM 모델 ${model} 사용 불가, 다음 모델로 재시도`, e);
            }
        }
        nvidiaModelList = []; // 다음 호출에서 모델 목록을 다시 조회
        throw lastErr;
    }
    else if (targetModel === 'Llama') {
        return callOpenAICompatible({
            label: 'Groq (Llama)',
            url: 'https://api.groq.com/openai/v1/chat/completions',
            key,
            model: MODELS.Llama,
            messages: [{ role: 'system', content: sysPrompt }, ...chatMessages.map(m => ({ role: m.role, content: m.content }))]
        });
    }
    return "Model not supported.";
}

/* OpenAI 호환 Chat Completions 공통 호출 (xAI Grok, Groq 경유 Llama) */
async function callOpenAICompatible({ label, url, key, model, messages, temperature, max_tokens, fallbackUrls = [] }) {
    let res;
    const body = { model, messages };
    if (temperature !== undefined) body.temperature = temperature;
    if (max_tokens !== undefined) body.max_tokens = max_tokens;
    const payload = JSON.stringify(body);
    // 네트워크/CORS 오류(fetch가 throw)일 때만 조용히 다음 경로로 순차 폴백
    let lastErr = null;
    for (const target of [url, ...fallbackUrls]) {
        try {
            res = await fetch(target, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
                body: payload
            });
            lastErr = null;
            break;
        } catch (e) {
            lastErr = e;
            console.warn(`${label}: ${target} 연결 실패, 다음 경로 시도`, e);
        }
    }
    if (lastErr || !res) {
        const tried = fallbackUrls.length ? ` (직접 호출 및 우회 경로 ${fallbackUrls.length}개 모두 실패)` : '';
        throw new Error(`${label} 연결 실패: 네트워크 또는 브라우저 CORS 차단일 수 있습니다${tried} (${lastErr ? lastErr.message : 'unknown'}).`);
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
   📌 압축메모 패널 / 🔍 방 내 검색 / [내용정리] (OLD 누적 + 서기 AI 압축)
========================================================================= */
const byId = (id) => document.getElementById(id);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const KEY_MAP = { Gemini: 'gemini', ChatGPT: 'openai', Claude: 'claude', Grok: 'grok', Llama: 'groq', Nvidia: 'nvidia' };

let memoPanelOpen = false;
let roomSearchOpen = false;
let roomSearchQuery = '';
let roomSearchMatches = [];
let roomSearchIdx = -1;
let progressState = null;

function resetRoomPanels() {
    clearPendingAttachments();
    memoPanelOpen = false;
    roomSearchOpen = false;
    roomSearchQuery = '';
    roomSearchMatches = [];
    roomSearchIdx = -1;
}

function setupMemoPanel(room) {
    const panel = byId('memoPanel');
    const ta = byId('memoTextarea');
    const btn = byId('btnPinMemo');
    const status = byId('memoStatus');
    if (!panel || !ta || !btn) return;
    ta.value = room.compressedMemo || '';

    const setOpen = (open) => {
        memoPanelOpen = open;
        panel.classList.toggle('open', open);
        if (open) ta.focus();
    };
    btn.onclick = () => setOpen(!memoPanelOpen);
    byId('btnMemoClose').onclick = () => setOpen(false);
    byId('btnMemoSave').onclick = () => {
        room.compressedMemo = ta.value.trim();
        saveState();
        const dot = btn.querySelector('.pin-dot');
        if (room.compressedMemo && !dot) {
            const s = document.createElement('span');
            s.className = 'pin-dot';
            btn.appendChild(s);
        } else if (!room.compressedMemo && dot) {
            dot.remove();
        }
        if (status) {
            status.textContent = t('memoSaved');
            setTimeout(() => { if (status) status.textContent = ''; }, 1800);
        }
    };
}

function setupRoomSearch(room) {
    const bar = byId('roomSearchBar');
    const input = byId('roomSearchInput');
    const count = byId('roomSearchCount');
    const btn = byId('btnRoomSearch');
    if (!bar || !input || !btn) return;
    input.value = roomSearchQuery;

    const updateCount = () => {
        count.textContent = roomSearchMatches.length ? `${roomSearchIdx + 1}/${roomSearchMatches.length}` : '0/0';
    };
    const focusMatch = () => {
        updateCount();
        if (roomSearchIdx < 0) return;
        const el = byId(`msg_${roomSearchMatches[roomSearchIdx]}`);
        if (!el) return;
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.remove('highlight-msg');
        void el.offsetWidth; // 애니메이션 재시작
        el.classList.add('highlight-msg');
        setTimeout(() => el.classList.remove('highlight-msg'), 2200);
    };
    const compute = (jump) => {
        const q = roomSearchQuery.trim().toLowerCase();
        roomSearchMatches = q
            ? room.messages.filter(m => `${m.text || ''}\n${getDisplayText(m)}\n${(m.attachments || []).map(a => a.name).join(' ')}`.toLowerCase().includes(q)).map(m => m.id)
            : [];
        if (roomSearchMatches.length === 0) roomSearchIdx = -1;
        else if (jump || roomSearchIdx < 0) roomSearchIdx = 0;
        else roomSearchIdx = Math.min(roomSearchIdx, roomSearchMatches.length - 1);
        if (jump) focusMatch(); else updateCount();
    };
    const step = (dir) => {
        if (roomSearchMatches.length === 0) return;
        const n = roomSearchMatches.length;
        roomSearchIdx = (roomSearchIdx + dir + n) % n;
        focusMatch();
    };
    const setOpen = (open) => {
        roomSearchOpen = open;
        bar.classList.toggle('open', open);
        if (open) {
            input.focus();
            input.select();
        } else {
            roomSearchQuery = '';
            roomSearchMatches = [];
            roomSearchIdx = -1;
            input.value = '';
            updateCount();
        }
    };

    btn.onclick = () => setOpen(!roomSearchOpen);
    byId('roomSearchClose').onclick = () => setOpen(false);
    byId('roomSearchPrev').onclick = () => step(-1);
    byId('roomSearchNext').onclick = () => step(1);
    input.addEventListener('input', () => { roomSearchQuery = input.value; compute(true); });
    input.addEventListener('keydown', (e) => {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === 'Enter') { e.preventDefault(); step(e.shiftKey ? -1 : 1); }
        else if (e.key === 'Escape') { setOpen(false); }
    });
    compute(false);
}

/* ---- 내용정리 진행 모달 ---- */
function setProgress(pct, key) {
    progressState = { pct, key };
    const fill = byId('progressFill');
    if (fill) fill.style.width = pct + '%';
    refreshProgressText();
}

function refreshProgressText() {
    if (!progressState) return;
    const text = byId('progressText');
    const pct = byId('progressPct');
    const title = byId('progressTitle');
    if (text) text.textContent = t(progressState.key);
    if (pct) pct.textContent = progressState.pct + '%';
    if (title) title.textContent = t('progressTitle');
}

/* 초대 순서대로 API 키가 있는 첫 AI를 서기로 선택, 실패하면 다음 AI로 폴백 */
async function runSecretarySummary(room, convo) {
    const lines = convo
        .filter(m => !m.notice && !String(m.text).startsWith('[Error]'))
        .map(m => `${m.role === 'user' ? t('sumMe') : (m.model || room.model)}: ${getDisplayText(m)}`);
    let transcript = lines.join('\n');
    if (transcript.length > 60000) transcript = transcript.slice(-60000);

    const content = `${t('sumExistingMemo')}\n${(room.compressedMemo || '').trim() || t('sumNone')}\n\n${t('sumConversation')}\n${transcript}\n\n${t('summarizePrompt')}`;
    const override = { sys: t('summarizePrompt'), messages: [{ role: 'user', content }] };

    let anyKey = false;
    for (const model of getRoomModels(room)) {
        const key = state.keys[KEY_MAP[model]];
        if (!key) continue;
        anyKey = true;
        try {
            const text = await callRealAPI(room, key, model, override);
            if (typeof text === 'string' && text.trim()) return { text: text.trim() };
        } catch (e) {
            console.warn(`Summary via ${model} failed, falling back`, e);
        }
    }
    return { reason: anyKey ? 'failed' : 'nokey' };
}

async function summarizeRoom() {
    if (isSending) return;
    const room = state.rooms.find(r => r.id === state.activeRoomId);
    if (!room || room.isArchived) return;
    const convo = room.messages.filter(m => !m.divider);
    if (convo.length === 0) { alert(t('nothingToSummarize')); return; }
    if (!confirm(t('confirmSummarize'))) return;

    isSending = true;
    const modal = byId('progressModal');
    byId('progressFill').style.width = '0%';
    modal.classList.add('active');
    let skipReason = null;
    let errorMsg = null;

    try {
        // ① 30%: OLD 폴더에 동일 이름 보관방을 찾아(없으면 생성) 대화 전체를 누적
        setProgress(30, 'progress1');
        await sleep(450);
        let archive = state.rooms.find(r => r.isArchived && r.name === room.name);
        if (!archive) {
            archive = {
                id: generateId(),
                emoji: room.emoji,
                name: room.name,
                model: room.model,
                models: getRoomModels(room).slice(),
                systemPrompt: room.systemPrompt,
                rolePrompts: JSON.parse(JSON.stringify(room.rolePrompts || {})),
                compressedMemo: '',
                isArchived: true,
                messages: []
            };
            state.rooms.push(archive);
        }
        const stamp = new Date().toLocaleString(state.lang === 'kr' ? 'ko-KR' : 'en-US');
        archive.messages.push({ id: generateId(), role: 'ai', divider: true, text: t('oldDivider')(stamp), timestamp: Date.now() });
        convo.forEach(m => {
            const copy = JSON.parse(JSON.stringify(m));
            copy.id = generateId();
            archive.messages.push(copy);
        });
        saveState();
        renderSidebarRooms();

        // ② 70%: 서기 AI 압축 요약
        setProgress(70, 'progress2');
        const result = await runSecretarySummary(room, convo);

        // ③ 100%: 메모 저장 + 대화 비우기 (요약 실패/키 없음이면 백업만 완료하고 대화 유지)
        if (result.text) {
            room.compressedMemo = result.text;
            room.messages = [];
            saveState();
            setProgress(100, 'progress3');
            renderSidebarRooms();
            renderChatArea();
        } else {
            skipReason = result.reason;
            setProgress(100, 'progressBackupOnly');
        }
        await sleep(800);
    } catch (e) {
        console.error('Summarize error', e);
        errorMsg = e && e.message ? e.message : String(e);
    } finally {
        modal.classList.remove('active');
        progressState = null;
        isSending = false;
    }

    if (errorMsg) alert(`[Error] ${errorMsg}`);
    else if (skipReason === 'nokey') alert(t('summarySkippedNoKey'));
    else if (skipReason === 'failed') alert(t('summaryAllFailed'));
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
                    <div class="search-result-meta">${t('searchMetaRoom')}</div>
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
                const sender = msg.divider ? '' : (msg.role === 'user' ? t('me') : (msg.model || room.model));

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
    navigator.clipboard.writeText(msg.text || getDisplayText(msg)).then(() => alert(t('copied')));
};

window.openForwardModal = (msgId) => {
    const room = state.rooms.find(r => r.id === state.activeRoomId);
    currentForwardMessage = room.messages.find(m => m.id === msgId);

    const list = document.getElementById('forwardList');
    list.innerHTML = '';

    const otherRooms = state.rooms.filter(r => r.id !== state.activeRoomId && !r.isArchived);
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

function fillRoomFolderSelect(selected) {
    const sel = document.getElementById('inputRoomFolder');
    if (!sel) return;
    sel.innerHTML = '';
    const opt = (v, label) => { const o = document.createElement('option'); o.value = v; o.textContent = label; sel.appendChild(o); };
    opt('', '🗂 ' + tf('미분류', 'Uncategorized'));
    state.folders.forEach(f => opt(f.id, '📁 ' + f.name));
    sel.value = selected || '';
}

document.getElementById('btnCreateRoom').onclick = () => {
    currentEditRoomId = null;
    fillRoomFolderSelect('');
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
    fillRoomFolderSelect(roomFolderOf(room));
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
    const folderSel = document.getElementById('inputRoomFolder');
    const folderId = (folderSel && state.folders.some(f => f.id === folderSel.value)) ? folderSel.value : '';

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
        if (folderId) room.folderId = folderId; else delete room.folderId;
    } else {
        const newRoom = { id: generateId(), emoji, name, model, models: [model], systemPrompt, rolePrompts: {}, compressedMemo: '', isArchived: false, messages: [] };
        if (folderId) newRoom.folderId = folderId;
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
        const next = state.rooms.find(r => !r.isArchived) || state.rooms[0];
        state.activeRoomId = next ? next.id : null;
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
        name.innerHTML = `${getModelAvatarIcon(model)} ${escapeHTML(model)}`;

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
    document.getElementById('keyNvidia').value = state.keys.nvidia || '';
    document.getElementById('settingsModal').classList.add('active');
};

document.getElementById('closeSettingsModal').onclick = () => document.getElementById('settingsModal').classList.remove('active');
document.getElementById('btnCancelSettings').onclick = () => document.getElementById('settingsModal').classList.remove('active');

document.getElementById('btnNewFolder').onclick = createFolder;
(function initRoomFilter() {
    const inp = document.getElementById('roomFilterInput');
    const clr = document.getElementById('btnClearRoomFilter');
    if (!inp || !clr) return;
    inp.addEventListener('input', renderSidebarRooms);
    inp.addEventListener('compositionend', renderSidebarRooms);
    clr.onclick = () => { inp.value = ''; renderSidebarRooms(); inp.focus(); };
})();

document.getElementById('btnRefreshModels').onclick = refreshAiModels;
document.getElementById('closeModelRefreshModal').onclick = () => document.getElementById('modelRefreshModal').classList.remove('active');

document.getElementById('btnSaveSettings').onclick = () => {
    state.keys.gemini = document.getElementById('keyGemini').value.trim();
    state.keys.openai = document.getElementById('keyOpenAI').value.trim();
    state.keys.claude = document.getElementById('keyClaude').value.trim();
    state.keys.grok = document.getElementById('keyGrok').value.trim();
    state.keys.groq = document.getElementById('keyGroq').value.trim();
    state.keys.nvidia = document.getElementById('keyNvidia').value.trim();
    saveState();
    document.getElementById('settingsModal').classList.remove('active');
};

document.getElementById('btnExport').onclick = () => {
    // 보안: 백업 파일에는 API 키를 포함하지 않는다
    const exportData = { ...state, keys: { gemini: '', openai: '', claude: '', grok: '', groq: '', nvidia: '' } };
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

/* =========================================================================
   📎 멀티모달 첨부 (이미지 / 문서·코드 / 오디오 / 동영상)
   - 메시지(localStorage)에는 메타데이터만, 무거운 페이로드는 IndexedDB(Atalk_Media_DB/media)에 저장
========================================================================= */
const ATTACH_MAX = 5;
const DOC_EXTS = ['txt', 'md', 'csv', 'json', 'py', 'js', 'html', 'css', 'xml', 'log', 'pdf', 'pptx'];
const AUDIO_EXTS = { mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4', ogg: 'audio/ogg' };
const VIDEO_EXTS = { mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime' };
const ATTACH_CATEGORIES = ['image', 'document', 'audio', 'video'];
const ATTACH_ICONS = { image: '🖼', document: '📄', audio: '🎵', video: '🎬' };
const DOC_MAX_CHARS = 15000;
const AUDIO_MAX_BYTES = 20 * 1024 * 1024; // Gemini inline_data 요청 한도 보호
const PDFJS_WORKER_URL = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

let pendingAttachments = [];
const mediaCache = new Map();   // id -> 전체 페이로드 레코드 (현재 세션 메모리, 오디오 Base64 포함)
const sessionUrls = new Map();  // id -> ObjectURL (오디오/동영상 재생용, 세션 종료 시 만료)

/* ---- 저장된 메타데이터 방어 정규화 (백업 복원/구버전 데이터에서도 안전) ---- */
function sanitizeAttachments(list) {
    if (!Array.isArray(list)) return [];
    return list.filter(a => a && typeof a === 'object' && typeof a.name === 'string').map(a => ({
        id: typeof a.id === 'string' && a.id ? a.id : generateId(),
        name: a.name,
        category: ATTACH_CATEGORIES.includes(a.category) ? a.category : 'document',
        mimeType: typeof a.mimeType === 'string' ? a.mimeType : '',
        size: Number(a.size) || 0,
        previewText: typeof a.previewText === 'string' ? a.previewText.slice(0, 300) : ''
    }));
}

/* ---- IndexedDB ---- */
let mediaDBPromise = null;
function openMediaDB() {
    if (mediaDBPromise) return mediaDBPromise;
    mediaDBPromise = new Promise((resolve) => {
        try {
            if (!window.indexedDB) return resolve(null);
            const req = indexedDB.open('Atalk_Media_DB', 1);
            req.onupgradeneeded = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains('media')) db.createObjectStore('media', { keyPath: 'id' });
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => resolve(null);
            req.onblocked = () => resolve(null);
        } catch (e) { resolve(null); }
    });
    return mediaDBPromise;
}

async function mediaPut(record) {
    const db = await openMediaDB();
    if (!db) return false;
    return new Promise((resolve) => {
        try {
            const tx = db.transaction('media', 'readwrite');
            tx.objectStore('media').put(record);
            tx.oncomplete = () => resolve(true);
            tx.onerror = tx.onabort = () => resolve(false);
        } catch (e) { resolve(false); }
    });
}

async function mediaGet(id) {
    if (mediaCache.has(id)) return mediaCache.get(id);
    const db = await openMediaDB();
    if (!db) return null;
    return new Promise((resolve) => {
        try {
            const req = db.transaction('media', 'readonly').objectStore('media').get(id);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => resolve(null);
        } catch (e) { resolve(null); }
    });
}

/* ---- 알림 토스트 ---- */
function notifyAttach(msg) {
    const el = document.createElement('div');
    el.className = 'attach-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3200);
}

/* ---- 카테고리 판별 ---- */
function fileExt(name) {
    const m = /\.([A-Za-z0-9]+)$/.exec(name || '');
    return m ? m[1].toLowerCase() : '';
}

function detectCategory(file) {
    const type = file.type || '';
    const ext = fileExt(file.name);
    if (type.startsWith('image/')) return 'image';
    if (type.startsWith('audio/') || AUDIO_EXTS[ext]) return 'audio';
    if (type.startsWith('video/') || VIDEO_EXTS[ext]) return 'video';
    if (DOC_EXTS.includes(ext)) return 'document';
    return null;
}

/* ---- 전처리 공통 유틸 ---- */
function readFile(file, mode) {
    return new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = () => reject(r.error || new Error('read failed'));
        if (mode === 'text') r.readAsText(file); else r.readAsDataURL(file);
    });
}

function waitEvent(el, name, timeout) {
    return new Promise((resolve, reject) => {
        const done = (fn, v) => { clearTimeout(timer); el.removeEventListener(name, onOk); el.removeEventListener('error', onErr); fn(v); };
        const onOk = () => done(resolve);
        const onErr = () => done(reject, new Error('media error'));
        const timer = setTimeout(() => done(reject, new Error(`timeout: ${name}`)), timeout);
        el.addEventListener(name, onOk);
        el.addEventListener('error', onErr);
    });
}

function drawToJpeg(source, sw, sh, maxWidth, quality) {
    const scale = Math.min(1, maxWidth / sw);
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(sw * scale));
    canvas.height = Math.max(1, Math.round(sh * scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff'; // 투명 PNG가 검게 변환되지 않도록 흰 배경
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', quality);
}

function truncateDoc(text) {
    text = String(text || '').trim();
    return text.length > DOC_MAX_CHARS ? text.slice(0, DOC_MAX_CHARS) + t('attachTruncated') : text;
}

async function processImage(item) {
    const url = URL.createObjectURL(item.file);
    try {
        const img = new Image();
        img.src = url;
        await waitEvent(img, 'load', 15000);
        const dataUrl = drawToJpeg(img, img.naturalWidth, img.naturalHeight, 1024, 0.8);
        item.thumb = dataUrl;
        item.mimeType = 'image/jpeg';
        item.payload = { data: dataUrl.split(',')[1] };
    } finally {
        URL.revokeObjectURL(url);
    }
}

async function extractPdfText(file) {
    if (!window.pdfjsLib) return '';
    try {
        if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
            // 크로스 오리진 워커 제한을 피하기 위한 Blob 래퍼
            const blob = new Blob([`importScripts("${PDFJS_WORKER_URL}");`], { type: 'text/javascript' });
            pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(blob);
        }
        const work = (async () => {
            const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
            let out = '';
            for (let p = 1; p <= pdf.numPages && out.length < DOC_MAX_CHARS; p++) {
                const page = await pdf.getPage(p);
                const tc = await page.getTextContent();
                out += tc.items.map(i => i.str || '').join(' ') + '\n';
            }
            return out.trim();
        })();
        return await Promise.race([work, new Promise((_, rej) => setTimeout(() => rej(new Error('pdf timeout')), 30000))]);
    } catch (e) {
        console.warn('PDF extraction failed', e);
        return '';
    }
}

async function extractPptxText(file) {
    if (!window.JSZip) return '';
    try {
        const zip = await JSZip.loadAsync(await file.arrayBuffer());
        const slides = Object.keys(zip.files)
            .map(n => ({ n, m: /^ppt\/slides\/slide(\d+)\.xml$/.exec(n) }))
            .filter(x => x.m)
            .sort((a, b) => Number(a.m[1]) - Number(b.m[1]));
        const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
        let out = '';
        for (const s of slides) {
            const xml = await zip.files[s.n].async('string');
            const texts = [];
            xml.replace(/<a:t(?:\s[^>]*)?>([^<]*)<\/a:t>/g, (_, v) => { texts.push(decode(v)); return ''; });
            out += `[Slide ${Number(s.m[1])}]\n${texts.join(' ')}\n`;
            if (out.length > DOC_MAX_CHARS) break;
        }
        return out.trim();
    } catch (e) {
        console.warn('PPTX extraction failed', e);
        return '';
    }
}

async function processDocument(item) {
    const ext = fileExt(item.name);
    let text;
    if (ext === 'pdf') {
        text = await extractPdfText(item.file);
        if (!text) text = t('attachPdfFallback');
    } else if (ext === 'pptx') {
        text = await extractPptxText(item.file);
        if (!text) text = t('attachPdfFallback').replace('PDF', 'PPTX');
    } else {
        text = await readFile(item.file, 'text');
    }
    text = truncateDoc(text);
    item.payload = { text };
    item.previewText = text.slice(0, 200);
}

async function processAudio(item) {
    item.url = URL.createObjectURL(item.file);
    item.mimeType = item.file.type || AUDIO_EXTS[fileExt(item.name)] || 'audio/mpeg';
    const dataUrl = await readFile(item.file, 'dataurl');
    item.payload = { audioB64: String(dataUrl).split(',')[1] || '' };
}

async function captureVideoFrames(url) {
    const v = document.createElement('video');
    v.muted = true;
    v.preload = 'auto';
    v.playsInline = true;
    try {
        v.src = url;
        await waitEvent(v, 'loadedmetadata', 15000);
        const dur = v.duration;
        if (!isFinite(dur) || dur <= 0) throw new Error('invalid duration');
        const frames = [];
        for (const pct of [0.15, 0.5, 0.85]) {
            try {
                const seeked = waitEvent(v, 'seeked', 8000);
                v.currentTime = dur * pct;
                await seeked;
                if (v.videoWidth) frames.push(drawToJpeg(v, v.videoWidth, v.videoHeight, 768, 0.8));
            } catch (e) { console.warn('frame capture failed', e); }
        }
        return frames;
    } finally {
        v.removeAttribute('src');
        v.load();
    }
}

async function processVideo(item) {
    item.url = URL.createObjectURL(item.file);
    item.mimeType = item.file.type || VIDEO_EXTS[fileExt(item.name)] || 'video/mp4';
    let frames = [];
    try { frames = await captureVideoFrames(item.url); } catch (e) { console.warn('video frames unavailable', e); }
    item.payload = { frames: frames.map(f => f.split(',')[1]) };
    item.thumb = frames[0] || '';
}

function processAttachment(item) {
    if (item.category === 'image') return processImage(item);
    if (item.category === 'document') return processDocument(item);
    if (item.category === 'audio') return processAudio(item);
    return processVideo(item);
}

/* ---- 대기 중 첨부 관리 ---- */
function addAttachments(files) {
    const room = state.rooms.find(r => r.id === state.activeRoomId);
    if (!room || room.isArchived || !files || files.length === 0) return;
    let overflow = false;
    for (const file of files) {
        if (pendingAttachments.length >= ATTACH_MAX) { overflow = true; break; }
        const category = detectCategory(file);
        if (!category) { notifyAttach(t('attachUnsupported')(file.name)); continue; }
        if (category === 'audio' && file.size > AUDIO_MAX_BYTES) { notifyAttach(t('attachAudioTooBig')(file.name)); continue; }
        const item = {
            id: generateId(), file, name: file.name || `pasted-${Date.now()}`, category,
            mimeType: file.type || '', size: file.size, previewText: '',
            status: 'processing', payload: null, thumb: '', url: ''
        };
        item.promise = processAttachment(item)
            .then(() => { item.status = 'ready'; })
            .catch((e) => {
                console.warn('attachment failed', e);
                item.status = 'error';
                if (item.url) URL.revokeObjectURL(item.url);
                notifyAttach(t('attachFailed')(item.name));
                pendingAttachments = pendingAttachments.filter(a => a !== item);
            })
            .then(renderPendingBar);
        pendingAttachments.push(item);
    }
    if (overflow) notifyAttach(t('attachMax'));
    renderPendingBar();
}

function removePendingAttachment(id) {
    const item = pendingAttachments.find(a => a.id === id);
    if (item && item.url) URL.revokeObjectURL(item.url);
    pendingAttachments = pendingAttachments.filter(a => a.id !== id);
    renderPendingBar();
}

function clearPendingAttachments() {
    pendingAttachments.forEach(a => { if (a.url) URL.revokeObjectURL(a.url); });
    pendingAttachments = [];
}

function renderPendingBar() {
    const bar = byId('pendingBar');
    if (!bar) return;
    bar.innerHTML = '';
    bar.classList.toggle('has-items', pendingAttachments.length > 0);
    pendingAttachments.forEach(a => {
        const chip = document.createElement('div');
        chip.className = 'pending-chip ' + a.category + (a.status === 'processing' ? ' processing' : '');
        if (a.thumb) {
            const img = document.createElement('img');
            img.src = a.thumb;
            img.alt = '';
            chip.appendChild(img);
        } else {
            const ic = document.createElement('span');
            ic.className = 'pending-icon';
            ic.textContent = ATTACH_ICONS[a.category] || '📎';
            chip.appendChild(ic);
        }
        const nm = document.createElement('span');
        nm.className = 'pending-name';
        nm.textContent = a.status === 'processing' ? `${a.name} · ${t('attachProcessing')}` : a.name;
        nm.title = a.name;
        chip.appendChild(nm);
        const x = document.createElement('button');
        x.type = 'button';
        x.className = 'pending-remove';
        x.title = t('attachRemove');
        x.textContent = '✕';
        x.onclick = () => removePendingAttachment(a.id);
        chip.appendChild(x);
        bar.appendChild(chip);
    });
}

/* 전송 확정: 페이로드를 세션 메모리 + IndexedDB에 저장 (오디오는 IndexedDB에 메타데이터만) */
async function commitAttachments(items) {
    await Promise.all(items.map(async (a) => {
        const record = { id: a.id, name: a.name, category: a.category, mimeType: a.mimeType, ...(a.payload || {}) };
        mediaCache.set(a.id, record);
        if (a.url) { sessionUrls.set(a.id, a.url); a.url = ''; }
        const { audioB64, ...persisted } = record;
        await mediaPut(persisted);
    }));
}

/* ---- AI 전송용 컨텍스트 조립 ---- */
async function buildAttachmentContext(atts, model, liveMedia = null) {
    const lines = [];
    const media = [];
    const vision = model !== 'Llama' && model !== 'Nvidia'; // 텍스트 전용 모델은 이미지 제외 + 안내 문구
    for (const a of atts) {
        // 방금 전송한 첨부는 메모리의 원본 레코드를 우선 사용 (IndexedDB 읽기 타이밍과 무관)
        const rec = (liveMedia && liveMedia.get(a.id)) || await mediaGet(a.id);
        if (a.category === 'document') {
            let text = (rec && rec.text) || a.previewText || '';
            // Groq(Llama)는 분당 토큰 한도(8,000 TPM)가 작아 문서 텍스트를 4,000자로 제한
            if (model === 'Llama' && text.length > 4000) text = text.slice(0, 4000) + '\n(이하 생략 - 토큰 한도 보호)';
            lines.push(`${t('attachDocHeader')(a.name)}\n${text}`);
        } else if (a.category === 'image' || a.category === 'video') {
            const frames = !rec ? [] : (a.category === 'image' ? [rec.data] : (rec.frames || [])).filter(Boolean);
            if (!vision || frames.length === 0) {
                lines.push(t('attachNoVision')(a.name));
            } else {
                if (a.category === 'video') lines.push(t('attachVideoFrames')(a.name));
                frames.forEach(f => media.push({ type: 'image', mime: 'image/jpeg', data: f }));
            }
        } else if (a.category === 'audio') {
            if (model === 'Gemini' && rec && rec.audioB64) {
                media.push({ type: 'audio', mime: rec.mimeType || a.mimeType || 'audio/mpeg', data: rec.audioB64 });
            } else {
                lines.push(t('attachAudioNote')(a.name));
            }
        }
    }
    return { lines, media };
}

/* OpenAI/xAI 규격: content를 문자열로 평탄화하지 않고 [text, image_url...] 배열 그대로 전달 */
function toOpenAIMessages(msgs) {
    const out = msgs.map(m => {
        const imgs = (m.media || []).filter(x => x.type === 'image' && x.data);
        if (!imgs.length) return { role: m.role, content: m.content };
        return {
            role: m.role,
            content: [
                { type: 'text', text: m.content || '(첨부 이미지)' },
                ...imgs.map(x => ({ type: 'image_url', image_url: { url: `data:image/jpeg;base64,${x.data}` } }))
            ]
        };
    });
    const n = out.reduce((s, m) => s + (Array.isArray(m.content) ? m.content.length - 1 : 0), 0);
    if (n) console.debug(`[Atalk] OpenAI-compatible request: ${n} image block(s)`);
    return out;
}

/* ---- 말풍선 렌더링 ---- */
function openLightbox(src) {
    let box = byId('attLightbox');
    if (!box) {
        box = document.createElement('div');
        box.id = 'attLightbox';
        box.className = 'att-lightbox';
        box.innerHTML = '<img alt=""><button type="button" class="att-lightbox-close">✕</button>';
        box.onclick = () => box.classList.remove('open');
        document.body.appendChild(box);
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') box.classList.remove('open'); });
    }
    box.querySelector('img').src = src;
    box.querySelector('.att-lightbox-close').title = t('attachClose');
    box.classList.add('open');
}

function makeAttChip(a, suffix) {
    const chip = document.createElement('span');
    chip.className = 'att-chip';
    chip.textContent = `${ATTACH_ICONS[a.category] || '📎'} ${a.name}${suffix ? ` (${suffix})` : ''}`;
    return chip;
}

function buildAttachmentsEl(atts) {
    const wrap = document.createElement('div');
    wrap.className = 'msg-attachments';
    const grid = document.createElement('div');
    grid.className = 'att-grid';
    atts.forEach(a => {
        if (a.category === 'image') {
            const holder = document.createElement('span');
            holder.className = 'att-img-holder';
            grid.appendChild(holder);
            mediaGet(a.id).then(rec => {
                if (rec && rec.data) {
                    const img = document.createElement('img');
                    img.className = 'att-thumb';
                    img.alt = a.name;
                    img.src = `data:image/jpeg;base64,${rec.data}`;
                    img.onclick = (e) => { e.stopPropagation(); openLightbox(img.src); };
                    holder.appendChild(img);
                } else {
                    holder.appendChild(makeAttChip(a, t('attachNoImage')));
                }
            });
        } else if (a.category === 'document') {
            const box = document.createElement('div');
            box.className = 'att-doc';
            const badge = document.createElement('button');
            badge.type = 'button';
            badge.className = 'att-chip att-doc-badge';
            badge.title = t('attachExpand');
            badge.textContent = `📄 ${a.name}`;
            const body = document.createElement('pre');
            body.className = 'att-doc-body';
            let loaded = false;
            badge.onclick = async (e) => {
                e.stopPropagation();
                if (!loaded) {
                    loaded = true;
                    const rec = await mediaGet(a.id);
                    body.textContent = (rec && rec.text) || a.previewText || t('attachNoText');
                }
                body.classList.toggle('open');
            };
            box.appendChild(badge);
            box.appendChild(body);
            wrap.appendChild(box);
        } else if (a.category === 'audio' || a.category === 'video') {
            const url = sessionUrls.get(a.id);
            const item = document.createElement('div');
            item.className = 'att-player';
            if (url) {
                const el = document.createElement(a.category === 'audio' ? 'audio' : 'video');
                el.controls = true;
                el.src = url;
                el.preload = 'metadata';
                const cap = document.createElement('div');
                cap.className = 'att-player-name';
                cap.textContent = `${ATTACH_ICONS[a.category]} ${a.name}`;
                item.appendChild(el);
                item.appendChild(cap);
            } else {
                item.appendChild(makeAttChip(a, t('attachExpired')));
            }
            wrap.appendChild(item);
        } else {
            wrap.appendChild(makeAttChip(a, ''));
        }
    });
    if (grid.children.length) wrap.insertBefore(grid, wrap.firstChild);
    return wrap;
}

/* ---- #chatArea 드래그 앤 드롭 ---- */
function initAttachments() {
    const area = byId('chatArea');
    if (!area) return;
    let depth = 0;
    const hasFiles = (e) => e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files');
    const canDrop = () => { const r = state.rooms.find(x => x.id === state.activeRoomId); return !!r && !r.isArchived; };
    const clear = () => { depth = 0; area.classList.remove('drag-over'); };
    area.addEventListener('dragenter', (e) => {
        if (!hasFiles(e)) return;
        e.preventDefault();
        depth++;
        if (canDrop()) {
            area.setAttribute('data-drop-hint', t('attachDropHint'));
            area.classList.add('drag-over');
        }
    });
    area.addEventListener('dragover', (e) => {
        if (!hasFiles(e)) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = canDrop() ? 'copy' : 'none';
    });
    area.addEventListener('dragleave', (e) => {
        if (!hasFiles(e)) return;
        depth = Math.max(0, depth - 1);
        if (depth === 0) area.classList.remove('drag-over');
    });
    area.addEventListener('drop', (e) => {
        if (!hasFiles(e)) return;
        e.preventDefault();
        clear();
        if (canDrop()) addAttachments(Array.from(e.dataTransfer.files));
    });
    window.addEventListener('dragend', clear);
}

function init() {
    loadState();
    initAttachments();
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