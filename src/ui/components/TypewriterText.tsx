import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState, type ReactNode } from 'react';
import { audioManager } from '../../audio/AudioManager';
import { findLocalizedTipMatches, type Locale } from '../../i18n';

export interface TypewriterHandle {
  finishNow: () => boolean;
}

interface TypewriterTextProps {
  nodeId: string;
  text: string;
  speedMs: number;
  instant: boolean;
  blocked: boolean;
  canShowCaret: boolean;
  className: string;
  tipsEnabled?: boolean;
  locale?: Locale;
  onTipClick?: (tipId: string) => void;
  onTypingChange: (isTyping: boolean) => void;
}

export const TypewriterText = forwardRef<TypewriterHandle, TypewriterTextProps>(
  function TypewriterText(
    {
      nodeId,
      text,
      speedMs,
      instant,
      blocked,
      canShowCaret,
      className,
      tipsEnabled = false,
      locale = 'zh-TW',
      onTipClick,
      onTypingChange,
    },
    ref
  ) {
    const renderKey = `${nodeId}\0${text}`;
    const [typedState, setTypedState] = useState<{ key: string; count: number }>(() => ({
      key: renderKey,
      count: instant || speedMs <= 0 ? text.length : 0,
    }));

    const effectiveChars =
      typedState.key === renderKey
        ? typedState.count
        : instant || speedMs <= 0
          ? text.length
          : 0;

    const renderKeyRef = useRef(renderKey);
    const shownRef = useRef(effectiveChars);
    const elapsedRef = useRef(0);
    const lastTimeRef = useRef<number | null>(null);
    const rafRef = useRef<number | null>(null);
    const blockedRef = useRef(blocked);
    const textRef = useRef(text);
    const onTypingChangeRef = useRef(onTypingChange);

    renderKeyRef.current = renderKey;
    blockedRef.current = blocked;
    textRef.current = text;
    onTypingChangeRef.current = onTypingChange;

    const matches = useMemo(
      () => (tipsEnabled ? findLocalizedTipMatches(text, locale) : []),
      [tipsEnabled, text, locale]
    );

    const cancelRaf = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimeRef.current = null;
    };

    useImperativeHandle(
      ref,
      () => ({
        finishNow: () => {
          const fullLen = textRef.current.length;
          if (shownRef.current < fullLen) {
            cancelRaf();
            shownRef.current = fullLen;
            elapsedRef.current = fullLen * Math.max(1, speedMs);
            setTypedState({ key: renderKeyRef.current, count: fullLen });
            onTypingChangeRef.current(false);
            return true;
          }
          return false;
        },
      }),
      [speedMs]
    );

    useEffect(() => {
      cancelRaf();
      const fullLen = text.length;

      if (instant || speedMs <= 0 || fullLen === 0) {
        shownRef.current = fullLen;
        elapsedRef.current = 0;
        setTypedState({ key: renderKey, count: fullLen });
        onTypingChangeRef.current(false);
        return;
      }

      shownRef.current = 0;
      elapsedRef.current = 0;
      lastTimeRef.current = null;
      setTypedState({ key: renderKey, count: 0 });
      onTypingChangeRef.current(true);

      const tick = (now: number) => {
        if (lastTimeRef.current === null) {
          lastTimeRef.current = now;
        }
        const rawDt = now - lastTimeRef.current;
        lastTimeRef.current = now;

        if (!blockedRef.current) {
          const dt = Math.max(0, Math.min(rawDt, 250));
          elapsedRef.current += dt;
          const target = Math.min(fullLen, Math.floor(elapsedRef.current / speedMs));

          if (target > shownRef.current) {
            shownRef.current = target;
            setTypedState({ key: renderKey, count: target });
            const ch = text[target - 1];
            if (ch) {
              audioManager.playTextBlip(ch);
            }
          }

          if (shownRef.current >= fullLen) {
            rafRef.current = null;
            onTypingChangeRef.current(false);
            return;
          }
        }

        rafRef.current = window.requestAnimationFrame(tick);
      };

      rafRef.current = window.requestAnimationFrame(tick);

      return () => {
        cancelRaf();
      };
    }, [renderKey, nodeId, text, speedMs, instant]);

    const isTyping = effectiveChars < text.length;

    let content: ReactNode;
    if (!tipsEnabled || matches.length === 0) {
      content = text.slice(0, effectiveChars);
    } else {
      const parts: ReactNode[] = [];
      let cursor = 0;
      for (const m of matches) {
        if (m.start >= effectiveChars) break;
        if (m.start > cursor) {
          parts.push(text.slice(cursor, m.start));
        }
        const visibleEnd = Math.min(m.end, effectiveChars);
        parts.push(
          <button
            key={`${m.tipId}-${m.start}`}
            type="button"
            className="vn-tip-term"
            onClick={(e) => {
              e.stopPropagation();
              onTipClick?.(m.tipId);
            }}
          >
            {text.slice(m.start, visibleEnd)}
          </button>
        );
        cursor = visibleEnd;
      }
      if (cursor < effectiveChars) {
        parts.push(text.slice(cursor, effectiveChars));
      }
      content = parts;
    }

    return (
      <p className={className}>
        {content}
        {!isTyping && canShowCaret && (
          <span className="vn-advance-caret" aria-hidden="true">
            ◆
          </span>
        )}
      </p>
    );
  }
);
