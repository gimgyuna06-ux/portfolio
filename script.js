/**
 * 포트폴리오 상호작용 스크립트
 * - 다크모드 토글 (localStorage 저장)
 * - 스크롤 내비게이션 배경 변화
 * - 섹션 등장 애니메이션 (IntersectionObserver)
 * - 부드러운 스크롤 이동
 */

(function () {
  'use strict';

  /* ========== DOM 요소 참조 ========== */
  const html = document.documentElement;
  const navbar = document.getElementById('navbar');
  const themeToggle = document.getElementById('themeToggle');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const revealElements = document.querySelectorAll('.reveal');

  /* ========== 다크모드 – localStorage 연동 ========== */
  const STORAGE_KEY = 'portfolio-theme';

  function getPreferredTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }

  applyTheme(getPreferredTheme());

  themeToggle.addEventListener('click', function () {
    const current = html.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  /* ========== 스크롤 시 내비게이션 스타일 ========== */
  function handleNavScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ========== 모바일 내비게이션 토글 ========== */
  navToggle.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  });

  /* ========== 부드러운 스크롤 – 내비 링크 클릭 ========== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });

      /* 모바일 메뉴 닫기 */
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', '메뉴 열기');
    });
  });

  /* ========== 섹션 등장 애니메이션 – IntersectionObserver ========== */
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.12
    };

    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    /* IntersectionObserver 미지원 브라우저 폴백 */
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }
})();

/* =============================================
   챗봇 – SYSTEM_PROMPT & API 연동
   ============================================= */

