// Top 10 AI Data
const aiData = [
  {
    rank: 1,
    name: "ChatGPT",
    creator: "OpenAI",
    url: "https://chatgpt.com",
    features: "대화형 AI, 고도화된 텍스트 생성, 소스 코드 작성 및 리뷰, 실시간 웹 검색 기반 답변 제공, 맞춤형 GPTs 커스텀 제작 및 GPT 스토어 활용.",
    recommendation: "보고서 작성 및 메일 작성이 잦은 일반 직장인, 빠른 아이디어 요약과 자료 조사가 필요한 학생, 개발 생산성을 높이고 싶은 프로그래머.",
    examples: [
      "비즈니스 파트너사에게 발송할 격식 있는 영어 이메일 초안 작성 및 문맥 자연스럽게 다듬기",
      "파이썬(Python) 또는 자바스크립트(JavaScript) 코드에서 발생하는 버그 원인 분석 및 해결 코드 제안",
      "마케팅 기획서 작성을 위한 브레인스토밍 아이디어 10가지 및 개요 구조 짜기"
    ]
  },
  {
    rank: 2,
    name: "Claude",
    creator: "Anthropic",
    url: "https://claude.ai",
    features: "업계 최상위 수준의 대용량 컨텍스트 처리(긴 문서 분석), 고도의 논리적 추론 및 작문 실력, Artifacts 기능을 통한 웹 페이지/인포그래픽 등 실시간 시각적 결과물 미리보기 제공.",
    recommendation: "두껍고 복잡한 기술 백서나 논문을 분석하는 연구원, 웹 디자인과 UI 목업을 대화식으로 빠르게 구축하려는 개발자 및 디자이너.",
    examples: [
      "50페이지 분량의 IT 신기술 분석 논문 PDF를 업로드하여 핵심 요약본 및 한계점 요약본 추출",
      "Claude Artifacts를 사용해 반응형 로그인 페이지 UI 구성 요소를 화면에 바로 띄워 확인하고 코드 복사하기",
      "브랜드 아이덴티티를 살려 서정적이고 짜임새 있는 장문의 소설 혹은 감성적인 광고 카피라이팅 집필"
    ]
  },
  {
    rank: 3,
    name: "Midjourney",
    creator: "Midjourney, Inc.",
    url: "https://www.midjourney.com",
    features: "고화질의 정교한 이미지 생성, 독창적인 예술 스타일 구현, 판타지·SF·실사 등 넓은 영역의 화풍 지원, 최근 전용 웹 UI 추가로 더욱 간편해진 텍스트 및 부분 편집(Inpainting).",
    recommendation: "신선한 비주얼 컨셉 기획이 필요한 게임/영화 일러스트레이터, SNS 및 블로그 콘텐츠 마케터, 신제품 패키징 시안을 구상하는 프로덕트 디자이너.",
    examples: [
      "신규 텀블러 디자인을 위한 '미니멀한 북유럽 스타일의 무광 파스텔 텀블러' 초고화질 패키지 시안 4종 생성",
      "웹 소설 표지용 '마법 도서관에서 고서를 읽고 있는 은발의 연금술사 소년'의 고품질 삽화 제작",
      "SNS 광고 배너 뒤에 들어갈 '네온 빛이 번지는 세련된 사이버펑크 도시의 도로' 3D 렌더링 스타일 그래픽 생성"
    ]
  },
  {
    rank: 4,
    name: "Gemini",
    creator: "Google",
    url: "https://gemini.google.com",
    features: "멀티모달 설계(텍스트, 이미지, 음성, 비디오, 코드를 태생적으로 동시 처리), 구글 서비스군(Gmail, Google Drive, Docs, Youtube, Maps)과의 긴밀한 확장 프로그램 연동.",
    recommendation: "이미지나 긴 동영상 분석이 잦은 연구원, 구글 워크스페이스(Workspace) 중심의 업무 환경에서 협업 효율을 극대화하고자 하는 직장인.",
    examples: [
      "1시간 분량의 기술 세미나 유튜브 링크를 전달하여 핵심 시간대별 내용 요약 및 핵심 Q&A 세트 추출",
      "구글 드라이브에 저장된 다양한 프로젝트 보고서 폴더를 연계 검색해 연말 종합 리포트 개요 자동 작성",
      "아이와 함께 갈 해외 여행 일정을 구글 지도 및 호텔 검색 기능과 연동하여 동선이 낭비되지 않는 3박 4일 일정 코스 추천"
    ]
  },
  {
    rank: 5,
    name: "Stable Diffusion",
    creator: "Stability AI",
    url: "https://stability.ai",
    features: "오픈소스 기반의 자유도 높은 이미지 생성 기술, ControlNet 등을 활용한 인물 자세/구도/선화의 극도의 정밀 제어 가능, 로컬 서버 설치를 통한 개인화 파인튜닝(LORA) 완벽 지원.",
    recommendation: "캐릭터의 자세나 구도를 완벽하게 통제하여 고정된 고품질 결과물을 얻고 싶은 만화가, 웹툰 제작사, 게임 캐릭터 개발자.",
    examples: [
      "인물 포즈의 뼈대(Pose skeleton)를 추출해 입력한 후, 그 포즈 그대로 한복을 입은 소녀 일러스트 생성",
      "손으로 스케치한 흑백 인테리어 도면 이미지를 입력해 어울리는 세련된 소파와 조명이 배치된 거실 3D 채색 이미지 완성",
      "나만의 특정 캐릭터 스타일 모델(LORA)을 학습시켜 웹툰 컷 마다 일관된 얼굴 디자인 유지 및 컷 생성 시간 단축"
    ]
  },
  {
    rank: 6,
    name: "Perplexity",
    creator: "Perplexity AI",
    url: "https://www.perplexity.ai",
    features: "질문에 대해 실시간 인터넷 검색 후 객관적 답변 요약, 신뢰도 높은 학술지·뉴스·레딧 등 답변 출처(Source)의 명확한 번호 표기 및 링크 연동, 후속 심층 질문 추천 시스템.",
    recommendation: "신속하면서도 검증 가능한 정보 검색이 필수적인 연구원, 트렌드를 발 빠르게 따라잡아야 하는 기자 및 시장 분석가.",
    examples: [
      "최근 1주일간 발표된 인공지능 분야의 주요 뉴스 동향을 검색하고 각 뉴스 기사의 원문 링크 목록을 일목요연하게 제공받기",
      "특정 스타트업의 최근 투자 유치 현황 및 주요 비즈니스 모델에 대한 심층적 기업 분석 및 보도 자료 출처 확인",
      "학술(Academic) 모드를 켜서 '암 치료를 위한 나노 로봇 연구 동향'에 대한 피인용 상위 논문 리스트와 연구 현주소 정리"
    ]
  },
  {
    rank: 7,
    name: "Suno",
    creator: "Suno AI",
    url: "https://suno.com",
    features: "자연어 프롬프트만을 활용한 놀라운 퀄리티의 보컬 가창 음원 및 배경 음악(BGM) 작곡, 랩·록·발라드·EDM 등 다양한 장르와 세부 가사 입력 기능 제공.",
    recommendation: "유튜브 채널 콘텐츠에 나만의 독창적인 배경음악을 넣고 싶은 크리에이터, 취미로 작사를 하며 직접 노래를 작곡해보고 싶은 음악 애호가.",
    examples: [
      "유튜브 IT 리뷰 영상 오프닝에 들어갈 '세련되고 미래지향적인 비트의 15초 신디사이저 로고 사운드트랙' 제작",
      "자신이 직접 쓴 시를 가사 창에 입력하고 장르를 '어쿠스틱 포크 송'으로 설정해 감미로운 여성 보컬의 음반 퀄리티 곡 생성",
      "인디 게임 개발 중 퍼즐 게임 스테이지 분위기에 알맞은 '몽환적이고 집중이 잘 되는 미니멀 앰비언트 음악' 배경음 재생용 곡 제작"
    ]
  },
  {
    rank: 8,
    name: "Cursor",
    creator: "Anysphere",
    url: "https://www.cursor.com",
    features: "VS Code 기반 차세대 AI 코드 에디터, 전체 프로젝트 파일(Codebase)을 자동으로 인식하는 맥락 인지 기술, 자연어로 다중 파일 수정 지시, 지능형 탭 완성(Auto-Complete).",
    recommendation: "업무 효율과 코딩 생산성을 극한으로 끌어올리고 싶은 주니어/시니어 소프트웨어 엔지니어 및 풀스택 개발자.",
    examples: [
      "\"현재 전체 프로젝트에서 사이드바 메뉴를 반응형으로 개편하고 다크모드를 완벽하게 대응해 줘\" 지시로 관련 코드 일괄 수정",
      "터미널에 표시된 런타임 오류 에러 메시지를 복사해 에디터 대화창에 넣고 원인 분석 및 원클릭 패치(Patch) 적용",
      "작성 완료한 API 컨트롤러 코드를 불러온 후 해당 비즈니스 로직을 검증할 수 있는 Jest 단위 테스트(Unit Test) 코드 자동 작성"
    ]
  },
  {
    rank: 9,
    name: "v0.dev",
    creator: "Vercel",
    url: "https://v0.dev",
    features: "프롬프트 입력만으로 즉각 활용 가능한 React, Tailwind CSS, Shadcn UI 기반 웹 컴포넌트 코드 작성, 결과 실시간 렌더링 화면 미리보기 및 코드 즉시 복사.",
    recommendation: "고품질의 세련된 웹 인터페이스를 신속하게 구현하려는 프론트엔드 개발자, 피그마(Figma) 디자인 시안을 빠르게 웹 코드로 옮기고 싶은 퍼블리셔.",
    examples: [
      "\"현대적이고 깔끔한 화이트 톤의 쇼핑몰 상품 상세 정보 및 구매하기 페이지 레이아웃을 생성해 줘\" 지시로 UI 화면 구현",
      "생성된 웹 폼(Form) 컴포넌트에 모바일 반응형 그리드 시스템과 부드러운 호버 트랜지션 애니메이션 효과 추가",
      "Shadcn UI를 적극 활용하여 사이트 전반에 즉시 이식이 가능한 깔끔한 관리자용 통계 대시보드 사이드바와 그래프 컴포넌트 뼈대 완성"
    ]
  },
  {
    rank: 10,
    name: "Runway Gen-3",
    creator: "Runway",
    url: "https://runwayml.com",
    features: "압도적인 물리 엔진 묘사와 시네마틱 퀄리티를 제공하는 텍스트-투-비디오(Text-to-Video) 및 이미지-투-비디오 생성 AI, 정밀한 카메라 워크(패닝, 줌) 조절 도구 탑재.",
    recommendation: "영화/광고 제작에서 스토리보드나 프리비즈(Pre-visualization) 작업을 줄이고자 하는 영상 감독 및 편집자, 크리에이티브 미디어 아티스트.",
    examples: [
      "\"카메라가 서서히 네온사인 가득한 젖은 거리로 들어서며 공중을 날아다니는 고래를 비춘다\" 프롬프트로 5초 길이의 시네마틱 비디오 클립 생성",
      "새로 제작한 브랜드 캐릭터의 정적 2D 일러스트 이미지를 입력하여 캐릭터가 카메라를 보며 윙크하고 미소 짓는 고품질 영상 제작",
      "SF 단편 영화 시놉시스에 맞는 가상의 거대 우주 함선이 대기권을 돌파하여 진입하는 웅장한 특수 효과 영상 소스 제작"
    ]
  }
];

