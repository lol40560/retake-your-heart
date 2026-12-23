import type { CSSProperties } from 'react';
import { getUi } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';

const PETALS = [
  { left: '6%', dur: '5.6s', del: '0s', drift: '90px' },
  { left: '16%', dur: '6.8s', del: '0.7s', drift: '-60px' },
  { left: '28%', dur: '5.9s', del: '1.3s', drift: '110px' },
  { left: '39%', dur: '7.1s', del: '0.3s', drift: '-80px' },
  { left: '51%', dur: '6.2s', del: '1.9s', drift: '70px' },
  { left: '63%', dur: '5.5s', del: '0.9s', drift: '-100px' },
  { left: '74%', dur: '6.6s', del: '1.5s', drift: '85px' },
  { left: '84%', dur: '5.8s', del: '0.4s', drift: '-75px' },
  { left: '93%', dur: '6.9s', del: '2.1s', drift: '55px' },
];

export function AdvantageOverlay() {
  const active = useGameStore((s) => s.advantageActive);
  const locale = useGameStore((s) => s.locale);
  const ui = getUi(locale).advantage;
  if (!active) return null;

  return (
    <>
      {/* 粒子與暖光層置於橫幅與對話框之下（z-index: 8），絕不遮擋文字 */}
      <div className="advantage-particles-layer" aria-hidden="true">
        {PETALS.map((p, idx) => (
          <i
            key={idx}
            className="advantage-petal"
            style={
              {
                left: p.left,
                '--dur': p.dur,
                '--del': p.del,
                '--drift': p.drift,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* 民國號外雙細線匾額橫幅（置於粒子之上，z-index: 14） */}
      <div className="advantage-banner-layer" aria-hidden="true">
        <div className="advantage-banner">
          <div className="advantage-banner-inner">
            <span className="advantage-kicker">{ui.kicker}</span>
            <strong>{ui.headline}</strong>
            <span className="advantage-sub">{ui.sub}</span>
          </div>
        </div>
      </div>
    </>
  );
}
