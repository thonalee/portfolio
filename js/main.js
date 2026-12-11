import { profile } from './data/profile.js';
import { workImages } from './data/works-images.js';
import { renderAll, renderWorkDetail } from './render.js';

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- 내용 채우기 ---------- */

function applyText() {
  document.querySelectorAll('[data-name]').forEach((el) => (el.textContent = profile.name ?? ''));
  document.querySelectorAll('[data-logo]').forEach((el) => (el.textContent = profile.nameEn || profile.name || ''));
  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));
}

function renderSlots() {
  const html = renderAll(profile, workImages);
  for (const [key, markup] of Object.entries(html)) {
    const slot = document.querySelector(`[data-slot="${key}"]`);
    if (slot) slot.innerHTML = markup;
  }
  // 내용이 하나도 없는 섹션은 숨기고, 그 섹션을 가리키는 링크도 숨긴다.
  document.querySelectorAll('main section[id]').forEach((section) => {
    const slots = [...section.querySelectorAll('[data-slot]')];
    if (!slots.length || slots.some((s) => s.innerHTML.trim())) return;
    section.hidden = true;
    document.querySelectorAll(`a[href="#${section.id}"]`).forEach((a) => {
      (a.closest('li') ?? a).hidden = true;
    });
  });
}

/* ---------- #섹션 주소로 들어온 경우 ---------- */

// 섹션 내용은 JS가 채우므로, 브라우저가 처음 잡은 위치는 내용이 들어오기 전 기준이다.
// 렌더 뒤에 같은 섹션으로 다시 맞춘다. (#work=… 상세 링크는 setupDialog가 처리)
function scrollToHash() {
  const hash = location.hash.slice(1);
  if (!hash || hash.startsWith('work=')) return;
  // 새로고침·뒤로/앞으로 가기는 브라우저가 보던 위치를 복원하므로 건드리지 않는다.
  const navType = performance.getEntriesByType?.('navigation')[0]?.type;
  if (navType === 'reload' || navType === 'back_forward') return;
  let id = '';
  try {
    id = decodeURIComponent(hash);
  } catch {
    return;
  }
  const target = document.getElementById(id);
  if (!target || target.closest('[hidden]')) return;
  const jump = () => {
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    target.scrollIntoView({ block: 'start' });
    root.style.scrollBehavior = previous;
  };
  jump();
  // 웹폰트가 늦게 적용되면 높이가 조금 달라지므로 한 번 더 맞춘다 (그사이 사용자가 스크롤했으면 두지 않음).
  const landed = window.scrollY;
  document.fonts?.ready
    .then(() =>
      requestAnimationFrame(() => {
        if (Math.abs(window.scrollY - landed) < 2) jump();
      }),
    )
    .catch(() => {});
}

/* ---------- 스크롤 등장 효과 ---------- */

function setupReveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) return;
  root.classList.add('has-reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  targets.forEach((el) => observer.observe(el));
}

/* ---------- 분류 필터 ---------- */

function setupFilters() {
  const filters = document.querySelector('[data-slot="filters"]');
  if (!filters) return;
  filters.addEventListener('click', (e) => {
    const button = e.target.closest('[data-filter]');
    if (!button) return;
    const value = button.dataset.filter;
    filters.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    document.querySelectorAll('.work-card').forEach((card) => {
      card.hidden = value !== 'all' && card.dataset.category !== value;
      card.classList.add('is-visible'); // 필터로 다시 보이는 카드는 바로 표시
    });
    // 보이는 카드가 없는 클라이언트·회사 묶음은 숨기고, 묶음의 작업 수를 다시 센다.
    const recount = (box, countEl) => {
      const n = box.querySelectorAll('.work-card:not([hidden])').length;
      box.hidden = n === 0;
      if (countEl) countEl.textContent = String(n);
      if (n) box.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
    };
    document.querySelectorAll('[data-work-sub]').forEach((sub) => recount(sub, sub.querySelector('.work-sub__count [data-count]')));
    document.querySelectorAll('[data-work-group]').forEach((group) => recount(group, group.querySelector('.work-group__meta [data-count]')));
  });
}

/* ---------- 헤더·모바일 메뉴 ---------- */