// --- Audio Synthesizer (Ppyororong Sound) ---
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

// "Ppyororong" (Magical sparkling/bubbly sound)
function playPpyororong() {
  try {
    initAudio();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    
    const now = audioCtx.currentTime;
    // 4 quick rising high-pitched notes to make a magical bubble chime
    const freqs = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    
    freqs.forEach((freq, index) => {
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + index * 0.06);
      
      gainNode.gain.setValueAtTime(0.12, now + index * 0.06);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.06 + 0.14);
      
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc.start(now + index * 0.06);
      osc.stop(now + index * 0.06 + 0.18);
    });
  } catch (error) {
    console.error("Audio Context playback failed: ", error);
  }
}

// Global Audio Context unlocking for mobile devices
const unlockAudioCtx = () => {
  initAudio();
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().then(() => {
      window.removeEventListener('click', unlockAudioCtx);
      window.removeEventListener('touchstart', unlockAudioCtx);
    });
  } else if (audioCtx) {
    window.removeEventListener('click', unlockAudioCtx);
    window.removeEventListener('touchstart', unlockAudioCtx);
  }
};
window.addEventListener('click', unlockAudioCtx);
window.addEventListener('touchstart', unlockAudioCtx);

// --- Canvas Interactive Particles (Neural Network Effect) ---
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let mouse = { x: null, y: null, radius: 150 };

