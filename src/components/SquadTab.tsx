import React, { useState } from 'react';
import { Player, Position } from '../types';
import { initialPlayers } from '../data';
import { Shield, Sparkles, User, Calendar, Plus, X, Search, Heart, Info } from 'lucide-react';

export default function SquadTab() {
  const [selectedPosition, setSelectedPosition] = useState<Position | 'ALL'>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);

  // Position filtering logic
  const filteredPlayers = initialPlayers.filter((p) => {
    const matchPos = selectedPosition === 'ALL' || p.position === selectedPosition;
    const matchSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(p.number).includes(searchTerm);
    return matchPos && matchSearch;
  });

  const getPositionBadgeColor = (pos: Position) => {
    switch (pos) {
      case 'GK':
        return 'bg-amber-400/10 text-amber-300 border-amber-400/20';
      case 'DF':
        return 'bg-blue-400/10 text-blue-300 border-blue-400/20';
      case 'MF':
        return 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20';
      case 'FW':
        return 'bg-red-400/10 text-red-300 border-red-400/20';
    }
  };

  return (
    <div id="squad-tab-container" className="flex flex-col space-y-6 w-full max-w-md mx-auto animate-in fade-in duration-300 py-2 pb-24">
      {/* Roster Header */}
      <div className="text-center space-y-1">
        <h2 className="font-headline font-black text-2xl text-secondary flex items-center justify-center gap-2">
          울산 HD FC 선수진
        </h2>
        <p className="text-xs text-on-surface-variant font-sans font-medium">
          2026시즌 K리그1 디펜딩 챔피언의 주요 소속 전력
        </p>
      </div>

      {/* Roster Filters */}
      <div className="space-y-3">
        {/* Search */}
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant">
            <Search size={16} />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="이름 또는 등번호로 검색하세요..."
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

        {/* Categories row */}
        <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
          {(['ALL', 'FW', 'MF', 'DF', 'GK'] as const).map((pos) => (
            <button
              key={pos}
              onClick={() => setSelectedPosition(pos)}
              className={`px-4 py-2.5 rounded-lg font-headline font-black text-xs shrink-0 select-none cursor-pointer transition-all ${
                selectedPosition === pos
                  ? 'bg-secondary text-background shadow-md'
                  : 'bg-surface-container text-on-surface-variant border border-outline-variant hover:text-on-surface'
              }`}
            >
              {pos}
            </button>
          ))}
        </div>
      </div>

      {/* Roster Grid */}
      <div className="grid grid-cols-2 gap-3">
        {filteredPlayers.length === 0 ? (
          <div className="col-span-2 text-center py-12 text-on-surface-variant font-sans text-xs">
            검색 결과에 맞는 선수가 없습니다.
          </div>
        ) : (
          filteredPlayers.map((player) => (
            <div
              key={player.number}
              onClick={() => setSelectedPlayer(player)}
              className="bg-surface-container border border-outline-variant rounded-xl p-4 flex flex-col justify-between hover:border-secondary duration-200 cursor-pointer shadow-sm relative group"
            >
              <div className="flex justify-between items-start">
                <span className={`text-[9px] font-sans font-extrabold px-2 py-0.5 rounded-full border ${getPositionBadgeColor(player.position)}`}>
                  {player.position}
                </span>
                <span className="font-headline font-black text-2xl text-on-surface-variant group-hover:text-secondary duration-200">
                  {player.number}
                </span>
              </div>

              <div className="mt-6">
                <h3 className="font-sans font-black text-sm text-on-surface group-hover:text-primary duration-200">
                  {player.name}
                </h3>
                <p className="text-[10px] text-on-surface-variant font-sans truncate mt-1">
                  호랑이 수호 군단
                </p>
              </div>

              {/* Action circle symbol */}
              <div className="absolute right-3 bottom-3 opacity-0 group-hover:opacity-100 duration-200 text-secondary">
                <Info size={14} />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Dynamic Profile Detail modal popup overlay */}
      {selectedPlayer && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-gradient-to-br from-surface-container via-surface-container-high to-surface-container rounded-2xl border-2 border-secondary/40 max-w-sm w-full p-6 relative shadow-[0_20px_50px_rgba(253,185,19,0.15)] animate-in zoom-in-95 duration-200">
            {/* Close button */}
            <button
              onClick={() => setSelectedPlayer(null)}
              className="absolute right-4 top-4 text-on-surface-variant hover:text-on-surface bg-surface-container-low p-1.5 rounded-full border border-outline-variant shrink-0 cursor-pointer"
            >
              <X size={16} />
            </button>

            {/* Banner graphics */}
            <div className="flex items-center gap-4 border-b border-outline-variant pb-4 mb-4 select-none">
              <div className="w-16 h-16 rounded-full bg-secondary/15 flex items-center justify-center border-2 border-secondary text-3xl shrink-0">
                👤
              </div>
              <div>
                <h3 className="font-headline font-extrabold text-xl text-on-surface flex items-center gap-2">
                  {selectedPlayer.name}
                </h3>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className={`text-[10px] font-sans font-extrabold px-2 py-0.5 rounded-full border ${getPositionBadgeColor(selectedPlayer.position)}`}>
                    {selectedPlayer.position}
                  </span>
                  <span className="font-headline font-black text-md text-secondary">
                    NO.{selectedPlayer.number}
                  </span>
                </div>
              </div>
            </div>

            {/* Profile physical metrics table */}
            <div className="space-y-3.5">
              <div className="grid grid-cols-2 gap-2 text-xs font-sans">
                <div className="bg-surface-container-low p-2.5 rounded-lg border border-outline-variant">
                  <div className="text-on-surface-variant text-[10px] font-medium uppercase tracking-wider">생년월일</div>
                  <div className="text-on-surface font-extrabold mt-0.5">{selectedPlayer.birthDate || '비공개'}</div>
                </div>
                <div className="bg-surface-container-low p-2.5 rounded-lg border border-outline-variant">
                  <div className="text-on-surface-variant text-[10px] font-medium uppercase tracking-wider">포디션/신장</div>
                  <div className="text-on-surface font-extrabold mt-0.5">{selectedPlayer.height || '비공개'}</div>
                </div>
              </div>

              {/* Bio description */}
              <div className="space-y-1">
                <div className="text-[10px] text-on-surface-variant font-sans font-bold uppercase tracking-wider">선수 소개 및 특징</div>
                <p className="bg-surface-container-low p-3 rounded-lg border border-outline-variant text-[11px] text-on-surface leading-relaxed text-left font-sans">
                  {selectedPlayer.description}
                </p>
              </div>

              {/* Quiz Reference Hint */}
              <div className="bg-secondary/10 border border-secondary/30 rounded-lg p-3 text-[10px] font-sans text-secondary flex gap-2">
                <Sparkles size={14} className="shrink-0 mt-0.5 animate-pulse" />
                <div>
                  <strong className="font-extrabold block mb-0.5">퀴즈 힌트 가이드:</strong>
                  <span className="text-on-surface-variant select-text">{selectedPlayer.hint}</span>
                </div>
              </div>
            </div>

            {/* Bottom action button */}
            <button
              onClick={() => setSelectedPlayer(null)}
              className="tactile-button bg-surface-container hover:bg-surface-container-high text-on-surface font-headline font-black text-xs py-3 w-full rounded-xl border border-outline-variant mt-5 cursor-pointer"
            >
              확인 후 경기장 복귀
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
