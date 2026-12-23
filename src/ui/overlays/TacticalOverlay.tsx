import { PROP_ASSETS } from '../../data/assets';
import { getUi } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';

/** 置於背景層之上、角色立繪之下（z-index: 1），絕不遮擋角色臉部與身體 */
export function TacticalBackdrop() {
  const active = useGameStore((s) => s.tacticalActive);
  if (!active) return null;

  return (
    <div className="tactical-backdrop" aria-hidden="true">
      <svg className="tactical-svg" viewBox="0 0 1280 720" preserveAspectRatio="none">
        {/* 極細淡等高線 */}
        <g fill="none" stroke="rgba(243, 236, 224, 0.55)" strokeWidth="1">
          <ellipse cx="640" cy="400" rx="220" ry="102" />
          <ellipse cx="640" cy="400" rx="340" ry="158" strokeDasharray="4 6" />
          <ellipse cx="640" cy="400" rx="470" ry="218" />
        </g>

        {/* 邊緣極細經緯刻度線 */}
        <g stroke="rgba(166, 138, 86, 0.65)" strokeWidth="1">
          {/* 頂邊刻度 */}
          <line x1="160" y1="0" x2="160" y2="12" />
          <line x1="320" y1="0" x2="320" y2="18" />
          <line x1="480" y1="0" x2="480" y2="12" />
          <line x1="640" y1="0" x2="640" y2="20" />
          <line x1="800" y1="0" x2="800" y2="12" />
          <line x1="960" y1="0" x2="960" y2="18" />
          <line x1="1120" y1="0" x2="1120" y2="12" />
          {/* 左側刻度 */}
          <line x1="0" y1="180" x2="14" y2="180" />
          <line x1="0" y1="360" x2="20" y2="360" />
          <line x1="0" y1="540" x2="14" y2="540" />
          {/* 右側刻度 */}
          <line x1="1266" y1="180" x2="1280" y2="180" />
          <line x1="1260" y1="360" x2="1280" y2="360" />
          <line x1="1266" y1="540" x2="1280" y2="540" />
        </g>

        {/* 低調座標角標 */}
        <g
          fill="rgba(243, 236, 224, 0.72)"
          fontSize="10"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          letterSpacing="1.2"
        >
          <text x="24" y="346">32°N</text>
          <text x="1226" y="346">118°E</text>
          <text x="620" y="32">N · 000</text>
        </g>
      </svg>
    </div>
  );
}

/** 左上偏下方平實顯示當前最新一條手諭便條 */
export function TacticalNotes() {
  const active = useGameStore((s) => s.tacticalActive);
  const notes = useGameStore((s) => s.tacticalNotes);
  const locale = useGameStore((s) => s.locale);

  if (!active || notes.length === 0) return null;

  const latestId = notes[notes.length - 1];
  const note = getUi(locale).tactical.notes[latestId];
  if (!note) return null;

  return (
    <div className="tactical-notes-layer" aria-live="polite">
      <div
        key={latestId}
        className="tactical-note"
        style={{ backgroundImage: `url('${PROP_ASSETS.prop_directive_slip}')` }}
      >
        <div className="tactical-note-content">
          <div className="tactical-note-head">{note.title}</div>
          <div className="tactical-note-body">{note.body}</div>
        </div>
      </div>
    </div>
  );
}