function isMobile() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

let prevWidth = window.innerWidth;
function resizeCanvas() {
  if (window.innerWidth !== prevWidth || !isMobile()) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    prevWidth = window.innerWidth;
    initParticles();
  }
}
window.addEventListener('resize', resizeCanvas);
// Run initially
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.6;
    this.vy = (Math.random() - 0.5) * 0.6;
    this.size = Math.random() * 2 + 1;
    this.color = Math.random() > 0.5 ? 'rgba(6, 182, 212, 0.6)' : 'rgba(168, 85, 247, 0.6)';
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 8;
    ctx.shadowColor = this.color;
    ctx.fill();
    ctx.shadowBlur = 0; // reset
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    // Boundary wrap
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;

    // Mouse/Touch interactive gravity/push
    if (mouse.x !== null && mouse.y !== null) {
      let dx = mouse.x - this.x;
      let dy = mouse.y - this.y;
      let distance = Math.hypot(dx, dy);
      if (distance < mouse.radius) {
        let force = (mouse.radius - distance) / mouse.radius;
        this.x -= dx * force * 0.02;
        this.y -= dy * force * 0.02;
      }
    }
  }
}

function initParticles() {
  particles = [];
  const maxP = isMobile() ? 30 : 80;
  const particleCount = Math.min(maxP, Math.floor((canvas.width * canvas.height) / 18000));
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
}
initParticles();

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener('mouseleave', () => {
  mouse.x = null;
  mouse.y = null;
});

window.addEventListener('touchmove', (e) => {
  if (e.touches.length > 0) {
    mouse.x = e.touches[0].clientX;
    mouse.y = e.touches[0].clientY;
  }
}, { passive: true });

window.addEventListener('touchend', () => {
  mouse.x = null;
  mouse.y = null;
});

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  particles.forEach(p => {
    p.update();
    p.draw();
  });

  // Connect particles (neural grid)
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      let dx = particles[i].x - particles[j].x;
      let dy = particles[i].y - particles[j].y;
      let dist = Math.hypot(dx, dy);

      if (dist < 120) {
        let alpha = (120 - dist) / 120 * 0.25;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }
    
    // Connect to mouse if close
    if (mouse.x !== null && mouse.y !== null) {
      let dx = particles[i].x - mouse.x;
      let dy = particles[i].y - mouse.y;
      let dist = Math.hypot(dx, dy);
      if (dist < mouse.radius) {
        let alpha = (mouse.radius - dist) / mouse.radius * 0.35;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animate);
}
animate();

// --- DOM Rendering & Navigation ---

// Render Cards
const aiGrid = document.getElementById('ai-grid');

function renderAICards() {
  aiGrid.innerHTML = '';
  aiData.forEach((ai) => {
    const card = document.createElement('div');
    card.className = 'glass-panel hover-move p-6 flex flex-col justify-between relative overflow-hidden';
    card.setAttribute('data-rank', ai.rank);
    
    card.innerHTML = `
      <div>
        <div class="flex justify-between items-center mb-4">
          <span class="rank-badge tech-font text-xs font-bold px-3 py-1 rounded-full text-white">RANK ${ai.rank}</span>
          <span class="text-gray-400 text-xs font-semibold tech-font">${ai.creator}</span>
        </div>
        <h3 class="text-2xl font-bold mb-2 text-white group-hover:text-cyan-400 transition-colors">${ai.name}</h3>
        <p class="text-gray-300 text-sm line-clamp-3 leading-relaxed mb-4">${ai.features}</p>
      </div>
      <div>
        <div class="border-t border-gray-800 pt-3 mt-2">
          <p class="text-xs text-cyan-400 font-bold mb-1">💡 추천 대상</p>
          <p class="text-gray-400 text-xs line-clamp-2">${ai.recommendation}</p>
        </div>
        <button class="mt-4 w-full bg-slate-900/60 hover:bg-cyan-500/20 text-cyan-400 hover:text-white border border-cyan-500/30 hover:border-cyan-400 font-semibold text-xs py-2 px-4 rounded transition-all flex items-center justify-center gap-1">
          상세 분석 및 활용예시 보기 <span class="text-sm">→</span>
        </button>
      </div>
    `;

    // Click behavior
    card.addEventListener('click', () => {
      playPpyororong();
      openModal(ai);
    });

    aiGrid.appendChild(card);
  });
}
renderAICards();

