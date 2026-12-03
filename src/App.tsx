import { useCallback, useEffect, useRef, useState } from 'react';
import { Lock, Unlock, Volume2, VolumeX } from 'lucide-react';
import { HostStudio } from './components/HostStudio';
import { InvitationStage } from './components/InvitationStage';
import { StrategicBackdrop } from './components/StrategicBackdrop';
import { DEFAULT_CONFIG, QUIZ_PRESETS } from './data/presets';
import { InvitationConfig } from './types/invitation';

type WorkspaceMode = 'preview' | 'studio';

const EVENT_META_KEY = 'gameroom_1808_event_meta_v1';
const LAST_PRESET_KEY = 'gameroom_1808_last_preset_v1';
const BGM_SRC = `${import.meta.env.BASE_URL}assets/aistudio/Neon_Tension_cdaea169.mp3`;

function pickRandomInitialConfig(): InvitationConfig {
  let lastId: string | null = null;
  let savedMeta: Partial<Pick<InvitationConfig, 'revealMessage' | 'eventDate' | 'eventLocation' | 'hostNote'>> = {};

  try {
    lastId = localStorage.getItem(LAST_PRESET_KEY);
    const rawMeta = localStorage.getItem(EVENT_META_KEY);
    if (rawMeta) {
      savedMeta = JSON.parse(rawMeta);
    }
  } catch {
    // Storage unavailable
  }

  const candidates = QUIZ_PRESETS.filter((p) => p.id !== lastId);
  const pool = candidates.length > 0 ? candidates : QUIZ_PRESETS;
  const chosen = pool[Math.floor(Math.random() * pool.length)] ?? DEFAULT_CONFIG;

  try {
    localStorage.setItem(LAST_PRESET_KEY, chosen.id);
  } catch {
    // Storage unavailable
  }

  return {
    ...chosen,
    revealMessage:
      typeof savedMeta.revealMessage === 'string' && savedMeta.revealMessage.trim()
        ? savedMeta.revealMessage
        : chosen.revealMessage,
    eventDate:
      typeof savedMeta.eventDate === 'string' && savedMeta.eventDate.trim()
        ? savedMeta.eventDate
        : chosen.eventDate,
    eventLocation:
      typeof savedMeta.eventLocation === 'string' && savedMeta.eventLocation.trim()
        ? savedMeta.eventLocation
        : chosen.eventLocation,
    hostNote:
      typeof savedMeta.hostNote === 'string' && savedMeta.hostNote.trim()
        ? savedMeta.hostNote
        : chosen.hostNote,
  };
}

