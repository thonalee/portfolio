// 툴 아이콘 (인라인 SVG). 외부 파일·CDN 없이 직접 그린 단순화 버전이다.
// profile.tools의 이름(대소문자 무시)으로 찾는다. 없는 이름은 render.js에서 글자로 표시한다.

const tile = (bg, fg, label) => `
  <svg class="tool-icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <rect width="64" height="64" rx="14" fill="${bg}"/>
    <text x="32" y="43" text-anchor="middle" font-size="29" font-weight="800" letter-spacing="-0.5" fill="${fg}">${label}</text>
  </svg>`;

// 방패 안에 툴 이름을 글자로 넣는다. 방패 위쪽 폭(약 46)을 넘지 않게 글자 폭을 40으로 고정한다.
// letter-spacing을 직접 지정해 스킬 줄(li)의 음수 자간이 물려 들어와 글자가 붙지 않게 한다.
const shield = (base, light, label) => `
  <svg class="tool-icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <path d="M7 3h50l-4.6 51.5L32 61l-20.4-6.5z" fill="${base}"/>
    <path d="M32 7.5v48.6l16.4-5.2L52.6 7.5z" fill="${light}"/>
    <text x="32" y="37" text-anchor="middle" font-size="17" font-weight="800" letter-spacing="0" fill="#fff"${label.length > 3 ? ' textLength="40" lengthAdjust="spacingAndGlyphs"' : ''}>${label}</text>
  </svg>`;

const ICONS = {
  photoshop: tile('#001E36', '#31A8FF', 'Ps'),
  illustrator: tile('#330000', '#FF9A00', 'Ai'),
  html: shield('#E34F26', '#EF652A', 'HTML'),
  html5: shield('#E34F26', '#EF652A', 'HTML'),
  css: shield('#1572B6', '#33A9DC', 'CSS'),
  css3: shield('#1572B6', '#33A9DC', 'CSS'),
};

export function toolIcon(name) {
  return ICONS[String(name ?? '').trim().toLowerCase()] ?? '';
}