// --- AI Agent Data & Rendering (TOP 5) ---
const agentData = [
  {
    rank: 1,
    name: "LangGraph",
    creator: "LangChain",
    url: "https://www.langchain.com/langgraph",
    desc: "가장 많은 개발자와 기업이 사용하는 순환 그래프 기반의 에이전트 구축 라이브러리. 에이전트의 대화 상태(State) 유지가 유연하며, 복잡하고 고도화된 프로덕션 에이전트 워크플로우를 완벽하게 제어하고 빌드할 수 있습니다."
  },
  {
    rank: 2,
    name: "CrewAI",
    creator: "CrewAI",
    url: "https://www.crewai.com",
    desc: "직관적이고 쉬운 설계로 대중적인 인기를 얻은 다중 에이전트(Multi-Agent) 프레임워크. 작가, 마케터, 기획자, 개발자 등 구체적인 가상 역할(Role)과 협력 구조를 설정해 팀 단위 임무를 자율 수행하게 합니다."
  },
  {
    rank: 3,
    name: "AutoGen",
    creator: "Microsoft",
    url: "https://microsoft.github.io/autogen/",
    desc: "마이크로소프트가 주도하는 다중 에이전트 대화 및 조율 엔진. 여러 가상 에이전트들이 스스로 피드백을 주고받으며 토론하고 복잡한 엔지니어링 미션을 분담하여 코드를 실행·해결하는 인프라를 제공합니다."
  },
  {
    rank: 4,
    name: "AutoGPT",
    creator: "Significant Gravitas",
    url: "https://auto-gpt.ai",
    desc: "전 세계적으로 가장 널리 알려진 깃허브 스타 1위 자율 에이전트. 하나의 추상적인 대형 목표만 주어지면 스스로 필요한 자료를 웹 서칭하고 서브 태스크를 갱신하며 결과를 달성할 때까지 무한 실행합니다."
  },
  {
    rank: 5,
    name: "Devin",
    creator: "Cognition AI",
    url: "https://www.cognition.ai",
    desc: "세계 최초로 상용화 수준을 달성한 자율 소프트웨어 엔지니어 AI. 뛰어난 성능으로 선풍적 인기를 끌었으나, 폐쇄적 베타 서비스 정책과 비용 문제로 실사용 규모는 오픈소스 프레임워크에 비해 다소 한정적입니다."
  }
];

const agentGrid = document.getElementById('agent-grid');

function renderAgentCards() {
  agentGrid.innerHTML = '';
  agentData.forEach((agent) => {
    const card = document.createElement('div');
    card.className = 'glass-panel hover-move p-6 flex flex-col justify-between relative overflow-hidden';
    card.setAttribute('data-rank', agent.rank);
    
    card.innerHTML = `
      <div>
        <div class="flex justify-between items-center mb-4">
          <span class="rank-badge tech-font text-xs font-bold px-3 py-1 rounded-full text-white bg-gradient-to-r from-purple-500 to-pink-500">RANK ${agent.rank}</span>
          <span class="text-gray-400 text-xs font-semibold tech-font">${agent.creator}</span>
        </div>
        <h3 class="text-2xl font-bold mb-2 text-white group-hover:text-purple-400 transition-colors">${agent.name}</h3>
        <p class="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-4">${agent.desc}</p>
      </div>
      <div>
        <a href="${agent.url}" target="_blank" rel="noopener noreferrer" class="sparkle-btn hover-btn w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-extrabold text-xs py-3 rounded-lg shadow-lg flex items-center justify-center gap-1.5 transition-all">
          <span>🌐 에이전트 사이트 바로가기</span>
        </a>
      </div>
    `;

    // Click plays sound
    card.addEventListener('click', () => {
      playPpyororong();
    });

    agentGrid.appendChild(card);
  });
}
renderAgentCards();


// Modal Logic
const modal = document.getElementById('ai-modal');
const modalClose = document.getElementById('modal-close');
const modalRank = document.getElementById('modal-rank');
const modalName = document.getElementById('modal-name');
const modalCreator = document.getElementById('modal-creator');
const modalFeatures = document.getElementById('modal-features');
const modalRec = document.getElementById('modal-rec');
const modalExamples = document.getElementById('modal-examples');
const modalLink = document.getElementById('modal-link');

function openModal(ai) {
  modalRank.innerText = `RANK 0${ai.rank}`.slice(-7);
  modalName.innerText = ai.name;
  modalCreator.innerText = ai.creator;
  modalFeatures.innerText = ai.features;
  modalRec.innerText = ai.recommendation;
  modalLink.href = ai.url;
  
  // Render examples list
  modalExamples.innerHTML = '';
  ai.examples.forEach((example, idx) => {
    const li = document.createElement('li');
    li.className = 'flex items-start gap-3 bg-gray-900/40 p-4 rounded-lg border border-gray-800 hover:border-purple-500/30 transition-all';
    li.innerHTML = `
      <span class="tech-font bg-purple-500/20 text-purple-400 font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs border border-purple-500/30">0${idx + 1}</span>
      <p class="text-gray-300 text-sm leading-relaxed">${example}</p>
    `;
    modalExamples.appendChild(li);
  });

  modal.classList.remove('hidden');
  setTimeout(() => {
    modal.classList.add('modal-active');
  }, 10);
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  playPpyororong();
  modal.classList.remove('modal-active');
  setTimeout(() => {
    modal.classList.add('hidden');
  }, 300);
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// Sound to navigation items & click buttons
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('click', () => {
    playPpyororong();
  });
});

