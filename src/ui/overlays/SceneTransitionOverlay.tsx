import { getUi } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';

export function SceneTransitionOverlay() {
  const sceneTransition = useGameStore((s) => s.sceneTransition);
  const skipSceneTransition = useGameStore((s) => s.skipSceneTransition);
  const locale = useGameStore((s) => s.locale);

  if (!sceneTransition) return null;
  const { phase, meta } = sceneTransition;

  return (
    <div
      className={`scene-transition-overlay is-${phase}`}
      role="status"
      aria-live="polite"
      onClick={(e) => {
        e.stopPropagation();
        skipSceneTransition();
      }}
    >
      <div className="scene-transition-content">
        <div className="scene-transition-eyebrow">{meta.eyebrow}</div>
        <h2 className="scene-transition-title">{meta.title}</h2>
        <div className="scene-transition-rule" aria-hidden="true" />
        <p className="scene-transition-subtitle">{meta.subtitle}</p>
        <div className="scene-transition-prompt" aria-hidden="true">
          {getUi(locale).transition.clickToContinue}
        </div>
      </div>
    </div>
  );
}
