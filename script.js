// Mixpanel 초기화 (공식 스니펫이 로드한 뒤 스텁이 이 호출을 큐에 넣고, 라이브러리 로드 후 실행)
mixpanel.init('89d633d80e4c83427c1fe14845301378', {
  track_pageview: true,
  persistence: 'localStorage',
});

const quotes = [
  { text: '시작이 반이다.', author: '아리스토텔레스' },
  { text: '오늘 할 수 있는 일을 내일로 미루지 마라.', author: '벤자민 프랭클린' },
  { text: '작은 것이 아름답다.', author: 'E. F. 슈마허' },
  { text: '실패는 성공의 어머니이다.', author: '토마스 에디슨' },
  { text: '지금이 가장 좋은 때다.', author: '마크 트웨인' },
  { text: '천 리 길도 한 걸음부터.', author: '노자' },
  { text: '포기하지 않으면 실패가 아니다.', author: '마이클 조던' },
  { text: '오늘 하루를 최선으로 살아라.', author: '랄프 왈도 에머슨' },
];

const quoteEl = document.getElementById('quote');
const authorEl = document.querySelector('.author');
const shuffleBtn = document.getElementById('shuffle');

function pickRandom() {
  const i = Math.floor(Math.random() * quotes.length);
  return quotes[i];
}

function showQuote() {
  const { text, author } = pickRandom();
  quoteEl.textContent = text;
  authorEl.textContent = `— ${author}`;

  // 명언 변경 시 Mixpanel 이벤트 (스텁이 큐에 넣어 라이브러리 로드 후 전송)
  mixpanel.track('명언 노출', {
    event_type: 'quote_display',
    quote_text: text,
    quote_author: author,
    screen: '오늘의 한 줄',
  });
}

shuffleBtn.addEventListener('click', function () {
  mixpanel.track('명언 바꾸기 버튼 클릭', {
    click_target: 'button',
    button_id: 'shuffle',
    button_label: '다른 문구 보기',
    screen: '오늘의 한 줄',
    action: 'quote_shuffle',
  });
  showQuote();
});

// 최초 로드 시 표시된 명언 트래킹
showQuote();
mixpanel.track('페이지 진입', {
  event_type: 'page_view',
  page_name: '오늘의 한 줄',
  screen: '오늘의 한 줄',
});