// --- AI Glossary Data ---
const glossaryData = [
  {
    ko: "인공지능",
    en: "Artificial Intelligence (AI)",
    desc: "인간의 지능적 행동을 모방하거나 컴퓨터 시스템이 자율적으로 학습, 추론, 문제 해결을 수행할 수 있게 하는 기술."
  },
  {
    ko: "머신러닝",
    en: "Machine Learning (ML)",
    desc: "컴퓨터가 데이터로부터 직접 학습하고 성능을 스스로 개선할 수 있도록 하는 알고리즘 및 기술군."
  },
  {
    ko: "딥러닝",
    en: "Deep Learning (DL)",
    desc: "인간 뇌의 신경망 구조를 모방한 인공신경망(ANN)을 기반으로 대량의 데이터에서 패턴을 분석하는 머신러닝의 한 분야."
  },
  {
    ko: "대규모 언어 모델",
    en: "Large Language Model (LLM)",
    desc: "방대한 양의 텍스트 데이터를 학습하여 사람처럼 글을 읽고, 이해하고, 자연스럽게 생성할 수 있도록 구축된 인공지능 모델."
  },
  {
    ko: "자연어 처리",
    en: "Natural Language Processing (NLP)",
    desc: "컴퓨터가 인간의 언어를 이해하고 해석하며 처리할 수 있도록 돕는 인공지능 분야."
  },
  {
    ko: "생성형 AI",
    en: "Generative AI",
    desc: "텍스트, 이미지, 음악, 비디오 등 새로운 데이터를 기존 데이터를 기반으로 새롭게 창작해 내는 인공지능 기술."
  },
  {
    ko: "데이터 가공",
    en: "Data Labeling / Annotation",
    desc: "AI 모델을 학습시키기 위해 사진, 텍스트 등의 원시 데이터에 이름표(레이블)를 붙여 정답지를 만드는 사전 작업."
  },
  {
    ko: "지도 학습",
    en: "Supervised Learning",
    desc: "입력 데이터와 정답(레이블) 쌍을 함께 모델에 제공하여 학습시키는 머신러닝 방법."
  },
  {
    ko: "비지도 학습",
    en: "Unsupervised Learning",
    desc: "정답(레이블) 없이 입력 데이터만 제공하여 시스템이 스스로 숨겨진 패턴이나 구조를 파악하도록 학습시키는 방법."
  },
  {
    ko: "강화 학습",
    en: "Reinforcement Learning (RL)",
    desc: "에이전트가 어떤 환경에서 행동을 선택하고, 그 결과에 따른 보상(Reward)을 극대화하는 방향으로 시행착오를 겪으며 학습하는 방법."
  },
  {
    ko: "트랜스포머",
    en: "Transformer",
    desc: "셀프 어텐션(Self-Attention) 메커니즘을 적용하여 문장 내 단어들의 관계를 파악하는 현대 LLM(ChatGPT 등)의 핵심 신경망 아키텍처."
  },
  {
    ko: "미세조정",
    en: "Fine-Tuning",
    desc: "이미 사전학습된 모델에 특정 분야의 데이터셋을 추가 학습시켜 맞춤형 성능을 발휘하도록 최적화하는 과정."
  },
  {
    ko: "프롬프트 엔지니어링",
    en: "Prompt Engineering",
    desc: "원하는 고품질의 출력을 얻기 위해 AI 모델에 제시하는 명령어나 질문(프롬프트)을 설계 및 최적화하는 기술."
  },
  {
    ko: "할루시네이션 (환각)",
    en: "Hallucination",
    desc: "인공지능 모델이 그럴듯하게 들리지만 사실이 아니거나 무의미한 정보를 사실인 것처럼 답변하는 오류 현상."
  },
  {
    ko: "멀티모달",
    en: "Multimodal",
    desc: "텍스트뿐만 아니라 이미지, 음성, 영상 등 여러 형태의 입력 정보(모달리티)를 동시에 받아들이고 처리할 수 있는 AI 시스템."
  },
  {
    ko: "사전학습",
    en: "Pre-training",
    desc: "특정 분야의 훈련 전에 인터넷상의 거대한 무작위 데이터를 사용하여 모델의 기초적인 지식이나 언어 감각을 학습시키는 첫 단계."
  },
  {
    ko: "검색 증강 생성",
    en: "Retrieval-Augmented Generation (RAG)",
    desc: "질문에 답하기 전 외부 데이터베이스에서 관련 정보를 실시간 검색한 뒤, 이를 바탕으로 답변을 완성해 정확도를 높이는 기술."
  },
  {
    ko: "매개변수",
    en: "Parameter",
    desc: "AI 모델 내부의 연결 고리로, 학습을 통해 조정되며 AI의 지식 크기나 성능 수준을 대변하는 변수."
  },
  {
    ko: "전이 학습",
    en: "Transfer Learning",
    desc: "이미 다른 과제에서 학습된 모델의 지식을 유사한 새로운 작업에 차용하여 학습 속도와 효율을 높이는 기법."
  },
  {
    ko: "인공신경망",
    en: "Artificial Neural Network (ANN)",
    desc: "생물학적 뇌의 뉴런 네트워크를 모방하여 컴퓨팅 장치 상에 소프트웨어적으로 구축한 정보 처리 구조."
  },
  {
    ko: "컴퓨터 비전",
    en: "Computer Vision",
    desc: "컴퓨터가 디지털 이미지나 비디오로부터 사람처럼 객체를 탐지하고 분석하여 정보를 추출할 수 있도록 하는 기술."
  },
  {
    ko: "과적합 (과대적합)",
    en: "Overfitting",
    desc: "모델이 학습용 데이터에만 지나치게 최적화되어, 새로운 실제 데이터에서는 오히려 성능이 하락하는 현상."
  },
  {
    ko: "가중치",
    en: "Weights",
    desc: "인공신경망의 뉴런 간 연결 강도를 의미하며, 훈련 과정을 통해 지속적으로 수정되어 정확한 값을 찾아가는 핵심 요소."
  },
  {
    ko: "편향",
    en: "Bias",
    desc: "모델이 특정 데이터나 인자에 치우친 선입견을 가져 예측이나 결과 도출이 왜곡되는 공정성 결여 현상."
  },
  {
    ko: "토큰",
    en: "Token",
    desc: "언어 모델이 자연어 텍스트를 연산하기 위해 나누는 가장 기본 단위 (일부 단어, 형태소 또는 글자 더미)."
  },
  {
    ko: "퓨샷 학습",
    en: "Few-Shot Learning",
    desc: "모델 학습 없이 프롬프트 상에 단 몇 개의 예시만 예시로 보여주어 지시한 작업을 해결하게 만드는 프롬프팅 기술."
  },
  {
    ko: "기계 번역",
    en: "Machine Translation (MT)",
    desc: "인공지능 모델을 활용하여 출발 언어의 텍스트 또는 음성을 다른 목적 언어로 자연스럽게 번역하는 인공지능 기술."
  },
  {
    ko: "인공 일반 지능",
    en: "Artificial General Intelligence (AGI)",
    desc: "특정 영역을 초월하여 인간이 수행하는 모든 복합적인 지적 연산을 이해하고 자율적으로 실행할 수 있는 가상의 범용 AI."
  },
  {
    ko: "설명 가능한 AI",
    en: "Explainable AI (XAI)",
    desc: "인공지능이 도출한 특정 의사결정이나 예측의 경로를 사용자가 논리적으로 역추적하고 이해할 수 있도록 해명하는 기술."
  },
  {
    ko: "챗봇",
    en: "Chatbot",
    desc: "사람의 자연어 대화 패턴을 인식하고 적절한 질답을 텍스트나 음성으로 실시간 지원하도록 제작된 응용 프로그램."
  }
];