let closeMenu = () => {};

function setupHeader() {
  const header = document.querySelector('.header');
  const toggle = document.querySelector('.header__toggle');
  const menu = document.getElementById('gnb');
  if (!header || !toggle || !menu) return;
  const label = toggle.querySelector('.sr-only');

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setOpen = (opened) => {
    toggle.setAttribute('aria-expanded', String(opened));
    if (label) label.textContent = opened ? '메뉴 닫기' : '메뉴 열기';
    menu.classList.toggle('is-open', opened);
    header.classList.toggle('is-menu-open', opened);
  };
  closeMenu = () => setOpen(false);

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !menu.classList.contains('is-open')) return;
    const hadFocus = menu.contains(document.activeElement);
    setOpen(false);
    if (hadFocus) toggle.focus();
  });

  // 현재 보고 있는 섹션을 메뉴에 표시
  const links = new Map([...menu.querySelectorAll('a[href^="#"]')].map((a) => [a.hash.slice(1), a]));
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach((a) => a.removeAttribute('aria-current'));
        links.get(entry.target.id)?.setAttribute('aria-current', 'true');
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s));
}

/* ---------- 작업 상세 (dialog) ---------- */

function setupDialog() {
  const dialog = document.getElementById('work-dialog');
  const body = dialog?.querySelector('[data-slot="detail"]');
  if (!dialog || !body || typeof dialog.showModal !== 'function') return;
  let returnFocus = null;
  let active = false; // 열린 뒤 정리(finishClose)가 끝나기 전까지 true
  let pressStartedOnBackdrop = false;

  const visibleCardOrder = () =>
    [...document.querySelectorAll('.work-card:not([hidden]) [data-work-id]')].map((b) => b.dataset.workId);

  const open = (id, order) => {
    const markup = renderWorkDetail(profile, workImages, id, order);
    if (!markup) return false;
    const wasOpen = dialog.open;
    body.innerHTML = markup;
    dialog.scrollTo(0, 0);
    const hash = `#work=${encodeURIComponent(id)}`;
    if (wasOpen) {
      history.replaceState({ workDialog: true }, '', hash);
      // 이전/다음으로 바뀐 작업 제목으로 포커스를 옮겨 스크린리더가 새 작업을 읽게 한다.
      body.querySelector('#detail-title')?.focus();
    } else {
      closeMenu();
      returnFocus = document.activeElement;
      // 뒤로가기로 닫을 수 있게 기록을 하나 쌓는다. 이미 상세 기록 위(예: '앞으로 가기'로 돌아온 경우)면 쌓지 않고 바꾼다.
      if (history.state?.workDialog) history.replaceState({ workDialog: true }, '', hash);
      else history.pushState({ workDialog: true }, '', hash);
      dialog.showModal();
      active = true;
      root.classList.add('is-locked');
      dialog.querySelector('.dialog__close')?.focus();
    }
    return true;
  };

  // 닫힌 뒤 정리: 스크롤 잠금 해제, 내용 비우기, 주소의 #work= 되돌리기, 포커스 복귀. 한 번만 실행된다.
  // dialog의 close 이벤트는 비동기라, 직접 닫는 경로에서는 이벤트를 기다리지 않고 바로 정리한다.
  const finishClose = (fromHistory) => {
    if (!active) return;
    active = false;
    root.classList.remove('is-locked');
    body.innerHTML = '';
    if (!fromHistory && history.state?.workDialog) history.back();
    returnFocus?.focus?.({ preventScroll: true });
  };
  const close = (fromHistory = false) => {
    if (dialog.open) dialog.close();
    finishClose(fromHistory);
  };

  // Esc처럼 브라우저가 직접 닫은 경우. 늦게 도착한 이전 close 이벤트가 다시 연 창을 정리하지 않게 열림 상태를 확인한다.
  dialog.addEventListener('close', () => {
    if (!dialog.open) finishClose(false);
  });
  // 뒤로가기로 닫는 경우 (주소는 이미 되돌아가 있음)
  window.addEventListener('popstate', () => {
    if (dialog.open || active) close(true);
  });

  // 패널 바깥(어두운 영역)에서 누르고 뗀 경우에만 닫는다 (글자 드래그 중 닫힘 방지).
  dialog.addEventListener('pointerdown', (e) => {
    pressStartedOnBackdrop = e.target === dialog;
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog && pressStartedOnBackdrop) close();
    pressStartedOnBackdrop = false;
  });
  dialog.querySelector('.dialog__close')?.addEventListener('click', () => close());

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-work-id]');
    if (!trigger) return;
    e.preventDefault();
    const order = trigger.dataset.workOrder
      ? trigger.dataset.workOrder.split(',')
      : trigger.closest('.work-card')
        ? visibleCardOrder()
        : null;
    open(trigger.dataset.workId, order);
  });

  // #work=<id> 링크로 들어오면 해당 작업을 연다. 잘못된 값이면 해시를 지운다.
  const match = location.hash.match(/^#work=(.*)$/);
  if (match) {
    let id = '';
    try {
      id = decodeURIComponent(match[1]);
    } catch {
      id = '';
    }
    history.replaceState(null, '', location.pathname + location.search);
    if (id) open(id, null);
  }
}

