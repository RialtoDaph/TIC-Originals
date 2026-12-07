'use client';

import { useStore } from './StoreProvider';
import s from './Header.module.css';

// Inline SVG flags: emoji flags don't render on Windows.
function FlagDE() {
  return (
    <svg viewBox="0 0 5 3" className={s.flag} aria-hidden="true">
      <rect width="5" height="1" y="0" fill="#000" />
      <rect width="5" height="1" y="1" fill="#DD0000" />
      <rect width="5" height="1" y="2" fill="#FFCE00" />
    </svg>
  );
}

function FlagUS() {
  // 13 stripes (7 red, 6 white), blue canton with a simplified star field.
  const stars = [0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3, 4].map((c) => ({ x: 12 + c * 18.5, y: 10 + r * 16.5 })));
  return (
    <svg viewBox="0 0 247 130" className={s.flag} aria-hidden="true">
      <rect width="247" height="130" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={i * 10} width="247" height="10" fill="#B22234" />
      ))}
      <rect width="99" height="70" fill="#3C3B6E" />
      {stars.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3.6" fill="#fff" />
      ))}
    </svg>
  );
}

export function LangToggle() {
  const { lang, toggleLang } = useStore();
  return (
    <button type="button" className={s.lang} onClick={toggleLang} aria-label={lang === 'de' ? 'Switch to English' : 'Auf Deutsch umschalten'}>
      <span className={s.flagWrap} data-on={lang === 'de'} title="Deutsch">
        <FlagDE />
      </span>
      <span className={s.flagWrap} data-on={lang === 'en'} title="English">
        <FlagUS />
      </span>
    </button>
  );
}