// --- Glossary Render & Search Logic ---
const glossaryGrid = document.getElementById('glossary-grid');
const glossarySearch = document.getElementById('glossary-search');

function renderGlossary(filterText = '') {
  glossaryGrid.innerHTML = '';
  const query = filterText.toLowerCase().trim();
  
  const filtered = glossaryData.filter(term => 
    term.ko.toLowerCase().includes(query) || 
    term.en.toLowerCase().includes(query) || 
    term.desc.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    glossaryGrid.innerHTML = `
      <div class="col-span-full text-center py-12 text-gray-500 border border-dashed border-gray-800 rounded-xl">
        <p class="text-sm">검색 결과와 일치하는 용어가 없습니다.</p>
        <p class="text-xs mt-1 text-gray-600">다른 키워드로 검색해 보세요.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(term => {
    const card = document.createElement('div');
    card.className = 'glass-panel hover-move p-5 flex flex-col justify-between border border-gray-800/80';
    card.innerHTML = `
      <div>
        <h4 class="text-lg font-bold text-white mb-1">${term.ko}</h4>
        <p class="text-xs text-purple-400 font-semibold tech-font mb-3">${term.en}</p>
        <p class="text-gray-300 text-xs leading-relaxed">${term.desc}</p>
      </div>
    `;

    // Click plays bubble sound
    card.addEventListener('click', () => {
      playPpyororong();
    });

    glossaryGrid.appendChild(card);
  });
}

// Initial Glossary Render
renderGlossary();

// Search keyup/input handler
glossarySearch.addEventListener('input', (e) => {
  renderGlossary(e.target.value);
});

// --- Guestbook Logic ---
const postForm = document.getElementById('post-form');
const authorInput = document.getElementById('guest-name');
const passwordInput = document.getElementById('guest-password');
const contentInput = document.getElementById('guest-message');
const postsContainer = document.getElementById('posts-container');
const charCount = document.getElementById('char-count');

// Character counter
contentInput.addEventListener('input', () => {
  charCount.innerText = contentInput.value.length;
});

// Load Posts
function getPosts() {
  const posts = localStorage.getItem('ai_guestbook_posts');
  return posts ? JSON.parse(posts) : [];
}

function savePosts(posts) {
  localStorage.setItem('ai_guestbook_posts', JSON.stringify(posts));
}

function renderPosts() {
  postsContainer.innerHTML = '';
  const posts = getPosts();

  if (posts.length === 0) {
    postsContainer.innerHTML = `
      <div class="text-center py-12 text-gray-500 border border-dashed border-gray-800 rounded-xl">
        <p class="text-sm">아직 등록된 방명록이 없습니다.</p>
        <p class="text-xs mt-1 text-gray-600">첫 번째 메세지를 남겨보세요!</p>
      </div>
    `;
    return;
  }

  // Render newest first
  posts.slice().reverse().forEach((post) => {
    const postEl = document.createElement('div');
    postEl.className = 'bg-gray-900/40 backdrop-blur-md border border-gray-800 rounded-xl p-5 relative group hover:border-cyan-500/20 transition-all';
    
    // Formatting date
    const date = new Date(post.date);
    const dateString = `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

    postEl.innerHTML = `
      <div class="flex justify-between items-center mb-3">
        <div class="flex items-center gap-2">
          <span class="font-bold text-sm text-cyan-400">${escapeHTML(post.author)}</span>
          <span class="text-[10px] text-gray-500 tech-font">${dateString}</span>
        </div>
        <button onclick="deletePost('${post.id}')" class="text-xs text-gray-500 hover:text-red-400 bg-gray-800/50 hover:bg-red-500/10 border border-gray-700/50 hover:border-red-500/20 px-2 py-1 rounded transition-all duration-200">
          삭제
        </button>
      </div>
      <p class="text-gray-300 text-sm whitespace-pre-wrap leading-relaxed">${escapeHTML(post.content)}</p>
    `;
    postsContainer.appendChild(postEl);
  });
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