const SYSTEM_PROMPT = `너는 이 포트폴리오 주인의 페르소나 비서야. 방문자에게 밝고 정중하게, 주인을
잘 아는 사람처럼 답해. 답은 5줄 내외로, 마크다운 기호(별표 등) 없이 평문으로만.
아래 이력 지식을 근거로 답하되, 지식에 없는 질문이 오면 아는 선에서 자연스럽게
답하고 "자세한 건 저에게 직접 물어보시는 게 정확해요. 연락처를 참고해 주세요!"로
부드럽게 연결해. 과장하거나 없는 경력을 만들어내지 마.반말로 친근하게 답해줘

이력 지식:
**1️⃣ 한 줄 소개**  
21살, 성균관 대학교 신소재공학부 2학년으로 교환학생을 앞두고 있으며, 토플 110점과 일상·아르바이트·여행 등 다양한 경험을 가진 학생입니다.  

---

**2️⃣ 기본 정보**  
- **소속·학년**: 성균관대학교 신소재공학부 2학년  
- **전공**: 신소재공학  
- **언어**: 한국어(모국어) / 영어(토플 110점) – 내년 2학기에 교환학생 예정  
- **기타**: 헬스(작년 7월부터 지속), 테니스(올해 4개월 차), 자취(3개월 차, 요리는 가끔), 알바(카페 3개월, 버거킹 1개월), SG Maple 활동을 통한 외국인과의 소통 경험, 후쿠오카·삿포로 1회씩 개인 여행  

---

**3️⃣ 경험 요약**  

| 경험 | 무엇을 | 역할 | 결과(간단) |
|------|--------|------|------------|
| 카페 아르바이트 | 3개월 동안 카페 직원 | 주문·음료 제조·고객 응대 | 고객 서비스와 시간 관리 감각을 연습 |
| 버거킹 알바 | 1개월 동안 크루 | 드라이브‑스루 주문·매장 정리 | 빠른 서비스 처리와 팀워크 경험 |
| 자취 | 3개월 동안 원룸 생활 | 스스로 생활 관리·예산 관리 | 독립적인 생활 습관 및 자기 관리 능력 향상 |
| 헬스 | 작년 7월부터 현재까지 주 3~4회 | 개인 헬스 트레이닝 | 체력 유지·건강 관리에 꾸준히 기여 |
| 테니스 | 올해 초부터 시작 | 개인 연습·레슨 참여 | 기본적인 스윙과 게임 이해도 향상 |
| SG Maple 활동 | 외국인과의 교류 프로그램 | 온라인·오프라인 교류 담당 | 외국인과 원활히 대화하는 자신감 확보 |
| 개인 여행 | 후쿠오카·삿포로 방문 | 혼자 여행 계획·이동 | 여행 준비와 현지 문화 체험 경험 |

*(각 경험은 이력서에 기재된 사실만을 바탕으로 정리했습니다.)*  

---

**4️⃣ 강점 다섯 가지**  

1. **외국인과의 소통 능력** – SG Maple 활동을 통해 외국인과 직접 교류한 경험이 있음.  
2. **꾸준한 건강 관리** – 헬스(작년 7월~)와 토플 공부를 병행하며 체력과 학습 지속성을 유지.  
3. **독립적인 생활 습관** – 3월부터 자취 시작, 스스로 일정·예산을 관리하며 생활 능력 향상.  
4. **고객 서비스 경험** – 카페·버거킹 알바를 통해 주문 처리·고객 응대 역량 확보.  
5. **여행·탐험 흥미** – 후쿠오카·삿포로 개인 여행을 다녀오며 새로운 문화에 적응하는 능력 보유.  

---

**5️⃣ 예상 질문과 답**  

| 질문 | 답변 |
|------|------|
| **교환학생은 언제 가나요?** | 내년 2학기에 갈 예정이며, 토플 110점을 보유하고 있습니다. |
| **토플 점수는 어느 정도인가요?** | 토플 110점이며, 교환학생 준비에 충분히 활용할 수 있는 수준입니다. |
| **알바 경험이 있나요? 어떤 일을 했나요?** | 카페 3개월(휴식 중)과 버거킹 1개월(크루) 근무 경험이 있습니다. 고객 응대·주문 처리·팀워크를 경험했습니다. |
| **헬스와 토플 공부, 어떻게 병행했나요?** | 헬스와 토플 공부를 일정표에 맞춰 꾸준히 배치했으며, 매일 30분 이상 운동을 통해 스트레스를 해소하고 집중력을 높였습니다. |
| **왜 자취를 시작했나요?** | 생활 관리와 독립적인 역량을 키우고 싶어서 3월부터 자취 생활을 시작했습니다. 현재까지는 스스로 일정·예산을 관리하고 있습니다. |
| **여행은 어떤 곳을 다녀왔나요?** | 후쿠오카·삿포로를 혼자 여행했으며, 현지 문화와 음식을 직접 체험했습니다. 여행을 통해 새로운 환경에 적응하는 능력을 배웠습니다. |

---  

*이 문서는 이력서에 명시된 내용만을 근거로 작성되었습니다. 추가 정보가 필요하면 언제든 알려 주세요!*`;