export default function App() {
  const [config, setConfig] = useState<InvitationConfig>(pickRandomInitialConfig);
  const [mode, setMode] = useState<WorkspaceMode>('preview');
  const [isMuted, setIsMuted] = useState(false);
  const [isBgmPlaying, setIsBgmPlaying] = useState(false);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const bgmRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);

  useEffect(() => {
    try {
      localStorage.setItem(
        EVENT_META_KEY,
        JSON.stringify({
          revealMessage: config.revealMessage,
          eventDate: config.eventDate,
          eventLocation: config.eventLocation,
          hostNote: config.hostNote,
        })
      );
    } catch {
      // Storage unavailable
    }
  }, [config.revealMessage, config.eventDate, config.eventLocation, config.hostNote]);

  const tryStartBgm = useCallback(() => {
    const audio = bgmRef.current;
    if (!audio || userPausedRef.current) return;
    audio.volume = 0.4;
    audio.muted = false;
    if (audio.paused) {
      audio.play().catch(() => {
        // Browser autoplay blocked until user gesture
      });
    }
  }, []);

  useEffect(() => {
    tryStartBgm();

    const handleFirstGesture = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-bgm-toggle]')) return;
      tryStartBgm();
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true, capture: true });
    window.addEventListener('touchstart', handleFirstGesture, { passive: true, capture: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true, capture: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture, { capture: true });
      window.removeEventListener('touchstart', handleFirstGesture, { capture: true });
      window.removeEventListener('keydown', handleFirstGesture, { capture: true });
    };
  }, [tryStartBgm]);

  const handleToggleSound = () => {
    const audio = bgmRef.current;
    if (!audio) {
      setIsMuted((prev) => !prev);
      return;
    }

    if (isMuted || audio.paused) {
      userPausedRef.current = false;
      setIsMuted(false);
      audio.volume = 0.4;
      audio.muted = false;
      audio.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      setIsMuted(true);
      audio.pause();
    }
  };

  const handleLockAdmin = () => {
    setIsAdminUnlocked(false);
    setMode('preview');
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <StrategicBackdrop />
      <audio
        ref={bgmRef}
        src={BGM_SRC}
        autoPlay
        loop
        preload="auto"
        onCanPlay={tryStartBgm}
        onPlay={() => setIsBgmPlaying(true)}
        onPause={() => setIsBgmPlaying(false)}
      />

      {/* 3-Zone Top Bar Contract */}
      <header className="w-full border-b border-white/[0.08] bg-[#09090C]/75 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMode('preview');
            }}
            className="font-display text-base sm:text-lg font-bold tracking-[0.14em] text-[#F3E5AB] whitespace-nowrap shrink-0"
          >
            GAME ROOM 1808
          </a>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9C9CA6]">
            <button
              type="button"
              onClick={() => setMode('preview')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#F3F2EE] ${
                mode === 'preview' ? 'text-[#F3E5AB] underline underline-offset-8 decoration-[#D4AF37]' : ''
              }`}
            >
              초대장 체험
            </button>
            <button
              type="button"
              onClick={() => setMode('studio')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#F3F2EE] ${
                mode === 'studio' ? 'text-[#F3E5AB] underline underline-offset-8 decoration-[#D4AF37]' : ''
              }`}
            >
              문제 설정
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            {mode === 'preview' ? (
              <button
                type="button"
                onClick={() => setMode('studio')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4AF37] text-[#0A0A0C] text-xs font-bold hover:brightness-110 transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                {isAdminUnlocked ? (
                  <Unlock className="w-3.5 h-3.5" />
                ) : (
                  <Lock className="w-3.5 h-3.5" />
                )}
                <span>문제 설정</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMode('preview')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4AF37] text-[#0A0A0C] text-xs font-bold hover:brightness-110 transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>초대장으로 돌아가기</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        id="top"
        className="flex-1 w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-8 sm:py-12 flex flex-col items-center"
      >
        {/* Workspace Segmented Control */}
        <div className="mb-8 inline-flex flex-wrap justify-center items-center gap-1 p-1 rounded-xl bg-[#131318] border border-white/[0.08]">
          <button
            type="button"
            onClick={() => setMode('preview')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'preview'
                ? 'bg-[#D4AF37] text-[#0A0A0C] font-bold'
                : 'text-[#9C9CA6] hover:text-[#F3F2EE]'
            }`}
          >
            초대장 체험
          </button>
          <button
            type="button"
            onClick={() => setMode('studio')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'studio'
                ? 'bg-[#D4AF37] text-[#0A0A0C] font-bold'
                : 'text-[#9C9CA6] hover:text-[#F3F2EE]'
            }`}
          >
            {!isAdminUnlocked && <Lock className="w-3.5 h-3.5" />}
            <span>문제 설정 (관리자)</span>
          </button>
        </div>

        {mode === 'preview' ? (
          <div className="w-full flex flex-col items-center">
            <InvitationStage
              key={config.id}
              config={config}
              isMuted={isMuted}
              isBgmPlaying={isBgmPlaying}
              onToggleMute={handleToggleSound}
            />

            {/* Unboxed metadata & BGM control strip below invitation */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-xs text-[#9C9CA6]">
              <span>2027년 1월 1일</span>
              <span aria-hidden="true">·</span>
              <span>Game Room 1808</span>
              <span aria-hidden="true">·</span>
              <span>New Start</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                data-bgm-toggle="true"
                onClick={handleToggleSound}
                className="inline-flex items-center gap-1 text-[#D4AF37] hover:text-[#F3E5AB] transition-colors cursor-pointer"
              >
                {!isMuted ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{isBgmPlaying ? 'BGM ON · 재생 중 (끄기)' : 'BGM ON · 화면 터치 시 재생'}</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>BGM OFF (켜기)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <HostStudio
            config={config}
            isMuted={isMuted}
            isBgmPlaying={isBgmPlaying}
            isUnlocked={isAdminUnlocked}
            onUnlock={() => setIsAdminUnlocked(true)}
            onLock={handleLockAdmin}
            onToggleMute={handleToggleSound}
            onChangeConfig={setConfig}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="w-full border-t border-white/[0.06] py-5 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9C9CA6]">
          <span className="font-display tracking-[0.16em] text-[#D4AF37]/80">
            GAME ROOM 1808
          </span>
          <span>2027년 1월 1일 · Game Room 1808 · New Start</span>
        </div>
      </footer>
    </div>
  );
}
