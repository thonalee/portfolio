// 데이터 → HTML 문자열. DOM을 쓰지 않아 Node(scripts/check.mjs)에서도 실행된다.
import { toolIcon } from './icons.js';

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const ALLOWED_PROTOCOLS = ['http:', 'https:', 'mailto:', 'tel:'];

// http(s)·mailto·tel과 상대 경로만 허용한다. 스킴 판정은 브라우저와 같은 URL 파서에 맡기고,
// 파서가 지우는 제어문자와 프로토콜 상대 주소(//host)는 미리 거부한다.
export function safeHref(href) {
  if (typeof href !== 'string') return null;
  const value = href.trim();
  if (!value || /[\u0000-\u001F\u007F]/.test(value) || /^[\\/]{2}/.test(value)) return null;
  let url;
  try {
    url = new URL(value, 'http://relative.invalid/');
  } catch {
    return null;
  }
  return ALLOWED_PROTOCOLS.includes(url.protocol) ? value : null;
}

const isExternal = (href) => /^https?:/i.test(href);
const list = (value) => (Array.isArray(value) ? value.filter((v) => v != null && v !== '') : []);
const fill = (text, p) => String(text ?? '').replaceAll('{name}', p.name ?? '');

function link({ label, href }, className, extra = '') {
  const safe = safeHref(href);
  if (!safe || !String(label ?? '').trim()) return '';
  const ext = isExternal(safe) ? ' target="_blank" rel="noopener noreferrer"' : '';
  return `<a class="${className}" href="${escapeHtml(safe)}"${ext}${extra}>${escapeHtml(label)}</a>`;
}

export function categoryLabel(profile, id) {
  return list(profile.categories).find((c) => c.id === id)?.label ?? '';
}

// works-images.js에 이미지가 있는 작업만 노출한다.
export function visibleWorks(profile, workImages) {
  return list(profile.works).filter((w) => workImages?.[w.id]?.images?.length);
}

// 회사(대주제) → 이력(클라이언트) 묶음. companies 순서를 따르고,
// companies에 없는 회사나 company가 비어 있는 이력은 그 이름(없으면 클라이언트명)으로 뒤에 붙인다.
export function companyGroups(profile) {
  const groups = new Map();
  for (const c of list(profile.companies)) {
    const name = String(c?.name ?? '').trim();
    if (name && !groups.has(name)) groups.set(name, { name, note: String(c.note ?? '').trim(), rows: [] });
  }
  for (const h of list(profile.history)) {
    const name = String(h.company ?? '').trim() || String(h.client ?? '').trim();
    if (!name) continue;
    if (!groups.has(name)) groups.set(name, { name, note: '', rows: [] });
    groups.get(name).rows.push(h);
  }
  return [...groups.values()].filter((g) => g.rows.length);
}

// 작업 갤러리용 묶음: 회사 → 클라이언트 → 작업. 어느 이력에도 없는 작업은 마지막 '기타'로 모은다.
export function workGroups(profile, workImages) {
  const byId = new Map(visibleWorks(profile, workImages).map((w) => [w.id, w]));
  const placed = new Set();
  const take = (ids) =>
    list(ids)
      .map((id) => byId.get(id))
      .filter((w) => {
        if (!w || placed.has(w.id)) return false;
        placed.add(w.id);
        return true;
      });
  const groups = companyGroups(profile)
    .map((g) => ({
      name: g.name,
      note: g.note,
      subs: g.rows.map((h) => ({ client: h.client, works: take(h.works) })).filter((s) => s.works.length),
    }))
    .filter((g) => g.subs.length);
  const rest = [...byId.values()].filter((w) => !placed.has(w.id));
  if (rest.length) groups.push({ name: '기타 작업', note: '', subs: [{ client: '', works: rest }] });
  return groups;
}

/* ---------- 섹션 ---------- */

