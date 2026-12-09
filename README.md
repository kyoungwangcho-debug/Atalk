# A톡 (Atalk) — Topic-Isolated 6-AI Group Messenger (v1.8)

**A톡(Atalk)** is a serverless, local-first multi-AI group chat web application built with standalone HTML and Vanilla JavaScript. Run **Gemini, ChatGPT, Claude, Grok, Llama, and Nvidia** simultaneously inside topic-isolated rooms, organize conversations into folders, assign custom personas per AI in every room, and orchestrate multi-agent discussions with zero backend servers.

**A톡(Atalk)**은 별도의 백엔드 서버 설치 없이 브라우저만으로 구동되는 초경량 로컬 우선(Local-First) 멀티 AI 그룹 메신저입니다. **Gemini, ChatGPT, Claude, Grok, Llama, Nvidia 6대 글로벌 AI**를 주제별 대화방에 초대해 각기 다른 역할을 부여하고, 폴더별 체계적인 분류와 함께 한 화면에서 실시간 협업·토론을 지휘할 수 있습니다.

**"Creation begins with relentless thought.**
> **Atalk expands your thinking and turns fleeting inspiration into lasting assets."**
>
> *"창작은 멈추지 않는 사유에서 시작됩니다.*
> *Atalk은 생각을 넓히고, 스치는 영감을 자산으로 남깁니다."*

---

## ✨ Key Features / 주요 기능

* **6-AI Simultaneous Orchestration (6대 AI 통합 구동):**
  * **Google Gemini** (`gemini-2.5-pro` / `gemini-2.5-flash`)
  * **OpenAI ChatGPT** (Dynamic latest GPT models)
  * **Anthropic Claude** (`claude-opus-4-6` / `claude-sonnet-4-6`)
  * **xAI Grok** (`grok-4` / `grok-3-latest`)
  * **Meta Llama via Groq** (`openai/gpt-oss-120b` / `llama-4-scout`)
  * **NVIDIA NIM** (`nvidia/nemotron-3-ultra-550b-a55b` & dynamic catalog)
* **One-Click Dynamic Model Auto-Update (AI 모델 원클릭 최신화):**
  * Fetch and apply the latest models directly from each provider's API using your registered keys—no manual code edits required.
* **Folder Organization & Quick Room Filter (폴더 분류 및 채팅방 빠른 찾기):**
  * Group rooms into collapsible custom folders (`+ 새 폴더`), move rooms via hover/context menu, and filter room titles in real time alongside full-text message search.
* **Topic-Isolated Rooms & Archiving (주제별 완벽 격리 대화방 및 보관함):**
  * Create dedicated rooms for coding, creative writing, market research, or brainstorming—each maintaining independent context, system instructions, member lists, and an `OLD 채팅` archive.
* **Per-Room Role Matrix (방별 AI 맞춤 역할 배정):**
  * Assign distinct personas and expertise to each AI inside each room (e.g., *Architect*, *Devil's Advocate*, *Copywriter*) via the 🎭 **역할 (Roles)** matrix.
* **Precision Pinpoint Calling & `@` Mentions (상단 2×3 핀셋 호출 및 멘션):**
  * Toggle individual AIs ON/OFF directly from the header `[참여]` grid (`Alt + 1~6`) or use `@AI` mentions to call specific AIs or trigger multi-AI relay responses on demand.
* **Zero-Server BYOK Security (무서버 로컬 스토리지 보안):**
  * Bring Your Own Key (BYOK). All API keys, folder structures, and chat histories are stored strictly in your local browser's `localStorage`—never transmitted to any third-party intermediary server.
* **Portable JSON Backup & Restore (원클릭 백업 및 복원):**
  * Export and restore all rooms, folders, roles, and conversation logs via local JSON snapshots, plus bilingual UI toggle (`한 / EN`), Dark/Light themes, and a resizable sidebar.

---

## 🚀 Quick Start / 실행 방법

1. Download `Atalk.html` and `atalk.js` into the same local folder (or clone this repository).
2. Double-click **`Atalk.html`** to open it in any modern desktop or mobile browser (Chrome, Edge, Safari, Firefox).
3. Click the **⚙️ Settings** icon in the bottom-left rail, enter one or more API keys, and optionally click **`🔄 AI 모델 최신화`** to load the latest models. *(A built-in Demo Mode also works out of the box without API keys.)*
4. Create rooms, organize them with **`+ 새 폴더`**, assign roles via **🎭 역할**, and start your multi-AI session.

---

## 📄 License / 라이선스

This project is distributed under the terms specified in the [`LICENSE`](./LICENSE) file in this repository (non-commercial use permitted; commercial redistribution prohibited without permission).