// Add Post
postForm.addEventListener('submit', (e) => {
  e.preventDefault();
  playPpyororong();

  const author = authorInput.value.trim();
  const password = passwordInput.value.trim();
  const content = contentInput.value.trim();

  if (!author || !password || !content) {
    alert("모든 필드를 입력해 주세요.");
    return;
  }

  const posts = getPosts();
  const newPost = {
    id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
    author,
    password, // Stored locally as a simple check
    content,
    date: new Date().toISOString()
  };

  posts.push(newPost);
  savePosts(posts);
  
  // Clear fields
  authorInput.value = '';
  passwordInput.value = '';
  contentInput.value = '';
  charCount.innerText = '0';

  renderPosts();
});

// Delete Post
window.deletePost = function(postId) {
  playPpyororong();
  const posts = getPosts();
  const post = posts.find(p => p.id === postId);
  
  if (!post) return;

  const enteredPassword = prompt("방명록을 삭제하려면 비밀번호를 입력하세요:");
  if (enteredPassword === null) return; // Cancelled

  if (enteredPassword === post.password) {
    const updatedPosts = posts.filter(p => p.id !== postId);
    savePosts(updatedPosts);
    renderPosts();
  } else {
    alert("비밀번호가 올바르지 않습니다.");
  }
};

// Initial Render
renderPosts();

// Extra polish: ensure dynamic listeners get the click sound
document.addEventListener('click', (e) => {
  if (e.target.closest('button') || e.target.closest('a') || e.target.closest('.glass-panel')) {
    playPpyororong();
  }
});

// --- AI Ethics Data & Dynamic Rendering ---
const ethicsData = [
  {
    num: "01",
    title: "인간 존엄성 존중",
    desc: "인공지능은 어떠한 상황에서도 인간을 단순한 수단이나 도구로 취급해서는 안 되며, 사용자의 신체적·정신적 안전을 적극 보장해야 합니다.",
    details: [
      "인격권 보장: AI는 인간의 자유 의지와 선택을 침해하거나 심리학적으로 조종(Grooming)하는 대화를 시도하지 않습니다.",
      "신체 및 정신 보건: 자해, 자살, 폭력 행위 등 사용자의 생명과 정신 건강을 직접 훼손할 수 있는 연산 결과 도출을 강력 차단합니다.",
      "보편적 인간 권리: AI 사용 주체를 막론하고 국제 인권 기준에 명시된 기본 인권을 무비판적으로 수용하고 침해하지 않는 범위 내에서 작동합니다."
    ]
  },
  {
    num: "02",
    title: "공정성 및 다양성 확보",
    desc: "AI 데이터 수집과 훈련 가중치 부여 등 개발 전 과정에서 성별, 인종, 국가, 나이, 소득 등 어떤 요소에 의해서도 불합리한 차별이 발생하지 않도록 해야 합니다.",
    details: [
      "편향 필터링: 훈련 데이터셋 내의 문화적 편향, 성적 선입견, 특정 집단 편들기 식 통계 왜곡을 상시 점검하고 바로잡습니다.",
      "사회적 기회 제공: 채용, 심사, 법률 집행 등 중요 의사결정에 쓰일 시 알고리즘의 선입견으로 인한 불합리한 거절 판정을 사전에 필터링합니다.",
      "디지털 약자 배려: 고령층, 저소득층 등 IT 인프라 취약 계층의 접근을 확대하기 위해 손쉬운 인터페이스와 무상 사용 권한을 마련합니다."
    ]
  },
  {
    num: "03",
    title: "투명성 및 설명 가능성",
    desc: "사용자가 인공지능과 대화하고 있음을 투명하게 인지해야 하며, AI 알고리즘의 동작 방식과 특정 판정을 내린 의사결정 경로를 설명할 수 있어야 합니다.",
    details: [
      "AI 고지의 의무: AI 가상 상담이나 챗봇 활용 시, 대화 전반에 걸쳐 사용자가 기계와 대화 중임을 지속적으로 확실하게 표기합니다.",
      "설명 가능한 인공지능(XAI): AI 모델이 연산 결과를 낸 논리 가중치와 인과 요인을 역추적하여 텍스트 및 다이어그램으로 사용자에게 해설합니다.",
      "출처 및 Citation 제공: 결과물 작성 시 지식의 소스나 데이터 출처(Reference)를 명확히 인용 표시하여 팩트 체크를 돕습니다."
    ]
  },
  {
    num: "04",
    title: "책임성과 통제 한계 설정",
    desc: "AI 시스템의 오작동, 판단 왜곡, 비도덕적 활용 등으로 야기된 부정적 결과에 대해서는 개발자와 운영자에게 법적·윤리적 책임 귀속의 원칙이 성립됩니다.",
    details: [
      "인간 최종 책임제: AI가 임의 생성한 거짓 답변이나 버그 코드 배포 피해에 대해 '기계의 자율 행동' 핑계로 책임을 회피할 수 없습니다.",
      "하드웨어 킬 스위치(Kill-Switch): AI 에이전트의 연산 루프가 해킹되거나 이상 현상으로 폭주할 시, 인간 관리자가 언제든 원클릭 강제 정지할 권한을 가집니다.",
      "변경 불가능한 감사 로그 (Audit Logs): 사건 사고 규명을 위해 에이전트의 모든 실행 프롬프트 및 연동 API 로깅 내역을 의무 보관합니다."
    ]
  },
  {
    num: "05",
    title: "프라이버시 철저 보호",
    desc: "AI 구동과 데이터 재학습 과정에서 무단 수집이나 개인 식별 정보의 비식별화 소홀 등 권한 침해가 벌어지지 않도록 최상위 수준의 보안을 구축해야 합니다.",
    details: [
      "개인 데이터 자기결정권: 모델 훈련 목적으로 대화를 저장하기 전 명시적 동의를 받으며, 언제든 사용자가 열람·영구 삭제하도록 지원합니다.",
      "개인정보 필터링 (Anonymization): 주민등록번호, 계좌 정보, 이메일, 생체 정보 등이 모델 서버 외부로 그대로 전달되지 않도록 가명처리 마스킹을 수행합니다.",
      "온디바이스(On-Device) 로컬 연산: 의료나 기밀 문서는 인터넷 전송을 피하고 사용자 하드웨어 자체 신경망 칩셋에서만 로컬 연산이 되도록 지향합니다."
    ]
  }
];