export function renderHero(p, workImages) {
  const works = visibleWorks(p, workImages);
  const clients = list(p.history).length;
  const title = list(p.heroTitle)
    .map((line) => `<span class="hero__line">${escapeHtml(line)}</span>`)
    .join('');
  const stats = [
    works.length ? [works.length, 'Projects', '포트폴리오 작업'] : null,
    clients ? [clients, 'Clients', '함께한 클라이언트'] : null,
  ].filter(Boolean);

  return `
    <p class="hero__role" data-reveal>${escapeHtml(p.role)}</p>
    <h1 class="hero__title" data-reveal>
      <span class="sr-only">${escapeHtml(p.name)} </span>${title}
    </h1>
    <div class="hero__intro" data-reveal>
      ${list(p.intro).map((line) => `<p>${escapeHtml(fill(line, p))}</p>`).join('')}
    </div>
    ${
      stats.length
        ? `<dl class="hero__stats" data-reveal>${stats
            .map(
              ([n, en, ko]) =>
                `<div class="hero__stat"><dt><span lang="en">${en}</span> <span class="sr-only">${ko}</span></dt><dd>${n}</dd></div>`,
            )
            .join('')}</dl>`
        : ''
    }`;
}

export function renderAbout(p) {
  const headline = list(p.headline)
    .map((line) => `<span>${escapeHtml(line)}</span>`)
    .join('');
  const paragraphs = list(p.about).map((t) => `<p>${escapeHtml(fill(t, p))}</p>`).join('');
  const skills = list(p.skills).filter((g) => list(g.items).length);
  if (!headline && !paragraphs && !skills.length) return '';
  return `
    <div class="about">
      ${headline ? `<p class="about__headline" data-reveal>${headline}</p>` : ''}
      ${paragraphs ? `<div class="about__text" data-reveal>${paragraphs}</div>` : ''}
    </div>
    ${
      skills.length
        ? `<div class="skills">${skills
            .map(
              (g, i) => `
          <div class="skill" data-reveal style="--d:${i * 90}ms">
            <span class="skill__no" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <h3 class="skill__title">${escapeHtml(g.group)}</h3>
            <ul class="skill__list">${list(g.items).map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
          </div>`,
            )
            .join('')}</div>`
        : ''
    }`;
}

// 흐르는 띠는 아주 넓은 화면에서도 끊기지 않도록 항목을 최소 16개까지 반복한다.
// 스크린리더에는 숨긴 목록 하나만 읽히고, 움직이는 띠는 장식으로 숨긴다.
const MARQUEE_MIN_ITEMS = 16;

export function renderTools(p) {
  const names = list(p.tools).filter((t) => typeof t === 'string' && t.trim());
  if (!names.length) return '';
  const rounds = Math.ceil(MARQUEE_MIN_ITEMS / names.length);
  // 아이콘이 있는 툴은 아이콘만, 없는 툴은 이름 글자로 보여 준다 (이름은 위 sr-only 목록이 읽어 줌)
  const item = (n) => toolIcon(n) || escapeHtml(n);
  const loop = Array.from({ length: rounds }, (_, r) =>
    names
      .map((n) => {
        const cls = [toolIcon(n) ? 'has-icon' : '', r ? 'is-repeat' : ''].filter(Boolean).join(' ');
        return `<li${cls ? ` class="${cls}"` : ''}>${item(n)}</li>`;
      })
      .join(''),
  ).join('');
  return `
    <ul class="sr-only" aria-label="사용 툴">${names.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
    <div class="marquee" aria-hidden="true">
      <div class="marquee__track">
        <ul class="marquee__list">${loop}</ul>
        <ul class="marquee__list marquee__list--clone">${loop}</ul>
      </div>
    </div>`;
}

export function renderFilters(p, workImages) {
  const works = visibleWorks(p, workImages);
  if (!works.length) return '';
  const used = list(p.categories).filter((c) => works.some((w) => w.category === c.id));
  const button = (id, label, count, pressed) =>
    `<li><button type="button" class="chip" data-filter="${escapeHtml(id)}" aria-pressed="${pressed}">${escapeHtml(label)}<span class="chip__count">${count}</span></button></li>`;
  return `<ul class="filters" aria-label="작업 분류">${[
    button('all', '전체', works.length, true),
    ...used.map((c) => button(c.id, c.label, works.filter((w) => w.category === c.id).length, false)),
  ].join('')}</ul>`;
}

