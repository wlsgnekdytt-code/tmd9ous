import React, { useState, useRef, useEffect } from 'react';
import { Player } from '../types';
import { initialPlayers } from '../data';
import { Lightbulb, CheckCircle2, AlertCircle, RefreshCw, Trophy, Keyboard, Sparkles, Send } from 'lucide-react';

interface PlayTabProps {
  score: number;
  setScore: (score: number) => void;
  earnedPoints: number;
  setEarnedPoints: (pts: number | ((prev: number) => number)) => void;
  onQuizComplete: (finalScore: number, playerName: string) => void;
}

export default function PlayTab({
  score,
  setScore,
  earnedPoints,
  setEarnedPoints,
  onQuizComplete
}: PlayTabProps) {
  // Game states
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [userInput, setUserInput] = useState<string>('');
  const [hintUsed, setHintUsed] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  
  // Feedback Animations
  const [shakeCard, setShakeCard] = useState<boolean>(false);
  const [popups, setPopups] = useState<{ id: number; text: string; success: boolean }[]>([]);
  const [isCorrectState, setIsCorrectState] = useState<boolean | null>(null); // null, true, false
  const [saveName, setSaveName] = useState<string>('');
  const [isSaved, setIsSaved] = useState<boolean>(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const popupIdCounter = useRef<number>(0);

  // Load questions
  const currentData: Player = initialPlayers[currentQIndex] || initialPlayers[0];

  useEffect(() => {
    if (isPlaying && !quizFinished && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isPlaying, currentQIndex, quizFinished]);

  const handleStart = () => {
    setScore(0);
    setCurrentQIndex(0);
    setUserInput('');
    setHintUsed(false);
    setShowHint(false);
    setQuizFinished(false);
    setIsSaved(false);
    setSaveName('');
    setIsPlaying(true);
  };

  const triggerPopup = (text: string, success: boolean) => {
    const id = popupIdCounter.current++;
    setPopups((prev) => [...prev, { id, text, success }]);
    setTimeout(() => {
      setPopups((prev) => prev.filter((p) => p.id !== id));
    }, 1000);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanInput = userInput.trim();
    if (!cleanInput) return;

    if (cleanInput === currentData.name) {
      // Correct!
      const points = hintUsed ? 5 : 10;
      setScore(score + points);
      setEarnedPoints((prev) => prev + points);
      setIsCorrectState(true);
      triggerPopup(`+${points} PTS!`, true);

      // Timeout for next question
      setTimeout(() => {
        setIsCorrectState(null);
        if (currentQIndex + 1 < initialPlayers.length) {
          setCurrentQIndex((prev) => prev + 1);
          setUserInput('');
          setHintUsed(false);
          setShowHint(false);
        } else {
          setQuizFinished(true);
        }
      }, 1000);
    } else {
      // Incorrect
      setShakeCard(true);
      setIsCorrectState(false);
      triggerPopup('오답입니다!', false);
      setTimeout(() => {
        setShakeCard(false);
        setIsCorrectState(null);
      }, 600);
    }
  };

  const handleRevealHint = () => {
    if (hintUsed && showHint) return;
    setShowHint(true);
    setHintUsed(true);
  };

  const handleRegisterScore = (e: React.FormEvent) => {
    e.preventDefault();
    const nickname = saveName.trim() || '무명호랑이';
    onQuizComplete(score, nickname);
    setIsSaved(true);
  };

  const handleSkipQuestion = () => {
    triggerPopup('패스!', false);
    setTimeout(() => {
      if (currentQIndex + 1 < initialPlayers.length) {
        setCurrentQIndex((prev) => prev + 1);
        setUserInput('');
        setHintUsed(false);
        setShowHint(false);
      } else {
        setQuizFinished(true);
      }
    }, 500);
  };

  // Get dynamic certified badge and fan level descriptions
  const getFanReport = (finalScore: number) => {
    if (finalScore >= 90) {
      return {
        badge: '처용 전설',
        desc: '당신은 진정한 처용전사입니다! 울산 HD FC의 뼛속까지 푸른 피가 흐르고 있군요. 모든 선수의 배번과 신상을 완벽하게 꿰뚫고 있는 절대적인 서포터즈 명예의 전당 등극 완료!',
        color: 'text-secondary border-secondary bg-secondary/10',
        badgeColor: 'bg-secondary text-background'
      };
    } else if (finalScore >= 60) {
      return {
        badge: '명예 호랑이',
        desc: '훌륭합니다! 울산 HD FC를 매우 자랑스럽게 응원하는 주전 서포터입니다. 조현우의 미친 선방처럼 탄탄한 축구 상식을 갖추고 있습니다.',
        color: 'text-primary border-primary bg-primary/10',
        badgeColor: 'bg-primary text-background'
      };
    } else if (finalScore >= 30) {
      return {
        badge: '골수 서포터',
        desc: '참 잘하셨습니다! 문수 경기장에 자주 방문해보셨군요. 조금만 더 관찰력을 높인다면 누구나 부러워할 처용 전설 리그에 올라갈 수 있어요!',
        color: 'text-sky-300 border-sky-300 bg-sky-300/10',
        badgeColor: 'bg-sky-400 text-slate-900'
      };
    } else {
      return {
        badge: '신입 호랑이',
        desc: '노력이 필요합니다! 홈경기를 좀 더 직관하고, 선수단을 밀착 응원해 볼까요? 조현우, 주민규부터 차근차근 배번을 머릿속에 각인시켜봐요!',
        color: 'text-on-surface-variant border-outline bg-surface-container-high',
        badgeColor: 'bg-outline text-background'
      };
    }
  };

  const report = getFanReport(score);

  // START SCREEN
  if (!isPlaying) {
    return (
      <div id="start-screen" className="flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in duration-500 max-w-sm mx-auto my-auto py-12 px-2">
        <div className="relative">
          <div className="w-48 h-48 rounded-full bg-primary-container flex items-center justify-center overflow-hidden border-4 border-secondary shadow-[0_0_45px_rgba(253,185,19,0.3)] select-none">
            <span className="text-[100px] transform hover:scale-110 duration-200">🐯</span>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-secondary text-background font-headline font-extrabold text-xs px-3 py-1 rounded-full border border-background shadow-md">
            ULS-FC
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="font-headline text-4xl text-on-surface font-black tracking-tight leading-none uppercase">
            ARE YOU A <span className="text-secondary block mt-1">REAL FAN?</span>
          </h2>
          <p className="text-on-surface-variant text-sm font-sans font-medium uppercase tracking-widest max-w-xs mx-auto">
            Identify the squad by their physical numbers
          </p>
        </div>

        <button
          id="btn-start-game"
          className="tactile-button bg-secondary text-on-secondary-fixed font-headline text-lg font-black tracking-wider px-10 py-5 rounded-xl border-b-4 border-on-secondary-container shadow-[0_10px_20px_rgba(242,176,0,0.15)] w-full hover:bg-amber-300 active:translate-y-0.5 cursor-pointer"
          onClick={handleStart}
        >
          START GAME
        </button>

        <div className="pt-2 flex items-center gap-2 text-xs text-on-surface-variant font-sans justify-center border-t border-outline-variant w-full">
          <span>🏆 10개 문항 도전</span>
          <span>•</span>
          <span>💡 힌트 사용 가능</span>
          <span>•</span>
          <span>💰 숍 포인트 연동</span>
        </div>
      </div>
    );
  }

  // RESULT FINISHED SCREEN
  if (quizFinished) {
    return (
      <div id="result-screen" className="flex flex-col items-center text-center space-y-6 animate-in fade-in zoom-in duration-500 max-w-md mx-auto py-4">
        <div className="space-y-1">
          <h2 className="font-headline text-xl text-secondary tracking-tight font-black uppercase">FINAL SCORE</h2>
          <div className="font-headline font-black text-7xl text-on-surface flex items-center justify-center tracking-tighter">
            {score}
            <span className="text-xl text-on-surface-variant ml-2 font-sans font-medium">/ 100</span>
          </div>
          <div className="text-xs text-secondary font-sans font-semibold bg-secondary/10 px-3 py-1 rounded-full inline-block">
            + {score} Fancash 획득! 💳
          </div>
        </div>

        <div className="bg-surface-container-high p-6 rounded-2xl border-2 border-secondary/20 relative shadow-xl w-full">
          <div className={`absolute -top-3 left-1/2 -translate-x-1/2 ${report.badgeColor} px-5 py-1 rounded-full font-headline font-extrabold text-xs uppercase tracking-widest shadow-md`}>
            {report.badge}
          </div>
          <p className="font-sans text-sm text-on-surface leading-relaxed mt-2 text-left">
            {report.desc}
          </p>
        </div>

        {/* Local Storage Leaderboard Save Registration Form */}
        {!isSaved ? (
          <form onSubmit={handleRegisterScore} className="w-full bg-surface-container p-4 rounded-xl border border-outline-variant space-y-3">
            <div className="text-xs text-on-surface-variant font-sans font-medium text-left flex items-center gap-1.5">
              <Trophy size={14} className="text-secondary" />
              <span>리더보드에 점수를 등록해 보세요:</span>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={saveName}
                onChange={(e) => setSaveName(e.target.value.slice(0, 10))}
                placeholder="서포터 닉네임 입력..."
                maxLength={10}
                className="flex-grow bg-surface-container-low border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary text-sm text-on-surface py-3 px-3 rounded-lg outline-none"
                required
              />
              <button
                type="submit"
                className="tactile-button bg-secondary text-background font-headline font-black text-xs px-4 rounded-lg flex items-center gap-1.5 border-b-2 border-on-secondary-container"
              >
                <Send size={12} />
                등록
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center text-sm text-green-400 font-sans flex items-center justify-center gap-2 py-3 bg-green-950/20 rounded-lg border border-green-900/30 w-full">
            <CheckCircle2 size={16} />
            <span>리더보드 등록이 완료되었습니다! ("Rank" 탭에서 확인 가능)</span>
          </div>
        )}

        <div className="flex gap-3 w-full">
          <button
            className="tactile-button bg-primary text-on-primary font-headline font-black text-sm py-4 rounded-xl border-b-4 border-on-primary-fixed-variant shadow-md flex-1 flex items-center justify-center gap-2 cursor-pointer"
            onClick={handleStart}
          >
            <RefreshCw size={16} />
            RESTART QUIZ
          </button>
        </div>
      </div>
    );
  }

  // ACTIVE QUESTIONS GRAPHICS
  return (
    <div id="quiz-screen" className="flex flex-col space-y-5 w-full max-w-sm mx-auto animate-in zoom-in-95 duration-300 py-2 relative">
      
      {/* Floating score feedback pops */}
      {popups.map((pop) => (
        <div
          key={pop.id}
          className={`score-pop font-headline font-black text-5xl absolute z-50 left-[42%] top-[35%] pointer-events-none drop-shadow-md select-none ${
            pop.success ? 'text-green-400' : 'text-red-400'
          }`}
        >
          {pop.text}
        </div>
      ))}

      {/* Progress & Header info */}
      <div className="flex justify-between items-end w-full px-1">
        <div className="flex flex-col">
          <span className="text-on-surface-variant font-headline text-[10px] uppercase tracking-widest">PROGRESS</span>
          <span className="font-headline font-black text-lg text-primary">{String(currentQIndex + 1).padStart(2, '0')} <span className="text-xs text-on-surface-variant font-sans">/ 10</span></span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-on-surface-variant font-headline text-[10px] uppercase tracking-widest font-bold">TOTAL SCORE</span>
          <span className="font-headline font-black text-lg text-secondary">{String(score).padStart(3, '0')}</span>
        </div>
      </div>

      {/* Player Back Jersey Card */}
      <div
        id="player-card"
        className={`relative aspect-[16/14] w-full bg-gradient-to-br from-primary-container via-surface-container-highest to-surface-container rounded-2xl border-2 transition-all duration-300 card-inner-glow flex flex-col items-center justify-center overflow-hidden ${
          shakeCard ? 'shake-animation border-red-500' : 
          isCorrectState === true ? 'border-green-500 shadow-[0_0_20px_rgba(74,222,128,0.25)]' : 
          isCorrectState === false ? 'border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.25)]' : 'border-outline-variant'
        }`}
      >
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1.5px 1.5px, #a7c8fa 1.5px, transparent 0)', backgroundSize: '16px 16px' }}></div>
        
        {/* State colored screen borders */}
        <div className="flex flex-col items-center space-y-4 select-none">
          <div className="font-headline text-[11px] text-primary opacity-60 tracking-[0.4em] uppercase">ULSAN HYUNDAI</div>
          
          <div className="flex items-center gap-1.5">
            <span className="font-sans font-extrabold text-secondary text-sm border-2 border-secondary/60 px-3.5 py-0.5 rounded-full">
              {currentData.position}
            </span>
          </div>

          <div className="font-headline font-black text-[100px] leading-none text-on-surface tracking-tighter drop-shadow-[0_12px_12px_rgba(0,0,0,0.5)] select-none">
            {currentData.number}
          </div>
        </div>

        {/* Animated indicators */}
        <div className="absolute bottom-3 text-[10px] text-on-surface-variant font-sans font-semibold uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles size={11} className="text-secondary animate-pulse" />
          <span>울산 HD FC 2026 OFFICIAL SQUAD</span>
        </div>
      </div>

      {/* Hint display panel */}
      {showHint && (
        <div id="hint-box" className="bg-surface-container-high p-4 rounded-xl border border-primary/20 text-on-primary-container font-sans text-xs flex items-start gap-2.5 shadow-md animate-in slide-in-from-bottom-2 duration-200">
          <Lightbulb size={16} className="text-secondary shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-on-surface font-semibold shrink-0">힌트: </strong> {currentData.hint}
          </p>
        </div>
      )}

      {/* Input box + Actions */}
      <div className="space-y-4">
        {/* Form elements */}
        <form onSubmit={handleSubmit} className="flex gap-2">
          {/* Hint disclosure toggle */}
          <button
            type="button"
            id="btn-hint"
            disabled={hintUsed}
            className={`tactile-button bg-surface-container-highest text-on-surface px-4 rounded-xl border-b-4 border-surface-variant flex items-center justify-center transition-opacity h-14 ${
              hintUsed ? 'opacity-40 cursor-not-allowed' : 'hover:bg-surface-variant cursor-pointer'
            }`}
            onClick={handleRevealHint}
            title={hintUsed ? '정답 제출 전 한 번만 힌트가 가능합니다' : '전술 힌트 열기'}
          >
            <Lightbulb size={18} className={showHint ? 'text-secondary fill-secondary' : 'text-on-surface'} />
          </button>

          {/* Player name input */}
          <div className="relative flex-grow">
            <input
              ref={inputRef}
              id="player-name-input"
              type="text"
              value={userInput}
              onChange={(e) => {
                setUserInput(e.target.value);
                if (isCorrectState !== null) setIsCorrectState(null);
              }}
              placeholder="이름을 입력하세요 (ex. 조현우)"
              className="w-full h-14 bg-surface-container-low border-b-2 border-outline-variant focus:border-secondary focus:ring-0 text-on-surface font-sans font-semibold text-base py-3 px-4 rounded-xl transition-all"
              autoComplete="off"
            />
            {userInput && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] bg-surface-container-highest text-on-surface-variant p-1 rounded font-sans font-semibold">
                ENTER
              </span>
            )}
          </div>
        </form>

        {/* Submit or skip action row */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleSkipQuestion}
            className="tactile-button bg-surface-container-highest text-on-surface-variant font-sans font-semibold py-4 w-1/4 rounded-xl border-b-4 border-surface-variant text-sm flex items-center justify-center cursor-pointer"
          >
            패스 ➡️
          </button>

          <button
            type="button"
            onClick={() => handleSubmit()}
            disabled={!userInput.trim()}
            className={`tactile-button py-4 rounded-xl font-headline font-black text-md text-center flex-1 transition-all border-b-4 ${
              userInput.trim()
                ? 'bg-secondary text-on-secondary-fixed border-on-secondary-container shadow-md cursor-pointer'
                : 'bg-surface-container-high text-on-surface-variant/40 border-surface-variant cursor-not-allowed'
            }`}
          >
            SUBMIT ANSWER
          </button>
        </div>
      </div>
    </div>
  );
}
