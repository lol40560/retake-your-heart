import { useEffect, useState, type CSSProperties } from 'react';
import { BACKGROUND_ASSETS, PROP_ASSETS } from '../../data/assets';
import { STORY_NODE_MAP } from '../../data/script';
import { getUi } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';

const TOTAL_SECONDS = 30;

// Strictly bounded inside the creek water surface (right/bottom of the rocks and bridge)
const FISH_SWARM = [
  { top: '67%', startX: '92%', travelX: '-44cqw', scale: 0.72, duration: '11.5s', delay: '-1s', bob: '0.8s' },
  { top: '74%', startX: '88%', travelX: '-40cqw', scale: 0.88, duration: '13.2s', delay: '-5s', bob: '0.72s' },
  { top: '81%', startX: '94%', travelX: '-48cqw', scale: 0.78, duration: '10.4s', delay: '-3s', bob: '0.64s' },
  { top: '87%', startX: '90%', travelX: '-42cqw', scale: 0.96, duration: '12.4s', delay: '-7.5s', bob: '0.76s' },
];

export function UpstreamFishMiniGame() {
  const currentNodeId = useGameStore((s) => s.currentNodeId);
  const completeUpstreamFish = useGameStore((s) => s.completeUpstreamFish);
  const locale = useGameStore((s) => s.locale);
  const ui = getUi(locale).fish;
  const node = STORY_NODE_MAP[currentNodeId];
  const isActive = node?.overlay === 'upstream_fish';

  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);

  useEffect(() => {
    if (!isActive) return;
    setSecondsLeft(TOTAL_SECONDS);
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          completeUpstreamFish(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isActive, completeUpstreamFish]);

  if (!isActive) return null;

  const elapsed = TOTAL_SECONDS - secondsLeft;
  const thoughtText = elapsed < 10 ? ui.thought1 : elapsed < 20 ? ui.thought2 : ui.thought3;

  return (
    <div
      className="fish-fullscreen"
      role="dialog"
      aria-modal="true"
      aria-label="看小魚逆流而上"
      style={{ backgroundImage: `url('${BACKGROUND_ASSETS.bg_mountain_stream.path}')` }}
    >
      {/* Subtle scene vignette */}
      <div className="fish-vignette" aria-hidden="true" />

      {/* Top-left subtle scene label */}
      <div className="fish-scene-tag">{ui.sceneTag}</div>

      {/* Top-right restrained countdown */}
      <div className="fish-timer-pill num-tabular">{ui.timerLabel(secondsLeft)}</div>

      {/* Fish strictly swimming inside the creek water surface */}
      <div className="fish-water-bounds" aria-hidden="true">
        {FISH_SWARM.map((f, idx) => (
          <div
            key={idx}
            className="fish-prop-lane"
            style={
              {
                top: f.top,
                left: f.startX,
                '--travel-x': f.travelX,
                '--swim-dur': f.duration,
                '--swim-delay': f.delay,
              } as CSSProperties
            }
          >
            <img
              src={PROP_ASSETS.prop_upstream_fish}
              alt=""
              className="fish-prop-img"
              style={
                {
                  '--fish-scale': String(f.scale),
                  '--bob-dur': f.bob,
                } as CSSProperties
              }
            />
          </div>
        ))}
      </div>

      {/* Traditional bottom dialogue box carrying narration + restrained skip button */}
      <div className="fish-dialogue-wrap">
        <div className="fish-dialogue-box">
          <div className="fish-thought-text">{thoughtText}</div>
          <div className="fish-bottom-row">
            <div className="fish-progress-bar">
              <div
                className="fish-progress-fill"
                style={{ width: `${Math.round((elapsed / TOTAL_SECONDS) * 100)}%` }}
              />
            </div>
            <button
              type="button"
              className="fish-skip-btn"
              onClick={() => completeUpstreamFish(false)}
            >
              {ui.skipBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
