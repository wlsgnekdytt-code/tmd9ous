import React, { useState, useEffect } from 'react';
import { Tab, Ranking, ShopItem } from './types';
import { initialRankings, initialShopItems } from './data';
import PlayTab from './components/PlayTab';
import RankTab from './components/RankTab';
import SquadTab from './components/SquadTab';
import ShopTab from './components/ShopTab';
import { Menu, User, Gamepad2, Trophy, Users, ShoppingBag, X, Award, MapPin, ExternalLink, HelpCircle } from 'lucide-react';

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<Tab>('play');
  
  // Game & Point states (cached dynamically in localStorage)
  const [score, setScore] = useState<number>(0);
  const [earnedPoints, setEarnedPoints] = useState<number>(0);
  const [rankings, setRankings] = useState<Ranking[]>([]);
  const [shopItems, setShopItems] = useState<ShopItem[]>([]);
  
  // UI states
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [profileModalOpen, setProfileModalOpen] = useState<boolean>(false);
  const [highestScore, setHighestScore] = useState<number>(0);

  // Initialize data from localStorage or fallback to constants
  useEffect(() => {
    // 1. Points
    const cachedPoints = localStorage.getItem('ulsan_fc_pts');
    if (cachedPoints) {
      setEarnedPoints(parseInt(cachedPoints, 10));
    } else {
      setEarnedPoints(30); // Starting gift points!
      localStorage.setItem('ulsan_fc_pts', '30');
    }

    // 2. Rankings
    const cachedRankings = localStorage.getItem('ulsan_fc_rankings');
    if (cachedRankings) {
      setRankings(JSON.parse(cachedRankings));
    } else {
      setRankings(initialRankings);
      localStorage.setItem('ulsan_fc_rankings', JSON.stringify(initialRankings));
    }

    // 3. Shop Items
    const cachedShop = localStorage.getItem('ulsan_fc_shop');
    if (cachedShop) {
      setShopItems(JSON.parse(cachedShop));
    } else {
      setShopItems(initialShopItems);
      localStorage.setItem('ulsan_fc_shop', JSON.stringify(initialShopItems));
    }

    // 4. Highest Quiz Score
    const cachedHighScore = localStorage.getItem('ulsan_fc_highscore');
    if (cachedHighScore) {
      setHighestScore(parseInt(cachedHighScore, 10));
    }
  }, []);

  // Write changes back to localStorage
  useEffect(() => {
    if (earnedPoints > 0) {
      localStorage.setItem('ulsan_fc_pts', String(earnedPoints));
    }
  }, [earnedPoints]);

  useEffect(() => {
    if (rankings.length > 0) {
      localStorage.setItem('ulsan_fc_rankings', JSON.stringify(rankings));
    }
  }, [rankings]);

  useEffect(() => {
    if (shopItems.length > 0) {
      localStorage.setItem('ulsan_fc_shop', JSON.stringify(shopItems));
    }
  }, [shopItems]);

  // Handle quiz complete - called from PlayTab to register the new ranking
  const handleQuizComplete = (finalScore: number, nickname: string) => {
    const today = new Date();
    const formattedDate = `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getDate()).padStart(2, '0')}`;
    
    let tierText = '신입 호랑이';
    if (finalScore >= 90) tierText = '처용 전설';
    else if (finalScore >= 60) tierText = '명예 호랑이';
    else if (finalScore >= 30) tierText = '골수 서포터';

    const newEntry: Ranking = {
      id: `user-rank-${Date.now()}`,
      name: nickname,
      score: finalScore,
      date: formattedDate,
      tier: tierText,
      isUser: true
    };

    setRankings((prev) => {
      const merged = [newEntry, ...prev];
      return merged;
    });

    if (finalScore > highestScore) {
      setHighestScore(finalScore);
      localStorage.setItem('ulsan_fc_highscore', String(finalScore));
    }

    setActiveTab('rank'); // Transition focus to leaderboard so they see their victory card!
  };

  // Quick reset helper for development/testing
  const handleResetData = () => {
    if (window.confirm('게임 점수와 상품 소장 이력을 초기 설정으로 리셋하시겠습니까?')) {
      localStorage.removeItem('ulsan_fc_pts');
      localStorage.removeItem('ulsan_fc_rankings');
      localStorage.removeItem('ulsan_fc_shop');
      localStorage.removeItem('ulsan_fc_highscore');
      
      setEarnedPoints(30);
      setRankings(initialRankings);
      setShopItems(initialShopItems);
      setHighestScore(0);
      setDrawerOpen(false);
    }
  };

  return (
    <div className="bg-background text-on-background font-sans min-h-screen flex flex-col overflow-x-hidden stadium-gradient pb-24 select-none">
      
      {/* Top Header Navigation bar */}
      <header className="bg-surface border-b-2 border-outline-variant flex justify-between items-center w-full px-5 h-16 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDrawerOpen(true)}
            className="text-primary hover:text-secondary h-10 w-10 flex items-center justify-center rounded-lg hover:bg-surface-container transition-all cursor-pointer"
            title="구단 정보 및 메뉴"
          >
            <Menu size={24} />
          </button>
          <h1
            onClick={() => setActiveTab('play')}
            className="font-headline text-lg md:text-xl font-black text-secondary tracking-tighter cursor-pointer select-none"
          >
            ULSAN HD FC QUIZ
          </h1>
        </div>
        
        {/* Profile Circle modal handle */}
        <div className="flex items-center">
          <button
            onClick={() => setProfileModalOpen(true)}
            className="text-primary hover:text-secondary rounded-full overflow-hidden hover:scale-105 duration-100 h-9 w-9 flex items-center justify-center bg-surface-container-high border border-outline-variant cursor-pointer"
          >
            <User size={18} />
          </button>
        </div>
      </header>

      {/* Main Container Core Module Routing */}
      <main className="flex-grow flex flex-col justify-start px-5 py-6">
        {activeTab === 'play' && (
          <PlayTab
            score={score}
            setScore={setScore}
            earnedPoints={earnedPoints}
            setEarnedPoints={setEarnedPoints}
            onQuizComplete={handleQuizComplete}
          />
        )}
        {activeTab === 'rank' && (
          <RankTab
            rankings={rankings}
            currentUserScore={highestScore > 0 ? highestScore : null}
          />
        )}
        {activeTab === 'squad' && <SquadTab />}
        {activeTab === 'shop' && (
          <ShopTab
            score={score}
            earnedPoints={earnedPoints}
            setEarnedPoints={setEarnedPoints}
            shopItems={shopItems}
            setShopItems={setShopItems}
          />
        )}
      </main>

      {/* Bottom Sticky Tab-Bar Navigation */}
      <nav id="bottom-nav" className="fixed bottom-0 left-0 w-full z-40 flex justify-around items-center px-4 pb-4 pt-2.5 bg-surface-container border-t-2 border-outline-variant shadow-[0_-5px_15px_rgba(0,0,0,0.3)]">
        <button
          onClick={() => setActiveTab('play')}
          className={`flex flex-col items-center justify-center rounded-xl py-1.5 px-4 transition-all duration-150 cursor-pointer ${
            activeTab === 'play'
              ? 'bg-secondary text-background font-extrabold shadow-md'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
          title="퀴즈 대결"
        >
          <Gamepad2 size={20} className={activeTab === 'play' ? 'text-background' : 'text-on-surface-variant'} />
          <span className="font-sans text-[10px] font-bold mt-0.5">Play</span>
        </button>

        <button
          onClick={() => setActiveTab('rank')}
          className={`flex flex-col items-center justify-center rounded-xl py-1.5 px-4 transition-all duration-150 cursor-pointer ${
            activeTab === 'rank'
              ? 'bg-secondary text-background font-extrabold shadow-md'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
          title="리더보드"
        >
          <Trophy size={19} className={activeTab === 'rank' ? 'text-background' : 'text-on-surface-variant'} />
          <span className="font-sans text-[10px] font-bold mt-0.5">Rank</span>
        </button>

        <button
          onClick={() => setActiveTab('squad')}
          className={`flex flex-col items-center justify-center rounded-xl py-1.5 px-4 transition-all duration-150 cursor-pointer ${
            activeTab === 'squad'
              ? 'bg-secondary text-background font-extrabold shadow-md'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
          title="스쿼드"
        >
          <Users size={20} className={activeTab === 'squad' ? 'text-background' : 'text-on-surface-variant'} />
          <span className="font-sans text-[10px] font-bold mt-0.5">Squad</span>
        </button>

        <button
          onClick={() => setActiveTab('shop')}
          className={`flex flex-col items-center justify-center rounded-xl py-1.5 px-4 transition-all duration-150 cursor-pointer ${
            activeTab === 'shop'
              ? 'bg-secondary text-background font-extrabold shadow-md'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
          title="팬 샵"
        >
          <ShoppingBag size={19} className={activeTab === 'shop' ? 'text-background' : 'text-on-surface-variant'} />
          <span className="font-sans text-[10px] font-bold mt-0.5">Shop</span>
        </button>
      </nav>

      {/* Slide-out Sidebar Drawer (History and Honors of Ulsan HD FC) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex animate-in fade-in duration-300">
          {/* Overlay drop backdrop */}
          <div
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
          ></div>
          
          {/* Drawer content box */}
          <div className="relative bg-surface-container border-r border-outline-variant w-80 max-w-sm h-full flex flex-col justify-between p-6 shadow-2xl animate-in slide-in-from-left duration-300">
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-outline-variant">
                <div className="flex items-center gap-2">
                  <span className="text-2xl animate-pulse">🐯</span>
                  <span className="font-headline font-black text-secondary tracking-tight">CLUB INFORMATION</span>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="text-on-surface-variant hover:text-on-surface p-1 rounded-lg hover:bg-surface-container-high transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Club Badge stats info */}
              <div className="space-y-4">
                <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant flex items-center gap-3">
                  <Award size={36} className="text-secondary shrink-0" />
                  <div className="text-left font-sans">
                    <div className="text-[10px] text-on-surface-variant font-black">울산 HD FC 주요 이력</div>
                    <div className="text-xs font-bold text-on-surface mt-0.5">K리그1 5회 최다 챔피언</div>
                    <div className="text-[10px] text-primary mt-0.5">1996, 2005, 2022, 2023, 2024</div>
                  </div>
                </div>

                <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant flex items-center gap-3">
                  <MapPin size={34} className="text-sky-400 shrink-0" />
                  <div className="text-left font-sans">
                    <div className="text-[10px] text-on-surface-variant font-bold">홈 스타디움</div>
                    <div className="text-xs font-extrabold text-on-surface mt-0.5">울산문수축구경기장</div>
                    <div className="text-[10px] text-on-surface-variant">일명 '빅크라운 (Big Crown)'</div>
                  </div>
                </div>
              </div>

              {/* Dynamic instruction details */}
              <div className="space-y-2 text-left bg-surface-container-high/60 p-4 rounded-xl border border-outline-variant/30 text-xs">
                <h4 className="font-headline font-extrabold text-secondary flex items-center gap-1">
                  <HelpCircle size={14} />
                  가이드라인 & 규정
                </h4>
                <p className="text-[10.5px] text-on-surface-variant leading-relaxed font-sans">
                  • 퀴즈는 등번호만 보고 등번호의 주인공(선수명)을 맞추는 스쿼드 테스트입니다.<br />
                  • 힌트를 사용하지 않고 성공적으로 정답을 입력하시면 <strong>10 pts</strong>를, 힌트를 열면 <strong>5 pts</strong>의 점수와 포인트(fancash)를 획득합니다.<br />
                  • 획득한 포인트는 언제든 팬 샵(Shop) 탭에서 유니폼 가방, 마타 키링, 등 기프트와 교환하실 수 있습니다.
                </p>
              </div>
            </div>

            {/* Bottom Actions inside drawer */}
            <div className="space-y-2 pt-4 border-t border-outline-variant">
              <button
                onClick={handleResetData}
                className="w-full h-11 bg-error-container/10 border border-error/20 hover:bg-error-container/20 text-error rounded-xl font-sans font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all"
              >
                기록 전체 초기화 ⚙️
              </button>
              <div className="text-center text-[10px] text-on-surface-variant font-sans">
                v1.0.1 • Crafted beautifully for Choyong Jeonsa
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Supporter Profile info stats modal Overlay */}
      {profileModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-surface-container border border-outline-variant rounded-2xl p-6 max-w-sm w-full relative shadow-2xl animate-in zoom-in-95 duration-200 text-left">
            <button
              onClick={() => setProfileModalOpen(false)}
              className="absolute right-4 top-4 text-on-surface-variant hover:text-on-surface p-1.5 bg-surface-container-high hover:bg-surface-variant rounded-full border border-outline-variant cursor-pointer"
            >
              <X size={15} />
            </button>

            <div className="flex items-center gap-3.5 mb-5 select-none">
              <div className="w-14 h-14 rounded-full bg-secondary text-background font-sans font-extrabold text-2xl flex items-center justify-center shadow-inner">
                🐯
              </div>
              <div>
                <h3 className="font-sans font-black text-base text-on-surface">Ulsan HD FC Supporter</h3>
                <p className="text-xs text-on-surface-variant font-medium mt-0.5">명예로운 처용전사 계정</p>
              </div>
            </div>

            <div className="space-y-3.5">
              <div className="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant flex items-center justify-between">
                <span className="font-sans font-semibold text-xs text-on-surface-variant">보유 포인트 (Fancash)</span>
                <span className="font-headline font-black text-sm text-secondary">{earnedPoints} PTS</span>
              </div>

              <div className="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant flex items-center justify-between">
                <span className="font-sans font-semibold text-xs text-on-surface-variant">개인 최고 퀴즈 스코어</span>
                <span className="font-headline font-black text-sm text-primary">{highestScore} / 100</span>
              </div>

              <div className="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant flex items-center justify-between">
                <span className="font-sans font-semibold text-xs text-on-surface-variant">소장품 이력 수치</span>
                <span className="font-headline font-black text-sm text-green-400">
                  {shopItems.filter(i => i.purchasedCount > 0).length}종 아이템
                </span>
              </div>
            </div>

            <button
              onClick={() => setProfileModalOpen(false)}
              className="tactile-button mt-5 bg-secondary text-background font-headline font-black text-xs h-11 w-full rounded-xl border-b-2 border-on-secondary-container shadow-md cursor-pointer"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