// subClient: 소제목으로 이미 보이는 클라이언트명. 카드의 클라이언트가 이와 같으면 카드에서는 생략한다.
function workCard(p, workImages, w, i, subClient) {
  const img = workImages[w.id];
  const category = escapeHtml(categoryLabel(p, w.category));
  const sub =
    subClient && w.client === subClient
      ? category
      : `${escapeHtml(w.client)}<span class="work-card__bar" aria-hidden="true">|</span>${category}`;
  return `
      <li class="work-card" data-category="${escapeHtml(w.category)}" data-reveal style="--d:${(i % 3) * 90}ms">
        <button type="button" class="work-card__button" data-work-id="${escapeHtml(w.id)}" aria-haspopup="dialog">
          <span class="work-card__thumb">
            <img src="${escapeHtml(img.cover)}" alt="" width="800" height="1000" loading="lazy" decoding="async" draggable="false">
            <span class="work-card__count">${img.images.length}장</span>
          </span>
          <span class="work-card__meta">
            <strong class="work-card__title">${escapeHtml(w.title)}</strong>
            <span class="work-card__sub">${sub}</span>
          </span>
        </button>
      </li>`;
}

export function renderWorks(p, workImages) {
  const groups = workGroups(p, workImages);
  if (!groups.length) return '';
  return `<div class="work-groups">${groups
    .map((g, gi) => {
      const total = g.subs.reduce((n, s) => n + s.works.length, 0);
      // 클라이언트가 둘 이상일 때만 클라이언트 소제목을 단다 (하나면 회사명으로 충분)
      const showSub = g.subs.length > 1;
      const subs = g.subs
        .map((s) => {
          // 카드에서 생략할 이름: 소제목이 있으면 그 클라이언트명, 없으면 회사명 (같은 이름을 두 번 쓰지 않게)
          const shown = showSub ? s.client : g.name;
          const grid = `<ul class="work-grid">${s.works.map((w, i) => workCard(p, workImages, w, i, shown)).join('')}</ul>`;
          return showSub
            ? `<div class="work-sub" data-work-sub>
                <h4 class="work-sub__name">${escapeHtml(s.client)}<span class="work-sub__count"><span class="sr-only">작업 </span><span data-count>${s.works.length}</span><span class="sr-only">개</span></span></h4>
                ${grid}
              </div>`
            : `<div class="work-sub" data-work-sub>${grid}</div>`;
        })
        .join('');
      // 섹션에 이름(aria-labelledby)을 붙이지 않는다: Work·History에 같은 회사명 랜드마크가 겹치지 않도록 제목 탐색만 쓴다
      return `
    <section class="work-group" data-work-group>
      <header class="work-group__head" data-reveal>
        <h3 class="work-group__name" id="work-group-${gi}">${escapeHtml(g.name)}</h3>
        <p class="work-group__meta">작업 <span data-count>${total}</span>개</p>
        ${g.note ? `<p class="work-group__note">${escapeHtml(g.note)}</p>` : ''}
      </header>
      <div class="work-subs">${subs}</div>
    </section>`;
    })
    .join('')}</div>`;
}