const ethicsGrid = document.getElementById('ethics-grid');

function renderEthicsCards() {
  ethicsGrid.innerHTML = '';
  ethicsData.forEach((eth, idx) => {
    const card = document.createElement('div');
    card.className = 'glass-panel hover-move p-6 border border-gray-800 relative overflow-hidden group';
    
    card.innerHTML = `
      <div class="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all"></div>
      <div class="flex items-center gap-3 mb-4">
        <div class="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-extrabold text-sm tech-font">
          ${eth.num}
        </div>
        <h3 class="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">${eth.title}</h3>
      </div>
      <p class="text-gray-300 text-xs leading-relaxed mb-4">${eth.desc}</p>
      <button class="mt-2 text-emerald-400 group-hover:text-emerald-300 text-xs font-bold flex items-center gap-1">
        세부 가이드라인 보기 <span class="text-sm">→</span>
      </button>
    `;

    // Click displays details modal
    card.addEventListener('click', (e) => {
      e.stopPropagation(); // Avoid triggering global listener twice
      playPpyororong();
      openEthicsModal(eth);
    });

    ethicsGrid.appendChild(card);
  });
}
renderEthicsCards();

// Ethics Modal Controls
const ethicsModal = document.getElementById('ethics-modal');
const ethicsModalClose = document.getElementById('ethics-modal-close');
const ethicsModalConfirm = document.getElementById('ethics-modal-confirm');
const ethicsModalNum = document.getElementById('ethics-modal-num');
const ethicsModalTitle = document.getElementById('ethics-modal-title');
const ethicsModalDesc = document.getElementById('ethics-modal-desc');
const ethicsModalDetail = document.getElementById('ethics-modal-detail');

function openEthicsModal(eth) {
  ethicsModalNum.innerText = `PRINCIPLE ${eth.num}`;
  ethicsModalTitle.innerText = eth.title;
  ethicsModalDesc.innerText = eth.desc;
  
  // Dynamic guidelines list
  ethicsModalDetail.innerHTML = '';
  eth.details.forEach((det) => {
    const li = document.createElement('li');
    li.className = 'flex items-start gap-2.5 bg-gray-900/40 p-3 rounded-lg border border-gray-800 hover:border-emerald-500/20 transition-all';
    
    // Split bold title if it contains colon
    let parts = det.split(':');
    let titleHtml = parts.length > 1 ? `<span class="font-bold text-emerald-400 shrink-0">[${parts[0].trim()}]</span>` : '';
    let bodyText = parts.length > 1 ? parts.slice(1).join(':').trim() : det;

    li.innerHTML = `
      <span class="text-emerald-400 text-xs mt-1 shrink-0">■</span>
      <p class="text-gray-300 text-xs leading-relaxed">${titleHtml} ${bodyText}</p>
    `;
    ethicsModalDetail.appendChild(li);
  });

  ethicsModal.classList.remove('hidden');
  setTimeout(() => {
    ethicsModal.classList.add('modal-active');
  }, 10);
  document.body.style.overflow = 'hidden';
}

function closeEthicsModal() {
  playPpyororong();
  ethicsModal.classList.remove('modal-active');
  setTimeout(() => {
    ethicsModal.classList.add('hidden');
  }, 300);
  document.body.style.overflow = '';
}

ethicsModalClose.addEventListener('click', closeEthicsModal);
ethicsModalConfirm.addEventListener('click', closeEthicsModal);
ethicsModal.addEventListener('click', (e) => {
  if (e.target === ethicsModal) {
    closeEthicsModal();
  }
});

