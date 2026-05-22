import React, { useState } from 'react';
import { ShopItem } from '../types';
import { Gift, Wallet, BadgePercent, CheckCircle2, ShoppingBag, ShieldCheck } from 'lucide-react';

interface ShopTabProps {
  score: number;
  earnedPoints: number;
  setEarnedPoints: React.Dispatch<React.SetStateAction<number>>;
  shopItems: ShopItem[];
  setShopItems: React.Dispatch<React.SetStateAction<ShopItem[]>>;
}

export default function ShopTab({
  earnedPoints,
  setEarnedPoints,
  shopItems,
  setShopItems
}: ShopTabProps) {
  const [successModal, setSuccessModal] = useState<{ id: string; name: string } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handlePurchase = (item: ShopItem) => {
    if (earnedPoints < item.price) {
      setErrorMessage(`포인트가 부족합니다! 퀴즈를 맞혀 포인트를 더 획득해보세요.\n(필요: ${item.price} pts / 보유: ${earnedPoints} pts)`);
      setTimeout(() => setErrorMessage(''), 4000);
      return;
    }

    if (item.stock <= 0) {
      setErrorMessage('해당 상품은 현재 한정수량 품절 상태입니다!');
      setTimeout(() => setErrorMessage(''), 3000);
      return;
    }

    // Deduct and purchase
    setEarnedPoints((prev) => prev - item.price);
    setShopItems((prev) =>
      prev.map((i) =>
        i.id === item.id
          ? { ...i, stock: i.stock - 1, purchasedCount: i.purchasedCount + 1 }
          : i
      )
    );

    setSuccessModal({ id: item.id, name: item.name });
    setTimeout(() => {
      setSuccessModal(null);
    }, 2500);
  };

  const getCategoryTheme = (cat: 'kit' | 'scarf' | 'souvenir') => {
    switch (cat) {
      case 'kit':
        return 'text-primary bg-primary/10 border-primary/20';
      case 'scarf':
        return 'text-secondary bg-secondary/10 border-secondary/20';
      case 'souvenir':
        return 'text-sky-300 bg-sky-300/10 border-sky-300/20';
    }
  };

  const purchasedItems = shopItems.filter((i) => i.purchasedCount > 0);

  return (
    <div id="shop-tab-container" className="flex flex-col space-y-6 w-full max-w-md mx-auto animate-in fade-in duration-300 py-2 pb-24 relative">
      {/* Title */}
      <div className="text-center space-y-1">
        <h2 className="font-headline font-black text-2xl text-secondary flex items-center justify-center gap-2">
          공식 서포터 숍
        </h2>
        <p className="text-xs text-on-surface-variant font-sans font-medium">
          퀴즈 게임으로 획득한 서포터즈 점수로 모바일 소장품을 교환하고 소장하세요!
        </p>
      </div>

      {/* Point Wallet Card */}
      <div className="bg-gradient-to-r from-primary-container once-from to-surface-container-high rounded-2xl border-2 border-primary/30 p-5 relative overflow-hidden flex items-center justify-between shadow-lg select-none">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 " style={{ fontSize: '120px', opacity: '0.04' }}>🐯</div>
        <div className="space-y-1">
          <span className="text-[10px] text-primary-fixed-dim/70 tracking-widest font-sans font-bold uppercase flex items-center gap-1.5 leading-none">
            <Wallet size={12} className="text-secondary" />
            MY SUPPORTER CASH
          </span>
          <div className="font-headline font-black text-3xl text-on-surface flex items-baseline gap-1.5">
            {earnedPoints}
            <span className="text-xs text-secondary-fixed font-sans font-semibold">PTS</span>
          </div>
        </div>
        <div className="text-right shrink-0 bg-secondary text-background px-3 py-1.5 rounded-lg border-b-2 border-on-secondary-container text-[11px] font-sans font-extrabold shadow-sm">
          💡 퀴즈 1문항당 최대 10pts
        </div>
      </div>

      {/* Error / Alert Toasts */}
      {errorMessage && (
        <div className="bg-error-container border border-error/30 text-on-error-container p-3.5 rounded-xl text-xs font-sans text-left flex items-start gap-2.5 animate-bounce duration-300 shadow-md">
          <BadgePercent size={16} className="shrink-0 text-error mt-0.5" />
          <p className="leading-relaxed whitespace-pre-line">{errorMessage}</p>
        </div>
      )}

      {/* Success buying alerts feedback */}
      {successModal && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-zinc-950 border-2 border-secondary p-4 rounded-xl text-xs font-sans max-w-xs shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300 text-left">
          <CheckCircle2 size={24} className="text-secondary shrink-0" />
          <div>
            <div className="font-extrabold text-on-surface">교환 완료! 🎉</div>
            <div className="text-on-surface-variant font-medium text-[11px] mt-0.5 truncate">{successModal.name}</div>
          </div>
        </div>
      )}

      {/* Virtual Inventory list (Show if purchasedCount is active) */}
      {purchasedItems.length > 0 && (
        <div className="bg-surface-container p-4 rounded-xl border border-outline-variant space-y-3 shadow-md animate-in slide-in-from-bottom-2">
          <h3 className="text-xs font-headline font-extrabold text-secondary flex items-center gap-1.5">
            <ShoppingBag size={14} />
            마이 캐릭터 보관함 ({purchasedItems.reduce((acc, curr) => acc + curr.purchasedCount, 0)}개 소장 중)
          </h3>
          <div className="flex gap-2 overflow-x-auto pb-1.5">
            {purchasedItems.map((item) => (
              <div
                key={`inventory-${item.id}`}
                className="bg-surface-container-low border border-outline-variant rounded-lg p-2 flex items-center gap-2 shrink-0 max-w-sm"
              >
                <div className="w-8 h-8 rounded-full bg-secondary/15 flex items-center justify-center text-lg shrink-0 border border-secondary/20">
                  {item.imageUrl}
                </div>
                <div>
                  <div className="text-[10px] font-sans font-extrabold text-on-surface truncate w-24">
                    {item.name.replace('Ulsan HD FC ', '').replace('Cheoyong Jeonsa official ', '')}
                  </div>
                  <div className="text-[9px] text-green-400 font-sans font-bold flex items-center gap-0.5 mt-0.5">
                    <ShieldCheck size={9} />
                    <span>소장 x{item.purchasedCount}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Shop items grids */}
      <div className="grid grid-cols-2 gap-3 pb-6">
        {shopItems.map((item) => (
          <div
            key={item.id}
            className="bg-surface-container border border-outline-variant rounded-xl p-4 flex flex-col justify-between hover:border-outline duration-150 relative shadow-sm"
          >
            {/* Upper Category badge / stock info */}
            <div className="flex justify-between items-center select-none">
              <span className={`text-[9px] font-sans font-extrabold px-1.5 py-0.5 rounded border uppercase ${getCategoryTheme(item.category)}`}>
                {item.category}
              </span>
              <span className="text-[9px] text-on-surface-variant font-sans font-bold">
                {item.stock > 0 ? `잔여 ${item.stock}개` : '품절 🔴'}
              </span>
            </div>

            {/* Graphic Icon Display box */}
            <div className="my-5 w-full aspect-square bg-surface-container-low border border-outline-variant/50 rounded-lg flex items-center justify-center text-5xl hover:scale-105 duration-200 select-none">
              {item.imageUrl}
            </div>

            {/* Core Details metadata text */}
            <div className="space-y-1 text-left">
              <h4 className="font-sans font-black text-xs text-on-surface leading-tight min-h-8 line-clamp-2">
                {item.name}
              </h4>
              <p className="text-[9px] text-on-surface-variant line-clamp-2 min-h-6 leading-relaxed font-sans">
                {item.description}
              </p>
            </div>

            {/* CTA action trigger price details */}
            <button
              onClick={() => handlePurchase(item)}
              disabled={item.stock <= 0}
              className={`tactile-button mt-4 py-2 w-full rounded-lg text-xs font-sans font-bold flex items-center justify-center gap-1.5 border-b-2 cursor-pointer ${
                item.stock > 0
                  ? 'bg-secondary text-background border-on-secondary-container hover:bg-amber-300'
                  : 'bg-surface-container-high text-on-surface-variant/40 border-outline/10 cursor-not-allowed'
              }`}
            >
              <Gift size={12} />
              <span>{item.price} PTS 교환</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