// order: 이전/다음으로 이동할 작업 id 순서 (필터·클라이언트 기준). 없으면 전체 순서.
export function renderWorkDetail(p, workImages, id, order = null) {
  const all = visibleWorks(p, workImages);
  let works = all;
  if (Array.isArray(order) && order.length) {
    const byId = new Map(all.map((w) => [w.id, w]));
    const picked = order.map((o) => byId.get(o)).filter(Boolean);
    if (picked.some((w) => w.id === id)) works = picked;
  }
  const index = works.findIndex((w) => w.id === id);
  if (index < 0) return '';
  const w = works[index];
  const imgs = workImages[w.id].images;
  const orderAttr = escapeHtml(works.map((x) => x.id).join(','));
  const navButton = (target, dir) =>
    `<button type="button" class="detail-nav__btn detail-nav__btn--${dir}" data-work-id="${escapeHtml(target.id)}" data-work-order="${orderAttr}">
      <span class="detail-nav__dir">${dir === 'prev' ? '← 이전 작업' : '다음 작업 →'}</span>
      <span class="detail-nav__title">${escapeHtml(target.title)}</span>
    </button>`;
  const prev = works[(index - 1 + works.length) % works.length];
  const next = works[(index + 1) % works.length];

  return `
    <header class="detail__head">
      <p class="detail__eyebrow">${escapeHtml(w.client)} · ${escapeHtml(categoryLabel(p, w.category))}</p>
      <h2 class="detail__title" id="detail-title" tabindex="-1">${escapeHtml(w.title)}</h2>
      ${w.summary ? `<p class="detail__summary">${escapeHtml(w.summary)}</p>` : ''}
      ${
        list(w.tasks).length
          ? `<ul class="detail__tasks">${list(w.tasks).map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>`
          : ''
      }
    </header>
    <div class="detail__images">
      ${imgs
        .map(
          (img, i) =>
            `<img src="${escapeHtml(img.src)}" alt="${escapeHtml(`${w.title} ${i + 1}`)}" width="${img.w}" height="${img.h}" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async" draggable="false">`,
        )
        .join('')}
    </div>
    ${works.length > 1 ? `<nav class="detail-nav" aria-label="다른 작업">${navButton(prev, 'prev')}${navButton(next, 'next')}</nav>` : ''}`;
}

export function renderHistory(p, workImages) {
  const groups = companyGroups(p);
  if (!groups.length) return '';
  const visible = new Set(visibleWorks(p, workImages).map((w) => w.id));
  const row = (h, i, company) => {
    const ids = list(h.works).filter((id) => visible.has(id));
    const preview = ids.length ? workImages[ids[0]].cover : '';
    const action = ids.length
      ? `<button type="button" class="history__more" data-work-id="${escapeHtml(ids[0])}" data-work-order="${escapeHtml(ids.join(','))}" aria-haspopup="dialog">작업 ${ids.length}개 보기<span class="history__arrow" aria-hidden="true">→</span></button>`
      : list(h.links)
          .map((l) => link(l, 'history__ext'))
          .join('');
    // 회사명과 클라이언트명이 같으면 같은 이름을 두 번 쓰지 않고 프로젝트명을 제목으로 쓴다
    const sameName = String(h.client ?? '').trim() === company;
    const heading = sameName ? h.title || h.client : h.client;
    return `
        <li class="history__row" data-reveal style="--d:${Math.min(i, 4) * 60}ms"${preview ? ` data-preview="${escapeHtml(preview)}"` : ''}>
          <div class="history__name">
            <h4 class="history__client">${escapeHtml(heading)}</h4>
            ${!sameName && h.title ? `<p class="history__title">${escapeHtml(h.title)}</p>` : ''}
          </div>
          <ul class="history__tasks">${list(h.tasks).map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
          <div class="history__action">${action}</div>
        </li>`;
  };
  return `<div class="history-groups">${groups
    .map(
      (g, gi) => `
    <section class="history-group">
      <header class="history-group__head" data-reveal>
        <h3 class="history-group__name" id="history-group-${gi}">${escapeHtml(g.name)}</h3>
        ${g.note ? `<p class="history-group__note">${escapeHtml(g.note)}</p>` : ''}
      </header>
      <ol class="history">${g.rows.map((h, i) => row(h, i, g.name)).join('')}</ol>
    </section>`,
    )
    .join('')}</div>`;
}

export function renderContact(p) {
  const c = p.contact ?? {};
  const mail = c.email ? safeHref(`mailto:${c.email}`) : null;
  const tel = c.phone ? safeHref(`tel:${String(c.phone).replace(/[^0-9+]/g, '')}`) : null;
  const links = list(p.links).map((l) => `<li>${link(l, 'contact__ext')}</li>`).join('');
  if (!mail && !tel && !c.message && !links) return '';
  return `
    ${c.headline ? `<p class="contact__lead" data-reveal>${escapeHtml(c.headline)}</p>` : ''}
    ${mail ? `<a class="contact__email" href="${escapeHtml(mail)}" data-reveal>${escapeHtml(c.email)}</a>` : ''}
    ${tel ? `<a class="contact__phone" href="${escapeHtml(tel)}" data-reveal>${escapeHtml(c.phone)}</a>` : ''}
    ${c.message ? `<p class="contact__message" data-reveal>${escapeHtml(c.message)}</p>` : ''}
    ${
      mail
        ? `<div class="contact__actions" data-reveal>
            <a class="btn btn--primary" href="${escapeHtml(mail)}">메일 보내기</a>
            <button type="button" class="btn btn--line" data-copy="${escapeHtml(c.email)}">이메일 복사</button>
            <span class="contact__status" role="status" aria-live="polite"></span>
          </div>`
        : ''
    }
    ${links ? `<ul class="contact__links">${links}</ul>` : ''}`;
}

// index.html의 data-slot 값과 1:1로 대응한다.
export const slotRenderers = {
  hero: renderHero,
  about: renderAbout,
  tools: renderTools,
  filters: renderFilters,
  works: renderWorks,
  history: renderHistory,
  contact: renderContact,
};

export function renderAll(profile, workImages) {
  return Object.fromEntries(
    Object.entries(slotRenderers).map(([key, fn]) => [key, fn(profile, workImages).trim()]),
  );
}