/* ---------- 프로젝트 이력: 마우스를 올리면 미리보기 이미지 ---------- */

function setupHistoryPreview() {
  if (!finePointer) return;
  const list = document.querySelector('[data-slot="history"]');
  if (!list?.querySelector('.history__row')) return;
  const img = document.createElement('img');
  img.className = 'cursor-preview';
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');
  document.body.append(img);

  let x = 0;
  let y = 0;
  let frame = 0;
  const place = () => {
    frame = 0;
    img.style.transform = `translate3d(${x + 24}px, ${y - 120}px, 0)`;
  };
  list.addEventListener('pointermove', (e) => {
    const row = e.target.closest('.history__row[data-preview]');
    if (!row) {
      img.classList.remove('is-shown');
      return;
    }
    if (img.getAttribute('src') !== row.dataset.preview) img.src = row.dataset.preview;
    img.classList.add('is-shown');
    x = e.clientX;
    y = e.clientY;
    if (!frame) frame = requestAnimationFrame(place);
  });
  list.addEventListener('pointerleave', () => img.classList.remove('is-shown'));
}

/* ---------- 작업 이미지 보호 ---------- */

// 우클릭 저장·끌어서 저장·페이지 저장(Ctrl/Cmd+S)을 막는다. 인쇄는 CSS(@media print)에서 이미지를 숨긴다.
// 화면 캡처(PrtSc, 캡처 도구, 휴대폰 촬영)와 개발자 도구는 웹페이지에서 막을 수 없다.
function setupImageGuard() {
  const guarded = (target) => target instanceof Element && target.closest('img, .work-card__thumb');
  document.addEventListener('contextmenu', (e) => {
    if (guarded(e.target)) e.preventDefault();
  });
  document.addEventListener('dragstart', (e) => {
    if (guarded(e.target)) e.preventDefault();
  });
  document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd+S만 막는다 (Ctrl+Shift+S 같은 브라우저 기능 단축키는 건드리지 않음). 비라틴 자판도 위치(code)로 확인
    const isS = String(e.key ?? '').toLowerCase() === 's' || e.code === 'KeyS';
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && isS) e.preventDefault();
  });
}

/* ---------- 이메일 복사 ---------- */

function setupCopy() {
  document.addEventListener('click', async (e) => {
    const button = e.target.closest('[data-copy]');
    if (!button) return;
    const status = button.parentElement?.querySelector('.contact__status');
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      if (status) status.textContent = '이메일 주소를 복사했습니다.';
    } catch {
      if (status) status.textContent = `복사하지 못했습니다. ${button.dataset.copy}`;
    }
    setTimeout(() => {
      if (status) status.textContent = '';
    }, 2500);
  });
}

// 한 기능이 실패해도 나머지는 동작하도록 각각 실행한다.
for (const step of [applyText, renderSlots, scrollToHash, setupReveal, setupFilters, setupHeader, setupDialog, setupHistoryPreview, setupImageGuard, setupCopy]) {
  try {
    step();
  } catch (err) {
    console.error(`[portfolio] ${step.name} 실패`, err);
  }
}
