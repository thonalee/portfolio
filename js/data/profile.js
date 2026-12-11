// 포트폴리오 콘텐츠. 페이지의 문구는 모두 이 파일에서 관리한다.
// 작업 이미지는 works[].id 기준으로 ./works-images.js(자동 생성)에서 가져온다.
// "TODO"가 남아 있으면 npm run check가 경고하고, npm run check:strict는 실패한다.

export const profile = {
  // meta의 title·description은 index.html의 <title>·meta와 같아야 한다 (공유 미리보기는 JS를 실행하지 않음)
  meta: {
    title: '이선화 | 콘텐츠 디자이너 포트폴리오',
    description: 'SNS 카드뉴스, 이벤트·상세페이지 디자인과 웹 퍼블리싱 포트폴리오',
  },

  name: '이선화',
  nameEn: 'Lee Seonhwa', // 상단 로고에 쓰임 (영문 표기는 본인이 쓰는 표기로 맞추기)
  role: 'Content Designer · Web Publisher',

  // 첫 화면 큰 제목 (줄 단위)
  heroTitle: ['Visual Content', 'Portfolio'],
  // 첫 화면 소개 (줄 단위). {name}은 이름으로 바뀐다
  intro: [
    '안녕하세요. 콘텐츠 디자이너·웹 퍼블리셔 {name}입니다.',
    '공공기관·병원·기업의 SNS와 웹 채널 콘텐츠를 디자인하고 운영했습니다.',
  ],

  // ABOUT 섹션 (문구 초안: 본인 표현으로 다듬기)
  headline: ['브랜드의 이야기를', '한눈에 읽히는 콘텐츠로 만듭니다.'],
  about: [
    '공공기관과 지자체, 병원, 기업의 SNS·블로그 채널에서 카드뉴스, 이벤트 이미지, 썸네일, 채널 스킨을 꾸준히 만들어 왔습니다.',
    '정보가 많은 콘텐츠일수록 구조를 먼저 정리하고, 캐릭터와 일러스트로 친근하게 전달하는 데 집중합니다.',
    '홈페이지 리뉴얼 퍼블리싱과 블로그·인스타그램 운영 경험이 있어 디자인부터 게시와 운영까지 함께할 수 있습니다.',
  ],

  contact: {
    headline: '브랜드의 이야기를 함께 만들 디자이너가 필요하신가요?',
    message: '궁금한 점이 있으시면 편하게 연락 주세요. 빠르게 답장드리겠습니다.',
    email: 'noom9514@naver.com',
    phone: '', // 선택: '010-0000-0000'
  },

  // 첫 화면·연락처에 보이는 외부 링크 (선택)
  links: [],

  categories: [
    { id: 'sns', label: '카드뉴스·SNS' },
    { id: 'event', label: '이벤트·프로모션' },
    { id: 'web', label: '상세·웹페이지' },
    { id: 'channel', label: '채널 스킨·썸네일' },
    { id: 'character', label: '캐릭터 콘텐츠' },
    { id: 'print', label: '인쇄·오프라인' },
  ],

  // 갤러리에 나오는 순서대로 적는다.
  works: [
    {
      id: 'haven-event',
      title: '이벤트 캐러셀·프로모션 이미지',
      client: '헤이븐 클리닉',
      category: 'event',
      summary:
        '피부·성형 클리닉의 월별 이벤트와 시즌 프로모션(블랙프라이데이, 추석 연휴 할인)에 쓰인 캐러셀 이미지와 진료 안내 공지입니다.',
      tasks: ['월별 이벤트 캐러셀 디자인', '시즌 프로모션 이미지', '휴진·진료 안내 공지', '모바일 이벤트 페이지'],
    },
    {
      id: 'kcc-calendar',
      title: '월간 저작권 달력',
      client: '한국저작권위원회',
      category: 'character',
      summary:
        '위원회 캐릭터를 활용해 매달 배포한 PC·태블릿·휴대폰 배경화면 달력과 SNS 공지 이미지입니다. 계절감을 살린 배경으로 매달 새로 구성했습니다.',
      tasks: ['9~12월 월간 달력 디자인', '기기별 배경화면 제작', '디바이스 목업·SNS 공지 이미지'],
    },
    {
      id: 'mmaa-skin',
      title: '시즌 채널 스킨',
      client: '군인공제회',
      category: 'channel',
      summary: '블로그·유튜브·페이스북 채널의 상단 이미지를 계절마다 같은 콘셉트로 맞춘 시즌 스킨입니다.',
      tasks: ['여름·가을·겨울 시즌 스킨', '블로그 PC·모바일 스킨', '유튜브·페이스북 커버'],
    },
    {
      id: 'haven-detail',
      title: '듀얼하안검 이벤트 상세페이지',
      client: '헤이븐 클리닉',
      category: 'web',
      summary: '시술 정보 플랫폼(강남언니)에 게시한 이벤트의 대표 이미지, 가로형 메인 배너, 상세페이지입니다.',
      tasks: ['정사각 대표 이미지', '가로형 메인 배너', '세로형 상세페이지'],
    },
    {
      id: 'kcc-instatoon',
      title: '캐릭터 인스타툰',
      client: '한국저작권위원회',
      category: 'character',
      summary:
        '위원회 캐릭터가 등장하는 에피소드형 인스타툰입니다. 팬 굿즈 제작, 릴스 배경음악 사용처럼 일상 속 저작권 궁금증을 만화로 풀었습니다.',
      tasks: ['EP.2 「최애굿즈, 내가 직접 만들어도 될까요?」', 'EP.3 「릴스에 노래 딱 10초만 쓰면 괜찮을까?」', '컷 구성·말풍선 연출'],
    },
    {
      id: 'daegu-thumbnail',
      title: '블로그·SNS 썸네일',
      client: '대구광역시',
      category: 'channel',
      summary: '대구시 공식 블로그, 시민 블로그 기자단, 인스타그램 게시물에 쓰인 썸네일입니다. 사진 위에서도 제목이 잘 읽히도록 정리했습니다.',
      tasks: ['공식 블로그 썸네일', '블로그 기자단 썸네일', '인스타그램 썸네일'],
    },
    {
      id: 'mmaa-finance',
      title: '금융 정보 카드뉴스',
      client: '군인공제회',
      category: 'sns',
      summary:
        '연말정산 공제 혜택, 보금자리론 개편처럼 복잡한 금융 정보를 회원이 이해하기 쉽게 정리한 카드뉴스 시리즈입니다.',
      tasks: ['「군인의 재무 인사이트」 시리즈', '「알뜰 재테크」 시리즈', '정보 구조화·도식화'],
    },
    {
      id: 'daegu-cardnews',
      title: '시정 홍보 카드뉴스',
      client: '대구광역시',
      category: 'sns',
      summary: '시민 참여 이벤트, 명절 인사, 민방위 훈련·불법시설 단속 안내 등 시정 소식을 전한 카드뉴스입니다.',
      tasks: ['참여 이벤트 카드뉴스', '명절·새해 인사', '안전·행정 안내'],
    },
    {
      id: 'kcc-event',
      title: 'SNS 참여 이벤트',
      client: '한국저작권위원회',
      category: 'event',
      summary: '미로 찾기 이벤트, 저작권 챌린지 등 SNS 참여 이벤트의 안내와 당첨자 발표 이미지입니다.',
      tasks: ['이벤트 안내 카드뉴스', '당첨자 발표', '챌린지 홍보 이미지'],
    },
    {
      id: 'mmaa-soldier',
      title: '「군인의 모든 것」 시리즈',
      client: '군인공제회',
      category: 'sns',
      summary: '병사 휴대전화 사용시간, 국군의 날 군 가족 혜택 등 군 생활 정보를 브라우저 창 콘셉트로 정리한 카드뉴스 시리즈입니다.',
      tasks: ['시리즈 템플릿 디자인', '국군의 날 특집', '표·아이콘 정보 구성'],
    },
    {
      id: 'haven-recruit',
      title: '채용 공고 페이지',
      client: '헤이븐 클리닉',
      category: 'web',
      summary: '병원 소개와 채용 내용을 한 페이지에 담은 세로형 채용 공고입니다.',
      tasks: ['채용 공고 상세페이지 디자인'],
    },
    {
      id: 'daegu-skin',
      title: '시즌 블로그 스킨',
      client: '대구광역시',
      category: 'channel',
      summary: '대구시 공식 블로그의 봄·여름·가을·겨울 시즌 스킨입니다.',
      tasks: ['사계절 블로그 상단 스킨'],
    },
    {
      id: 'kcc-cardnews',
      title: '저작권 정보 카드뉴스',
      client: '한국저작권위원회',
      category: 'sns',
      summary: '「이럴 땐 이 제도!」, 「저작권 상담사례」처럼 어려운 제도와 상담 사례를 캐릭터와 함께 풀어낸 정보 카드뉴스입니다.',
      tasks: ['「이럴 땐 이 제도!」 AI 저작물 등록 편', '「저작권 상담사례」 EP.23', '캐릭터 활용 레이아웃'],
    },
    {
      id: 'mmaa-newsletter',
      title: '월간 뉴스레터',
      client: '군인공제회',
      category: 'web',
      summary: '회원에게 발송한 월간 이메일 뉴스레터(10월·11월호)입니다. 이벤트와 소식을 한 화면에 정리했습니다.',
      tasks: ['이메일 뉴스레터 디자인', '섹션별 콘텐츠 배너'],
    },
    {
      id: 'youtube-thumbnail',
      title: '유튜브 썸네일',
      client: '대구광역시 · 한국저작권위원회',
      category: 'channel',
      summary: '시민 인터뷰 콘텐츠와 저작권 교육 영상의 유튜브 썸네일입니다.',
      tasks: ['대구시 「시민의 삶」 시리즈 썸네일', '저작권 교육 영상 썸네일'],
    },
    {
      id: 'daegu-booth',
      title: '마라톤 행사 홍보부스',
      client: '대구광역시',
      category: 'print',
      summary: '마라톤 행사장에 설치한 대구시 소셜미디어 홍보부스의 배너와 현수막입니다.',
      tasks: ['X배너·안내 배너', '부스 현수막'],
    },
    {
      id: 'rhyme-banner',
      title: '창립 10주년 워크샵 현수막',
      client: '주식회사 라임',
      category: 'print',
      summary: '창립 10주년 기념 워크샵 행사장에 쓰인 가로형 현수막입니다.',
      tasks: ['행사 현수막 디자인'],
    },
    {
      id: 'mmaa-event',
      title: '이벤트·기념일 콘텐츠',
      client: '군인공제회',
      category: 'event',
      summary: '카카오톡 채널 친구 추가 이벤트, 온라인 설문조사, 국군의 날·광복절 기념 이미지입니다.',
      tasks: ['참여 이벤트 안내·당첨자 발표', '설문조사 홍보', '기념일 이미지'],
    },
    {
      id: 'kcc-update',
      title: '위원회 소식 「Update」·1분 뉴스',
      client: '한국저작권위원회',
      category: 'sns',
      summary: '위원회 행사와 소식을 전하는 「Update」 카드뉴스와 「저작권 1분 뉴스」 시리즈입니다.',
      tasks: ['행사 소식 카드뉴스', '월간 「1분 뉴스」'],
    },
    {
      id: 'mmaa-shortform',
      title: '숏폼 영상 구성안',
      client: '군인공제회',
      category: 'sns',
      summary: '퇴직급여 연금식 분할급여 금리 인상 소식을 세로형 숏폼 영상으로 만들기 위한 장면별 구성안입니다.',
      tasks: ['9:16 장면 구성·디자인', '자막·정보 레이아웃'],
    },
    {
      id: 'kcc-meme',
      title: '캐릭터 밈 콘텐츠',
      client: '한국저작권위원회',
      category: 'character',
      summary: '유행하는 밈 형식에 위원회 캐릭터를 더해 친근하게 소통한 SNS 콘텐츠입니다.',
      tasks: ['밈 포맷 디자인', '캐릭터 표정·상황 연출'],
    },
  ],

  // 회사(대주제). Work·History에서 이 순서대로 묶는다. note는 회사 아래 보이는 설명(선택)
  companies: [
    { name: '코스믹이앤이' },
    { name: '헤이븐' },
    {
      name: '주식회사 라임',
      note: '스마트팩토리 분야 기업이라 디자인 작업물이 많지 않습니다. 사내 행사인 창립 10주년 워크샵 현수막을 담았습니다.',
    },
    {
      name: '에쓰지 · 와튼바이오',
      note: '법인만 나뉜 같은 회사로, 두 법인의 블로그·인스타그램 운영과 홈페이지 리뉴얼을 함께 맡았습니다.',
    },
  ],

  // 클라이언트별 프로젝트 이력. company는 위 companies[].name, works는 works[].id (상세 보기로 연결)
  history: [
    {
      company: '코스믹이앤이',
      client: '군인공제회',
      title: 'SNS·블로그 콘텐츠 디자인',
      tasks: ['금융·군 생활 정보 카드뉴스 시리즈', '월간 이메일 뉴스레터', '블로그·유튜브·페이스북 시즌 스킨', '이벤트·숏폼 영상 구성안'],
      works: ['mmaa-finance', 'mmaa-soldier', 'mmaa-newsletter', 'mmaa-skin', 'mmaa-event', 'mmaa-shortform'],
      links: [],
    },
    {
      company: '코스믹이앤이',
      client: '대구광역시',
      title: '소셜미디어 콘텐츠·행사 홍보물',
      tasks: ['시정 홍보 카드뉴스', '블로그·인스타그램·유튜브 썸네일', '시즌 블로그 스킨', '마라톤 행사 홍보부스'],
      works: ['daegu-cardnews', 'daegu-thumbnail', 'daegu-skin', 'daegu-booth', 'youtube-thumbnail'],
      links: [],
    },
    {
      company: '코스믹이앤이',
      client: '한국저작권위원회',
      title: 'SNS 콘텐츠 디자인',
      tasks: ['월간 저작권 달력', '캐릭터 인스타툰·밈', '저작권 정보 카드뉴스', 'SNS 참여 이벤트'],
      works: ['kcc-calendar', 'kcc-instatoon', 'kcc-meme', 'kcc-cardnews', 'kcc-update', 'kcc-event'],
      links: [],
    },
    {
      company: '헤이븐',
      client: '헤이븐 클리닉',
      title: '이벤트 관련 이미지 디자인',
      tasks: ['강남언니 이벤트 상세페이지', '이벤트 캐러셀', '채용 공고 페이지'],
      works: ['haven-detail', 'haven-event', 'haven-recruit'],
      links: [],
    },
    {
      company: '주식회사 라임',
      client: '주식회사 라임',
      title: '창립 10주년 워크샵 현수막',
      tasks: ['행사 현수막 디자인'],
      works: ['rhyme-banner'],
      links: [],
    },
    {
      company: '에쓰지 · 와튼바이오',
      client: '에쓰지 주식회사',
      title: '블로그 운영 · 홈페이지 리뉴얼',
      tasks: ['블로그 사진 보정 및 글 작성', '블로그 영상 1편 편집', '홈페이지 전체 리뉴얼 퍼블리싱'],
      works: [],
      links: [
        { label: '블로그', href: 'https://blog.naver.com/smartglbv' },
        { label: '홈페이지', href: 'http://www.smartglobal.kr/' },
      ],
    },
    {
      company: '에쓰지 · 와튼바이오',
      client: '와튼바이오',
      title: '인스타그램 · 블로그 관리',
      tasks: ['카드뉴스 제작', '이벤트 아이디어 제안'],
      works: [],
      links: [
        { label: '인스타그램', href: 'https://www.instagram.com/whartonbio/' },
        { label: '블로그', href: 'https://blog.naver.com/whartonbio' },
      ],
    },
  ],

  skills: [
    {
      group: '디자인',
      items: ['SNS 카드뉴스·인스타툰', '이벤트·프로모션 배너', '상세페이지·채용 페이지', '블로그·유튜브 채널 스킨', '썸네일', '현수막·행사 부스'],
    },
    {
      group: '퍼블리싱',
      items: ['홈페이지 리뉴얼 퍼블리싱', 'HTML · CSS'],
    },
    {
      group: '콘텐츠 운영',
      items: ['블로그·인스타그램 운영', '사진 보정', '블로그 글 작성', '영상 편집', '이벤트 아이디어 기획'],
    },
  ],

  // About 아래 흐르는 띠에 보이는 사용 툴·기술
  tools: ['Photoshop', 'Illustrator', 'HTML', 'CSS'],
};
