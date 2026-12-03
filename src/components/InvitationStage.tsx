import React, { useState } from 'react';
import { Check, Download, Eye, EyeOff, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { InvitationConfig, IssuedTicket } from '../types/invitation';
import { exportInvitationImage } from '../utils/exportInvitation';
import { playErrorTone, playUnlockChime } from '../utils/sound';
import { CountingSquaresBoard, CountingSquaresData } from './CountingSquaresBoard';
import { Token1808 } from './Token1808';

interface InvitationStageProps {
  config: InvitationConfig;
  isMuted: boolean;
  isBgmPlaying: boolean;
  onToggleMute: () => void;
}

interface ParsedSimilarityHint {
  word: string;
  similarity: number;
}

function parseSimilarityHints(visual: string): ParsedSimilarityHint[] | null {
  const parts = visual
    .split(/[,\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts.length < 3) return null;

  const parsed: ParsedSimilarityHint[] = [];
  for (const part of parts) {
    const match = part.match(/^(.+?)\s*(?:\((\d{1,3})%\)|(\d{1,3})%)$/);
    if (!match) return null;
    const word = match[1].trim();
    const score = Number(match[2] ?? match[3]);
    if (!word || Number.isNaN(score) || score < 0 || score > 100) return null;
    parsed.push({ word, similarity: score });
  }
  return parsed;
}

function parseCountingSquaresBoard(visual: string): CountingSquaresData | null {
  const lines = visual
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 5) return null;
  const targetMatch = lines[0].match(/^TARGET\s*:\s*(\d+)$/i);
  if (!targetMatch) return null;

  const target = Number(targetMatch[1]);
  const gridLines = lines.slice(1, 5);
  if (gridLines.length !== 4) return null;

  const grid: number[][] = [];
  for (const rowLine of gridLines) {
    const cells = rowLine.split('|').map((c) => c.trim());
    if (cells.length !== 4) return null;
    const rowNums: number[] = [];
    for (const cell of cells) {
      if (cell === '.' || cell === '' || cell === '빈칸') {
        rowNums.push(0);
      } else {
        const n = Number(cell);
        if (Number.isNaN(n)) return null;
        rowNums.push(n);
      }
    }
    grid.push(rowNums);
  }

  return { target, grid };
}

export const InvitationStage: React.FC<InvitationStageProps> = ({
  config,
  isMuted,
  isBgmPlaying,
  onToggleMute,
}) => {
  const [playerName, setPlayerName] = useState('');
  const [answer, setAnswer] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [shake, setShake] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [ticket, setTicket] = useState<IssuedTicket | null>(null);
  const [isSavingImage, setIsSavingImage] = useState(false);
  const [savedImageDone, setSavedImageDone] = useState(false);

  const similarityHints = parseSimilarityHints(config.questionVisual);
  const countingSquaresData = parseCountingSquaresBoard(config.questionVisual);

  const triggerShake = (message: string) => {
    setErrorMsg(message);
    setShake(false);
    requestAnimationFrame(() => {
      setShake(true);
    });
    playErrorTone(isMuted);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = playerName.trim();
    const normalizedAns = answer.trim().toUpperCase();

    if (!trimmedName) {
      triggerShake('참가자 이름을 먼저 입력해 주십시오.');
      return;
    }

    if (!normalizedAns) {
      triggerShake('정답을 입력해 주십시오.');
      return;
    }

    const accepted = config.validAnswers.map((v) => v.trim().toUpperCase());
    if (accepted.includes(normalizedAns)) {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const issuedAt = new Date().toLocaleTimeString('ko-KR', {
        hour: '2-digit',
        minute: '2-digit',
      });
      setErrorMsg('');
      setTicket({
        playerName: trimmedName,
        serialCode: `1808-${randomNum}`,
        issuedAt,
      });
      playUnlockChime(isMuted);
    } else {
      triggerShake('정답이 일치하지 않습니다. 다시 추리해 보십시오.');
    }
  };

  const handleReset = () => {
    setTicket(null);
    setAnswer('');
    setErrorMsg('');
    setShowHint(false);
    setSavedImageDone(false);
  };

  const handleSaveImage = async () => {
    if (!ticket || isSavingImage) return;
    setIsSavingImage(true);
    try {
      await exportInvitationImage(config, ticket);
      setSavedImageDone(true);
      setTimeout(() => setSavedImageDone(false), 2500);
    } finally {
      setIsSavingImage(false);
    }
  };

  const bgmActive = !isMuted;

  return (
    <div className="w-full flex justify-center">
      <div
        className={`relative w-full max-w-[480px] rounded-2xl bg-[#131318] border border-[rgba(212,175,55,0.24)] shadow-[0_24px_60px_rgba(0,0,0,0.8)] overflow-hidden transition-transform ${
          shake ? 'animate-shake' : ''
        }`}
        onAnimationEnd={() => setShake(false)}
      >
        {/* Top metallic hairline accent */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
        />

        {/* Subtle corner utility: BGM & sound toggle */}
        <div className="flex items-center justify-between px-7 pt-6">
          <span className="font-display text-[11px] tracking-[0.28em] text-[#D4AF37]">
            {ticket ? 'ACCESS GRANTED' : config.loungeTitle}
          </span>
          <button
            type="button"
            data-bgm-toggle="true"
            onClick={onToggleMute}
            className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg text-xs font-medium text-[#9C9CA6] hover:text-[#F3E5AB] hover:bg-white/[0.04] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            aria-label={bgmActive && isBgmPlaying ? 'BGM 끄기' : 'BGM 켜기'}
            title={bgmActive && isBgmPlaying ? 'BGM 끄기' : 'BGM 켜기'}
          >
            {bgmActive ? <Volume2 className="w-3.5 h-3.5 text-[#D4AF37]" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{bgmActive ? 'BGM ON' : 'BGM OFF'}</span>
          </button>
        </div>

        {!ticket ? (
          <div className="px-7 pt-3 pb-8">
            <h1 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-center text-[#F3F2EE] mt-2 text-balance">
              {config.invitationTitle}
            </h1>
            <p className="mt-2.5 text-sm text-[#9C9CA6] text-center leading-relaxed whitespace-pre-line break-keep">
              {config.subtitle}
            </p>

            {/* Puzzle Section separated by hairline & surface contrast (no nested rounded card clutter) */}
            <div className="mt-7 pt-6 border-t border-white/[0.08]">
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="font-display text-[11px] tracking-[0.22em] text-[#D4AF37]">
                  {config.quizLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#9C9CA6] hover:text-[#F3E5AB] transition-colors whitespace-nowrap shrink-0 py-1 px-2 rounded focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                >
                  {showHint ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{showHint ? '힌트 숨기기' : '힌트 보기'}</span>
                </button>
              </div>

              <p className="text-[15px] leading-relaxed text-[#E7E6E1] break-keep">
                {config.questionText}
              </p>

              {countingSquaresData ? (
                <CountingSquaresBoard data={countingSquaresData} />
              ) : similarityHints ? (
                <div className="mt-4 p-3 rounded-xl bg-[#0B0B0E] border border-[rgba(212,175,55,0.22)] grid grid-cols-2 gap-x-4 gap-y-2">
                  {similarityHints.map((item) => (
                    <div key={item.word} className="py-1 border-b border-white/[0.05] last:border-b-0">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-[#F3F2EE] truncate">{item.word}</span>
                        <span
                          className={`font-mono-tabular font-semibold shrink-0 ${
                            item.similarity > 95
                              ? 'text-[#ff6961]'
                              : item.similarity >= 75
                              ? 'text-[#F3E5AB]'
                              : 'text-[#9C9CA6]'
                          }`}
                        >
                          {item.similarity}%
                        </span>
                      </div>
                      <div className="mt-1 w-full h-1 rounded-full bg-white/[0.06] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            item.similarity > 95
                              ? 'bg-[#ff453a]'
                              : item.similarity >= 75
                              ? 'bg-[#D4AF37]'
                              : 'bg-[#64748b]'
                          }`}
                          style={{ width: `${item.similarity}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-4 py-4 px-4 rounded-xl bg-[#0B0B0E] border border-[rgba(212,175,55,0.22)] text-center">
                  <p className="font-display text-base sm:text-lg tracking-[0.12em] leading-relaxed text-[#F3E5AB] whitespace-pre-line break-words">
                    {config.questionVisual}
                  </p>
                </div>
              )}

              {showHint && (
                <p className="mt-3 text-xs text-[#D4AF37]/90 leading-relaxed break-keep">
                  힌트: {config.hintText}
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-3">
              <div>
                <label htmlFor="player-name-input" className="sr-only">
                  참가자 이름
                </label>
                <input
                  id="player-name-input"
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="참가자 이름 (닉네임)"
                  autoComplete="off"
                  className="w-full h-12 px-4 rounded-xl bg-[#0B0B0E] border border-white/[0.12] text-[15px] text-[#F3F2EE] placeholder:text-[#666672] focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="quiz-answer-input" className="sr-only">
                  정답 입력
                </label>
                <input
                  id="quiz-answer-input"
                  type="text"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="정답을 입력하세요"
                  autoComplete="off"
                  className="w-full h-12 px-4 rounded-xl bg-[#0B0B0E] border border-white/[0.12] text-[15px] text-[#F3F2EE] placeholder:text-[#666672] focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 mt-1 rounded-xl bg-gradient-to-br from-[#E2BF4E] to-[#A97E18] text-[#0A0A0C] font-bold text-[15px] tracking-wide hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
              >
                정답 검증 및 1808 토큰 발급
              </button>

              {errorMsg && (
                <p role="alert" className="pt-1 text-center text-[13px] text-[#FF6961] font-medium">
                  {errorMsg}
                </p>
              )}
            </form>
          </div>
        ) : (
          <div className="px-7 pt-3 pb-8 text-center">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F3F2EE] mt-1">
              입장 자격 증명 완료
            </h2>

            {/* Required celebratory invitation message */}
            <div className="mt-3 px-3 py-3 border-y border-[rgba(212,175,55,0.22)]">
              <p className="text-[15px] sm:text-base font-semibold text-[#F3E5AB] leading-relaxed break-keep">
                {config.revealMessage}
              </p>
            </div>

            {/* 1808 Shaped Interactive Metallic Token */}
            <div className="mt-5 mb-4">
              <Token1808 serialCode={ticket.serialCode} playerName={ticket.playerName} />
            </div>

            {/* Clean metadata rows with hairline dividers */}
            <dl className="mt-5 border-t border-white/[0.08] text-left text-sm">
              <div className="flex items-center justify-between gap-4 py-3 border-b border-white/[0.06]">
                <dt className="text-[#9C9CA6] shrink-0">PLAYER</dt>
                <dd className="font-semibold text-[#F3F2EE] truncate">{ticket.playerName}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3 border-b border-white/[0.06]">
                <dt className="text-[#9C9CA6] shrink-0">SERIAL NO.</dt>
                <dd className="font-mono-tabular font-semibold text-[#F3E5AB]">{ticket.serialCode}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3 border-b border-white/[0.06]">
                <dt className="text-[#9C9CA6] shrink-0">DATE</dt>
                <dd className="font-medium text-[#F3F2EE] text-right">{config.eventDate}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[#9C9CA6] shrink-0">LOCATION</dt>
                <dd className="font-medium text-[#F3F2EE] text-right break-keep">{config.eventLocation}</dd>
              </div>
            </dl>

            <p className="mt-4 text-xs text-[#9C9CA6] leading-relaxed break-keep">
              {config.hostNote}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/[0.12] text-xs font-medium text-[#9C9CA6] hover:text-[#F3F2EE] hover:border-[#D4AF37]/50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>처음으로 돌아가기</span>
              </button>

              <button
                type="button"
                onClick={handleSaveImage}
                disabled={isSavingImage}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-br from-[#E2BF4E] to-[#A97E18] text-[#0A0A0C] text-xs font-bold hover:brightness-110 active:scale-[0.99] disabled:opacity-60 transition-all cursor-pointer whitespace-nowrap"
              >
                {savedImageDone ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>이미지 저장 완료</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>{isSavingImage ? '이미지 생성 중...' : '초대장 이미지 저장'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
