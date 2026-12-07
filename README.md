# A톡 (Atalk) — Topic-Isolated 5-AI Group Messenger (v1.1)

**A톡(Atalk)** is a serverless, local-first multi-AI group chat web application built with standalone HTML and Vanilla JavaScript. Run **Gemini, ChatGPT, Claude, Grok, and Llama** simultaneously inside topic-isolated rooms, assign custom personas per AI in every room, and orchestrate multi-agent discussions with zero backend servers.

**A톡(Atalk)**은 별도의 백엔드 서버 설치 없이 브라우저만으로 구동되는 초경량 로컬 우선(Local-First) 멀티 AI 그룹 메신저입니다. **Gemini, ChatGPT, Claude, Grok, Llama 5대 글로벌 AI**를 주제별 대화방에 초대해 각기 다른 역할을 부여하고, 한 화면에서 실시간 협업·토론을 지휘할 수 있습니다.

---

## ✨ Key Features / 주요 기능

* **5-AI Simultaneous Orchestration (5대 AI 통합 구동):**
  * **Google Gemini** (`gemini-2.5-flash`)
  * **OpenAI ChatGPT** (`gpt-4o-mini` / `gpt-4o`)
  * **Anthropic Claude** (`claude-sonnet-4-5`)
  * **xAI Grok** (`grok-3-latest`)
  * **Meta Llama via Groq** (`openai/gpt-oss-120b` / `llama-4-scout`)
* **Topic-Isolated Rooms (주제별 완벽 격리 대화방):** Create dedicated rooms for coding, creative writing, market research, or brainstorming—each maintaining independent context, system instructions, and member lists.
* **Per-Room Role Matrix (방별 AI 맞춤 역할 배정):** Assign distinct personas and expertise to each AI inside each room (e.g., *Architect*, *Devil's Advocate*, *Copywriter*) via the `🎭 역할 (Roles)` matrix.
* **Precision Pinpoint Calling (상단 2×3 핀셋 선택 호출):** Toggle individual AIs ON/OFF directly from the header `[참여]` grid to call one specific AI or trigger multi-AI relay responses on demand.
* **Zero-Server BYOK Security (무서버 로컬 스토리지 보안):** Bring Your Own Key (BYOK). All API keys and chat histories are stored strictly in your local browser's `localStorage`—never transmitted to any third-party intermediary server.
* **Portable JSON Backup & Restore (원클릭 백업 및 복원):** Export and restore all rooms, roles, and conversation logs via local JSON snapshots (API keys excluded for safety).

---

## 🚀 Quick Start / 빠른 시작 가이드

1. **Download:** Click `Code` → `Download ZIP` (or clone this repository) and extract `Atalk.html` and `atalk.js` into the same folder.
   * 우측 상단 `Code` → `Download ZIP`을 눌러 압축을 풀고, `Atalk.html`과 `atalk.js`를 같은 폴더에 둡니다.
2. **Launch:** Double-click **`Atalk.html`** to open it directly in Chrome, Edge, or any modern web browser. No Node.js, Python, or server setup required.
   * 별도 프로그램 설치 없이 **`Atalk.html`** 파일을 더블클릭해 브라우저(Chrome/Edge 권장)로 엽니다.
3. **Configure API Keys:** Click the gear icon (`⚙️`) on the bottom-left sidebar and enter your API keys for the AI models you wish to use.
   * 좌측 하단 톱니바퀴(`⚙️`)를 눌러 사용할 AI 모델의 API 키를 입력하고 저장합니다.
4. **Invite & Chat:** Create a room (`+`), invite AIs (`+ AI 초대`), assign roles (`🎭 역할`), and start orchestrating.
   * 새 방(`+`)을 만들고 원하는 AI를 초대한 뒤 역할을 배정해 대화를 시작하세요.

---

## 📂 Project Structure / 파일 구성

* **`Atalk.html`** — Main UI layout, Light/Dark themes, and modals
* **`atalk.js`** — Multi-AI API adapters, state engine, and role matrix logic
* **`README.md`** — Documentation & Copyright Notice

---

## ⚠️ STRICT COPYRIGHT & PROPRIETARY NOTICE / 저작권 및 무단 도용 금지 경고

**Copyright © 2026 James Cho (Jo Jung-won / 조천대사). All Rights Reserved.**

1. **No Open-Source License Granted (오픈소스 라이선스 미적용):**
   * This repository is published **solely for personal, non-commercial viewing and evaluation purposes**. Making the source code publicly visible on GitHub **does NOT grant any open-source license** (no MIT, Apache, or GPL rights).
   * 본 저장소는 개인적인 열람 및 비상업적 테스트 목적에 한해 공개되었으며, GitHub에 코드가 게시되어 있다는 사실이 어떠한 오픈소스 사용 허가도 의미하지 않습니다.
2. **Prohibited Acts (엄격히 금지되는 행위):**
   * Unauthorized copying, redistribution, modification, reverse engineering, scraping, commercial exploitation, SaaS deployment, white-labeling, or creation of derivative works based on the UI/UX architecture, multi-AI orchestration logic, or source code of **A톡 (Atalk)** is **strictly prohibited** without prior written consent from the copyright holder.
   * 저작권자의 사전 서면 동의 없이 본 소프트웨어의 소스 코드, UI/UX 구조, 주제별 방 격리 및 멀티 AI 오케스트레이션 로직을 무단 복제, 재배포, 수정, 역설계, 상업적 이용, 웹 서비스(SaaS) 호스팅 및 2차 저작물로 제작하는 행위를 일절 금지합니다.
3. **Legal Enforcement (법적 책임 경고):**
   * Any unauthorized use, code theft, or commercial infringement will be subject to strict civil and criminal legal action under international copyright laws and the Copyright Act of the Republic of Korea.
   * 무단 도용, 코드 탈취 및 상업적 침해 행위 적발 시 대한민국 저작권법 및 국제 저작권 협약에 따라 민·형사상 엄중한 법적 책임을 묻겠습니다.
4. **Commercial Licensing & Acquisition Inquiries (상업적 제휴 및 매각 문의):**
   * For enterprise licensing, custom deployment, or IP/codebase acquisition inquiries, please contact the author directly via GitHub.
