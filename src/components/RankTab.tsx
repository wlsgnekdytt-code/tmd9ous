import React, { useState } from 'react';
import { Ranking } from '../types';
import { Medal, Search, Flame, Users, Calendar, Award } from 'lucide-react';

interface RankTabProps {
  rankings: Ranking[];
  currentUserScore: number | null;
}

export default function RankTab({ rankings, currentUserScore }: RankTabProps) {
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredRankings = rankings
    .filter((entry) =>
      entry.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => b.score - a.score);

  // Top 3 medals or colors
  const getRankBadge = (index: number) => {
    switch (index) {
      case 0:
        return {
          icon: <Medal size={24} className="text-secondary fill-secondary" />,
          bgColor: 'bg-secondary/15 border-secondary/40',
          textColor: 'text-secondary-fixed-dim'
        };
      case 1:
        return {
          icon: <Medal size={22} className="text-slate-300 fill-slate-300" />,
          bgColor: 'bg-slate-300/10 border-slate-300/30',
          textColor: 'text-slate-300'
        };
      case 2:
        return {
          icon: <Medal size={20} className="text-amber-600 fill-amber-600" />,
          bgColor: 'bg-amber-600/10 border-amber-600/30',
          textColor: 'text-amber-500'
        };
      default:
        return {
          icon: <span className="font-headline font-black text-sm text-on-surface-variant">{index + 1}</span>,
          bgColor: 'bg-surface-container border-outline/10',
          textColor: 'text-on-surface-variant'
        };
    }
  };

  const getTierColor = (score: number) => {
    if (score >= 90) return 'text-secondary bg-secondary/10 border-secondary/20';
    if (score >= 60) return 'text-primary bg-primary/10 border-primary/20';
    if (score >= 30) return 'text-sky-300 bg-sky-300/10 border-sky-300/20';
    return 'text-on-surface-variant bg-surface-container-high border-outline/10';
  };

  const top3 = filteredRankings.slice(0, 3);
  const remaining = filteredRankings.slice(3);

  return (
    <div id="rank-tab-container" className="flex flex-col space-y-6 w-full max-w-md mx-auto animate-in fade-in duration-300 py-2 pb-24">
      {/* Title */}
      <div className="text-center space-y-1">
        <h2 className="font-headline font-black text-2xl text-secondary flex items-center justify-center gap-2">
          <Flame size={22} className="text-secondary animate-bounce" />
          서포터즈 리더보드
        </h2>
        <p className="text-xs text-on-surface-variant font-sans font-medium">
          울산 최고의 지식을 인증받은 정예 팬들의 순위표입니다
        </p>
      </div>

      {/* Stats Summary overview banner */}
      <div className="grid grid-cols-2 gap-3 bg-surface-container p-4 rounded-xl border border-outline-variant">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary/15 text-primary rounded-lg">
            <Users size={18} />
          </div>
          <div>
            <div className="text-[10px] text-on-surface-variant font-sans uppercase font-bold">참여 서포터</div>
            <div className="font-headline font-black text-base text-on-surface">{rankings.length}명</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-secondary/15 text-secondary rounded-lg">
            <Award size={18} />
          </div>
          <div>
            <div className="text-[10px] text-on-surface-variant font-sans uppercase font-bold">최고 점수</div>
            <div className="font-headline font-black text-base text-secondary">
              {rankings.length > 0 ? Math.max(...rankings.map((r) => r.score)) : 0} PTS
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Search Box */}
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant">
          <Search size={16} />
        </span>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="서포터 닉네임을 검색하세요..."
          className="w-full bg-surface-container border border-outline-variant h-11 pl-10 pr-4 text-xs font-sans text-on-surface rounded-xl outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-on-surface-variant bg-surface-container-high px-1.5 py-0.5 rounded"
          >
            Clear
          </button>
        )}
      </div>

      {/* High Podium visualizer if search is clean */}
      {!searchTerm && top3.length > 0 && (
        <div className="grid grid-cols-3 gap-2.5 pt-4 items-end max-w-sm mx-auto w-full select-none">
          {/* Rank 2 */}
          {top3[1] && (
            <div className="flex flex-col items-center space-y-1.5">
              <div className="font-sans font-bold text-[10px] text-slate-300">2ND PLACE</div>
              <div className="bg-surface-container border-2 border-slate-300/30 rounded-xl p-3 w-full text-center flex flex-col items-center space-y-1 hover:border-slate-300 transition-all shadow-md">
                <span className="text-xl">🐯</span>
                <span className="text-[11px] font-sans font-bold text-on-surface truncate max-w-full">
                  {top3[1].name}
                </span>
                <span className="font-headline font-black text-sm text-slate-300">{top3[1].score}</span>
              </div>
            </div>
          )}

          {/* Rank 1 (Tallest) */}
          {top3[0] && (
            <div className="flex flex-col items-center space-y-1.5">
              <div className="font-sans font-bold text-[10px] text-secondary flex items-center gap-1">
                ⭐ 1ST
              </div>
              <div className="bg-surface-container border-2 border-secondary/50 rounded-xl p-4 w-full text-center flex flex-col items-center space-y-1 hover:border-secondary transition-all shadow-[0_4px_15px_rgba(253,185,19,0.15)]">
                <span className="text-2xl">👑</span>
                <span className="text-[12px] font-sans font-black text-secondary truncate max-w-full">
                  {top3[0].name}
                </span>
                <span className="font-headline font-black text-lg text-secondary">{top3[0].score}</span>
              </div>
            </div>
          )}

          {/* Rank 3 */}
          {top3[2] && (
            <div className="flex flex-col items-center space-y-1.5">
              <div className="font-sans font-bold text-[10px] text-amber-500">3RD PLACE</div>
              <div className="bg-surface-container border-2 border-amber-600/30 rounded-xl p-3 w-full text-center flex flex-col items-center space-y-1 hover:border-amber-500 transition-all shadow-md">
                <span className="text-xl">🐯</span>
                <span className="text-[11px] font-sans font-bold text-on-surface truncate max-w-full">
                  {top3[2].name}
                </span>
                <span className="font-headline font-black text-sm text-amber-500">{top3[2].score}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Rank Roster List */}
      <div className="space-y-2 mt-2">
        {filteredRankings.length === 0 ? (
          <div className="text-center py-12 text-on-surface-variant font-sans text-xs">
            검색 결과와 일치하는 서포터가 존재하지 않습니다.
          </div>
        ) : (
          filteredRankings.map((entry, index) => {
            const badgeSpec = getRankBadge(index);
            return (
              <div
                key={entry.id}
                className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all ${
                  entry.isUser
                    ? 'bg-primary-container/20 border-primary/40 shadow-[0_0_10px_rgba(167,200,250,0.1)]'
                    : 'bg-surface-container-low border-outline-variant'
                }`}
              >
                {/* Pos badge */}
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${badgeSpec.bgColor}`}>
                  {badgeSpec.icon}
                </div>

                {/* Nickname & date */}
                <div className="flex-grow min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className={`font-sans font-bold text-xs truncate ${entry.isUser ? 'text-primary' : 'text-on-surface'}`}>
                      {entry.name}
                    </span>
                    {entry.isUser && (
                      <span className="text-[9px] bg-primary text-background font-sans font-extrabold px-1.5 rounded uppercase">
                        YOU
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-[9px] text-on-surface-variant font-sans">
                    <Calendar size={10} />
                    <span>{entry.date}</span>
                  </div>
                </div>

                {/* Tier and Score */}
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-[9px] font-sans font-extrabold px-2 py-0.5 rounded-full border ${getTierColor(entry.score)}`}>
                    {entry.tier}
                  </span>
                  <div className="font-headline font-black text-sm text-on-surface w-14 text-right">
                    {entry.score} <span className="text-[9px] text-on-surface-variant font-sans font-medium">PTS</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
