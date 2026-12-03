import React, { useState } from 'react';
import { Eye, EyeOff, Lock, RotateCcw, ShieldCheck } from 'lucide-react';
import { DEFAULT_CONFIG, QUIZ_PRESETS } from '../data/presets';
import { InvitationConfig } from '../types/invitation';
import { playErrorTone, playUnlockChime } from '../utils/sound';
import { InvitationStage } from './InvitationStage';

const ADMIN_CODE = '16ZD95U-DX5BK';

interface HostStudioProps {
  config: InvitationConfig;
  isMuted: boolean;
  isBgmPlaying: boolean;
  isUnlocked: boolean;
  onUnlock: () => void;
  onLock: () => void;
  onToggleMute: () => void;
  onChangeConfig: (next: InvitationConfig) => void;
}

export const HostStudio: React.FC<HostStudioProps> = ({
  config,
  isMuted,
  isBgmPlaying,
  isUnlocked,
  onUnlock,
  onLock,
  onToggleMute,
  onChangeConfig,
}) => {
  const [codeInput, setCodeInput] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [authError, setAuthError] = useState('');
  const [shakeAuth, setShakeAuth] = useState(false);
  const [answersDraft, setAnswersDraft] = useState(config.validAnswers.join(', '));

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = codeInput.trim();

    if (!trimmed) {
      setAuthError('관리자 코드를 입력해 주십시오.');
      setShakeAuth(false);
      requestAnimationFrame(() => setShakeAuth(true));
      playErrorTone(isMuted);
      return;
    }

    if (trimmed === ADMIN_CODE) {
      setAuthError('');
      setCodeInput('');
      playUnlockChime(isMuted);
      onUnlock();
    } else {
      setAuthError('관리자 코드가 일치하지 않습니다. 대문자 정확히 입력해 주십시오.');
      setShakeAuth(false);
      requestAnimationFrame(() => setShakeAuth(true));
      playErrorTone(isMuted);
    }
  };

  const handleSelectPreset = (preset: InvitationConfig) => {
    onChangeConfig({ ...preset });
    setAnswersDraft(preset.validAnswers.join(', '));
  };

  const handleResetDefault = () => {
    onChangeConfig({ ...DEFAULT_CONFIG });
    setAnswersDraft(DEFAULT_CONFIG.validAnswers.join(', '));
  };

  const handleAnswersChange = (raw: string) => {
    setAnswersDraft(raw);
    const parsed = raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    onChangeConfig({
      ...config,
      validAnswers: parsed.length > 0 ? parsed : ['1808'],
    });
  };

  if (!isUnlocked) {
    return (
      <div className="w-full flex justify-center py-6">
        <div
          className={`w-full max-w-[440px] rounded-2xl bg-[#131318] border border-[rgba(212,175,55,0.24)] shadow-[0_24px_60px_rgba(0,0,0,0.8)] overflow-hidden ${
            shakeAuth ? 'animate-shake' : ''
          }`}
          onAnimationEnd={() => setShakeAuth(false)}
        >
          <div
            aria-hidden="true"
            className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
          />
          <div className="p-7 sm:p-8">
            <div className="flex items-center justify-center w-11 h-11 mx-auto rounded-xl bg-[#0B0B0E] border border-[rgba(212,175,55,0.28)] text-[#D4AF37]">
              <Lock className="w-5 h-5" />
            </div>

            <p className="mt-4 text-center font-display text-[11px] tracking-[0.26em] text-[#D4AF37]">
              ADMIN ACCESS ONLY
            </p>
            <h2 className="mt-1.5 text-center text-xl font-bold text-[#F3F2EE]">
              문제 설정 관리자 인증
            </h2>
            <p className="mt-2 text-center text-xs text-[#9C9CA6] leading-relaxed break-keep">
              문제 및 초대장 정보는 관리자만 열람·수정할 수 있습니다. 대문자 관리자 코드를 입력해 주십시오.
            </p>

            <form onSubmit={handleAuthSubmit} className="mt-6 space-y-3">
              <div className="relative">
                <label htmlFor="admin-code-input" className="sr-only">
                  관리자 코드
                </label>
                <input
                  id="admin-code-input"
                  type={showCode ? 'text' : 'password'}
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="관리자 코드 입력 (대문자)"
                  autoComplete="off"
                  className="w-full h-12 pl-4 pr-11 rounded-xl bg-[#0B0B0E] border border-white/[0.12] font-mono-tabular text-sm text-[#F3F2EE] placeholder:text-[#666672] focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowCode((prev) => !prev)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#9C9CA6] hover:text-[#F3E5AB] transition-colors cursor-pointer"
                  aria-label={showCode ? '코드 숨기기' : '코드 보기'}
                >
                  {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-gradient-to-br from-[#E2BF4E] to-[#A97E18] text-[#0A0A0C] font-bold text-sm tracking-wide hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
              >
                관리자 인증 확인
              </button>

              {authError && (
                <p role="alert" className="pt-1 text-center text-xs text-[#FF6961] font-medium">
                  {authError}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left column: Quiz & Invitation Editor */}
      <section className="lg:col-span-6 rounded-2xl bg-[#131318] border border-white/[0.08] p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-white/[0.08]">
          <div>
            <p className="inline-flex items-center gap-1.5 font-display text-[11px] tracking-[0.22em] text-[#D4AF37]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>QUIZ &amp; INVITATION EDITOR</span>
            </p>
            <h2 className="mt-1.5 text-lg font-bold text-[#F3F2EE]">
              문제 및 초대장 정보 설정
            </h2>
            <p className="mt-1 text-xs text-[#9C9CA6] leading-relaxed">
              변경한 내용은 우측 미리보기 및 초대장 화면에 즉시 적용됩니다.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleResetDefault}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/[0.12] text-xs font-medium text-[#9C9CA6] hover:text-[#F3F2EE] hover:border-white/25 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>기본값 복원</span>
            </button>
            <button
              type="button"
              onClick={onLock}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(212,175,55,0.3)] text-xs font-medium text-[#F3E5AB] hover:bg-[#D4AF37]/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>설정 잠금</span>
            </button>
          </div>
        </div>

        {/* Preset selector buttons */}
        <div className="mt-5">
          <span className="block text-xs font-medium text-[#9C9CA6] mb-2.5">
            더 지니어스 · 데블스 플랜 추천 문제 프리셋
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {QUIZ_PRESETS.map((preset) => {
              const selected = preset.id === config.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  className={`text-left px-3 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer truncate ${
                    selected
                      ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#F3E5AB]'
                      : 'bg-[#0B0B0E] border-white/[0.08] text-[#9C9CA6] hover:text-[#F3F2EE] hover:border-white/20'
                  }`}
                >
                  {preset.presetLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editable fields */}
        <div className="mt-6 space-y-4">
          <div>
            <label htmlFor="cfg-question" className="block text-xs font-medium text-[#9C9CA6] mb-1.5">
              문제 질문
            </label>
            <textarea
              id="cfg-question"
              rows={2}
              value={config.questionText}
              onChange={(e) => onChangeConfig({ ...config, questionText: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0B0E] border border-white/[0.1] text-sm text-[#F3F2EE] focus:outline-none focus:border-[#D4AF37] resize-none"
            />
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="cfg-visual" className="block text-xs font-medium text-[#9C9CA6] mb-1.5">
                시각 단서 (영문/기호 또는 쉼표 구분 유사도 힌트)
              </label>
              <textarea
                id="cfg-visual"
                rows={3}
                value={config.questionVisual}
                onChange={(e) => onChangeConfig({ ...config, questionVisual: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0B0E] border border-white/[0.1] text-sm text-[#F3E5AB] focus:outline-none focus:border-[#D4AF37] resize-none"
              />
            </div>

            <div>
              <label htmlFor="cfg-answers" className="block text-xs font-medium text-[#9C9CA6] mb-1.5">
                허용 정답 (쉼표 구분)
              </label>
              <input
                id="cfg-answers"
                type="text"
                value={answersDraft}
                onChange={(e) => handleAnswersChange(e.target.value)}
                placeholder="예: E, EIGHT, 8"
                className="w-full h-10 px-3.5 rounded-xl bg-[#0B0B0E] border border-white/[0.1] text-sm text-[#F3F2EE] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cfg-hint" className="block text-xs font-medium text-[#9C9CA6] mb-1.5">
              힌트 문구
            </label>
            <input
              id="cfg-hint"
              type="text"
              value={config.hintText}
              onChange={(e) => onChangeConfig({ ...config, hintText: e.target.value })}
              className="w-full h-10 px-3.5 rounded-xl bg-[#0B0B0E] border border-white/[0.1] text-sm text-[#F3F2EE] focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label htmlFor="cfg-reveal" className="block text-xs font-medium text-[#9C9CA6] mb-1.5">
              정답 통과 시 초대 문구
            </label>
            <input
              id="cfg-reveal"
              type="text"
              value={config.revealMessage}
              onChange={(e) => onChangeConfig({ ...config, revealMessage: e.target.value })}
              className="w-full h-10 px-3.5 rounded-xl bg-[#0B0B0E] border border-white/[0.1] text-sm text-[#F3E5AB] focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="cfg-date" className="block text-xs font-medium text-[#9C9CA6] mb-1.5">
                모임 일시
              </label>
              <input
                id="cfg-date"
                type="text"
                value={config.eventDate}
                onChange={(e) => onChangeConfig({ ...config, eventDate: e.target.value })}
                className="w-full h-10 px-3.5 rounded-xl bg-[#0B0B0E] border border-white/[0.1] text-sm text-[#F3F2EE] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label htmlFor="cfg-loc" className="block text-xs font-medium text-[#9C9CA6] mb-1.5">
                장소 안내
              </label>
              <input
                id="cfg-loc"
                type="text"
                value={config.eventLocation}
                onChange={(e) => onChangeConfig({ ...config, eventLocation: e.target.value })}
                className="w-full h-10 px-3.5 rounded-xl bg-[#0B0B0E] border border-white/[0.1] text-sm text-[#F3F2EE] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Right column: Live interactive preview */}
      <section className="lg:col-span-6 flex flex-col items-center">
        <p className="mb-3 font-display text-[11px] tracking-[0.22em] text-[#9C9CA6]">
          LIVE PREVIEW
        </p>
        <InvitationStage
          key={`${config.id}-${config.questionVisual}`}
          config={config}
          isMuted={isMuted}
          isBgmPlaying={isBgmPlaying}
          onToggleMute={onToggleMute}
        />
      </section>
    </div>
  );
};
