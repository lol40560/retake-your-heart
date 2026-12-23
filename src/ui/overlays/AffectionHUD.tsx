import { getUi } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';

export function AffectionHUD() {
  const state = useGameStore((s) => s.state);
  const hudFlipping = useGameStore((s) => s.hudFlipping);
  const suspicionVisible = useGameStore((s) => s.suspicionVisible);
  const openModal = useGameStore((s) => s.openModal);
  const locale = useGameStore((s) => s.locale);
  const ui = getUi(locale).hud;

  const isNegative = state.surfaceAffection < 0;

  return (
    <div className="aff-hud-wrap">
      <div className="aff-top-row">
        <div className="aff-card-scene">
          <div
            className={`aff-card-inner ${state.affectionRevealed ? 'is-flipped' : ''} ${
              hudFlipping ? 'is-flipping' : ''
            }`}
          >
            {/* 正面：極簡表面好感單行標籤 */}
            <div className={`aff-face aff-face-surface ${isNegative ? 'is-negative' : ''}`}>
              <span className="aff-dot" aria-hidden="true" />
              <span className="aff-label">{ui.surfaceAffection}</span>
              <span className="aff-value num-tabular">
                {state.surfaceAffection > 0
                  ? `+${state.surfaceAffection}`
                  : state.surfaceAffection}
              </span>
            </div>

            {/* 背面：日記揭露後的真實好感單行標籤（海棠粉反差） */}
            <div className="aff-face aff-face-true">
              <span className="aff-dot" aria-hidden="true" />
              <span className="aff-label">{ui.trueAffection}</span>
              <span className="aff-value num-tabular">+{state.trueAffection}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="aff-menu-btn"
          onClick={(e) => {
            e.stopPropagation();
            openModal('menu');
          }}
        >
          {ui.menu}
        </button>
      </div>

      {(state.xuechiCount > 0 || suspicionVisible) && (
        <div className="aff-meta-pill">
          {state.xuechiCount > 0 && (
            <span className="aff-meta-text num-tabular">{ui.vengeance(state.xuechiCount)}</span>
          )}
          {state.xuechiCount > 0 && suspicionVisible && (
            <span className="aff-meta-sep" aria-hidden="true">
              ·
            </span>
          )}
          {suspicionVisible && (
            <span className="aff-meta-text is-suspicion num-tabular">
              {ui.suspicion(state.suspicionLevel)}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