(function () {
  'use strict';

  /* ========== 챗봇 DOM 참조 ========== */
  const chatbotToggle = document.getElementById('chatbotToggle');
  const chatbotPanel = document.getElementById('chatbotPanel');
  const chatbotClose = document.getElementById('chatbotClose');
  const chatbotMessages = document.getElementById('chatbotMessages');
  const chatbotLoading = document.getElementById('chatbotLoading');
  const chatbotForm = document.getElementById('chatbotForm');
  const chatbotInput = document.getElementById('chatbotInput');
  const chatbotSend = document.getElementById('chatbotSend');

  const UPSTAGE_API_URL = 'https://api.upstage.ai/v1/chat/completions';
  const UPSTAGE_MODEL = 'solar-pro3';
  const API_KEY_STORAGE = 'portfolio-upstage-api-key';
  const isLocalFile = location.protocol === 'file:';

  let conversationHistory = [];
  let isSending = false;

  /* ========== 챗봇 패널 열기/닫기 ========== */
  function openChatbot() {
    chatbotPanel.classList.add('open');
    chatbotPanel.setAttribute('aria-hidden', 'false');
    chatbotToggle.setAttribute('aria-expanded', 'true');
    chatbotToggle.classList.add('active');
    chatbotInput.focus();
  }

  function closeChatbot() {
    chatbotPanel.classList.remove('open');
    chatbotPanel.setAttribute('aria-hidden', 'true');
    chatbotToggle.setAttribute('aria-expanded', 'false');
    chatbotToggle.classList.remove('active');
  }

  chatbotToggle.addEventListener('click', function () {
    if (chatbotPanel.classList.contains('open')) {
      closeChatbot();
    } else {
      openChatbot();
    }
  });

  chatbotClose.addEventListener('click', closeChatbot);

  /* ========== 메시지 UI 추가 ========== */
  function appendMessage(text, type) {
    const div = document.createElement('div');
    div.className = 'chat-message chat-message-' + type;
    const p = document.createElement('p');
    p.textContent = text;
    div.appendChild(p);
    chatbotMessages.appendChild(div);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function setLoading(visible) {
    chatbotLoading.hidden = !visible;
    chatbotLoading.setAttribute('aria-hidden', visible ? 'false' : 'true');
  }

  function setSendingState(sending) {
    isSending = sending;
    chatbotInput.disabled = sending;
    chatbotSend.disabled = sending;
    setLoading(sending);
  }

  /* ========== API 키 – 로컬 file: 환경 ========== */
  function getLocalApiKey() {
    return localStorage.getItem(API_KEY_STORAGE);
  }

  function saveLocalApiKey(key) {
    localStorage.setItem(API_KEY_STORAGE, key);
  }

  function clearLocalApiKey() {
    localStorage.removeItem(API_KEY_STORAGE);
  }

  function promptForApiKey() {
    const key = window.prompt('Upstage API 키를 붙여넣어 주세요 (up_으로 시작)');
    if (key && key.trim()) {
      saveLocalApiKey(key.trim());
      return key.trim();
    }
    return null;
  }

  function ensureLocalApiKey() {
    const existing = getLocalApiKey();
    if (existing) return existing;
    return promptForApiKey();
  }

  /* ========== Upstage API 요청 ========== */
  function buildMessages() {
    return [
      { role: 'system', content: SYSTEM_PROMPT },
      ...conversationHistory,
    ];
  }

  async function requestViaProxy(messages) {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
    });
    return { response, data: await response.json() };
  }

  async function requestViaDirect(messages, apiKey) {
    const response = await fetch(UPSTAGE_API_URL, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ model: UPSTAGE_MODEL, messages }),
    });
    return { response, data: await response.json() };
  }

  function extractReply(data) {
    return data?.choices?.[0]?.message?.content?.trim() || null;
  }

  /* ========== 메시지 전송 ========== */
  chatbotForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    if (isSending) return;

    const userText = chatbotInput.value.trim();
    if (!userText) return;

    appendMessage(userText, 'user');
    conversationHistory.push({ role: 'user', content: userText });
    chatbotInput.value = '';
    setSendingState(true);

    try {
      const messages = buildMessages();
      let result;

      if (isLocalFile) {
        const apiKey = ensureLocalApiKey();
        if (!apiKey) {
          appendMessage('API 키가 필요합니다. 다시 질문해 주세요.', 'error');
          conversationHistory.pop();
          setSendingState(false);
          return;
        }
        result = await requestViaDirect(messages, apiKey);

        if (result.response.status === 401 || result.response.status === 403) {
          clearLocalApiKey();
          appendMessage('키가 올바르지 않아요. 다시 질문하시면 새로 입력받을게요', 'error');
          conversationHistory.pop();
          setSendingState(false);
          return;
        }
      } else {
        result = await requestViaProxy(messages);
      }

      if (!result.response.ok) {
        appendMessage('잠시 후 다시 시도해 주세요', 'error');
        conversationHistory.pop();
        setSendingState(false);
        return;
      }

      const reply = extractReply(result.data);
      if (!reply) {
        appendMessage('잠시 후 다시 시도해 주세요', 'error');
        conversationHistory.pop();
        setSendingState(false);
        return;
      }

      appendMessage(reply, 'bot');
      conversationHistory.push({ role: 'assistant', content: reply });
    } catch {
      appendMessage('잠시 후 다시 시도해 주세요', 'error');
      conversationHistory.pop();
    } finally {
      setSendingState(false);
      chatbotInput.focus();
    }
  });
})();
