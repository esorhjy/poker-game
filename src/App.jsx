import React, { useState, useEffect, useRef } from 'react';

// === 對手資料庫 (賭神宇宙) ===
const OPPONENTS = [
  {
    id: 'hussein',
    name: '海珊',
    title: '慈善撲克王大賽主辦人',
    emoji: '😎',
    themeColor: 'text-red-400',
    borderColor: 'border-red-500',
    winQuote: '年輕人，想跟我鬥？你還早得很呢！'
  },
  {
    id: 'hung',
    name: '洪光',
    title: '台灣賭王',
    emoji: '🚬',
    themeColor: 'text-orange-400',
    borderColor: 'border-orange-500',
    winQuote: '左頌星不在，你這賭俠也不過如此嘛！'
  },
  {
    id: 'chan',
    name: '陳金城',
    title: '新加坡賭魔',
    emoji: '🦊',
    themeColor: 'text-gray-400',
    borderColor: 'border-gray-500',
    winQuote: '年輕人，這副牌是高科技產品，你跟我鬥？'
  }
];

// === 豐富的教育語料庫 ===
const EDUCATIONAL_TIPS = [
  // --- 理財基礎 ---
  "💡 理財小知識：雞蛋不要放在同一個籃子裡，這就是『分散風險』的基本道理。",
  "💡 理財小知識：存錢就像滾雪球，越早開始存，雪球就會滾得越大喔！",
  "💡 理財小知識：學會分清楚『想要』和『需要』，能幫你省下不少無用的開銷。",
  "💡 理財小知識：投資有賺有賠，下注前要先想想：『如果輸了，我還能應付嗎？』",
  "💡 理財小知識：真正的贏家不是贏最多的人，而是能留在牌桌上最久的人。",
  "💡 理財小知識：記帳能讓你發現籌碼都跑到哪裡去了，養成好習慣很重要！",
  "💡 理財小知識：複利被稱為世界第八大奇蹟，讓時間幫你賺錢是最聰明的做法。",
  "💡 理財小知識：預算管理就是先規劃好要花多少，而不是花剩了再存。",
  "💡 理財小知識：信用就像你的名譽，一旦借了籌碼不還，以後就沒人敢借你了。",

  // --- 機率小常識 ---
  "🎲 機率常識：每一局發牌都是獨立的，上一局運氣好不代表下一局也會好。",
  "🎲 機率常識：雖然同花順很強，但出現的機率極低，不要過度依賴大牌喔！",
  "🎲 機率常識：當你手上有四張同花，最後一張湊成同花的機率大約是 20%。",
  "🎲 機率常識：期望值是你決定要不要『跟注』的重要指標，學會計算它吧！",
  "🎲 機率常識：不要因為已經投了很多籌碼就捨不得退场，這叫『沉沒成本陷阱』。",
  "🎲 機率常識：隨機並不等於公平，有時候連輸五次也是正常的統計現象。",
  "🎲 機率常識：賭徒謬誤是種錯覺，別以為連出五次黑桃，下一次就一定會出紅心。",

  // --- 情緒與心態 ---
  "🧠 心態建設：贏不驕、敗不餒。保持冷靜的人，才能在最後做出最正確的判斷。",
  "🧠 心態建設：感到生氣或衝動時，最好先離開座位冷靜一下，這叫『停損情緒』。",
  "🧠 心態建設：遊戲的樂趣在於過程，而不是最後那串數字的增減。",
  "🧠 心態建設：懂得欣賞對手出的好牌，也是一種了不起的體育家精神。",
  "🧠 心態建設：別人的籌碼多不代表他一定會贏，穩定自己的節奏最重要。",
  "🧠 心態建設：失敗是最好的老師，分析一下剛才為什麼會輸，下次會更厲害！",

  // --- 電影金句風格 ---
  "🎬 賭神語錄：我變張 3 出來，是不想讓你輸得太難看。學會謙虛也是種智慧。",
  "🎬 賭俠語錄：開車不喝酒，喝酒不開車。保護生命財產安全也是理財的一環！",
  "🎬 賭術精髓：變一張牌很容易，但要變出自信和勇氣需要長期的練習。",
  "🎬 賭神叮嚀：公海上雖然刺激，但岸上的生活才是真實的，適度遊戲最開心。"
];

// === 1. 音效輔助系統 ===
const playSound = (type) => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'deal') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else if (type === 'allin') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.4);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } else if (type === 'win') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.setValueAtTime(600, ctx.currentTime + 0.15);
      osc.frequency.setValueAtTime(800, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } else if (type === 'magic') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(2000, ctx.currentTime + 0.4);
      osc.frequency.linearRampToValueAtTime(400, ctx.currentTime + 0.8);
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.2);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
      osc.start();
      osc.stop(ctx.currentTime + 0.8);
    }
  } catch (e) { }
};

const ConfettiRain = () => {
  const drops = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDuration: `${1.5 + Math.random() * 2}s`,
    animationDelay: `${Math.random() * 0.5}s`,
    emoji: ['🪙', '🎉', '✨', '💎'][Math.floor(Math.random() * 4)]
  }));

  return (
    <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
      {drops.map(drop => (
        <div key={drop.id} className="absolute -top-10 animate-fall text-2xl sm:text-3xl"
          style={{ left: drop.left, animationDuration: drop.animationDuration, animationDelay: drop.animationDelay }}>
          {drop.emoji}
        </div>
      ))}
    </div>
  );
};

const getDeck = () => {
  const suits = ['♠', '♥', '♦', '♣'];
  const values = [8, 9, 10, 11, 12, 13, 14];
  let deck = [];
  for (let s of suits) {
    for (let v of values) {
      deck.push({
        suit: s,
        value: v,
        display: v <= 10 ? v.toString() : { 11: 'J', 12: 'Q', 13: 'K', 14: 'A' }[v]
      });
    }
  }
  return deck.sort(() => Math.random() - 0.5);
};

const evaluate5Cards = (hand) => {
  if (hand.length < 5) return { score: 0, name: "" };
  let ranks = hand.map(c => c.value).sort((a, b) => b - a);
  let suits = hand.map(c => c.suit);
  let isFlush = suits.every(s => s === suits[0]);
  let isStraight = ranks.every((r, i) => i === 0 || ranks[i - 1] - r === 1);

  let counts = {};
  ranks.forEach(r => counts[r] = (counts[r] || 0) + 1);
  let freq = Object.entries(counts).map(([r, c]) => ({ rank: parseInt(r), count: c }));
  freq.sort((a, b) => b.count - a.count || b.rank - a.rank);

  let type = 1;
  let name = "散牌 (High Card)";

  if (isStraight && isFlush) { type = 9; name = "同花順 (Straight Flush)"; }
  else if (freq[0].count === 4) { type = 8; name = "鐵支 (Four of a Kind)"; }
  else if (freq[0].count === 3 && freq.length > 1 && freq[1].count === 2) { type = 7; name = "葫蘆 (Full House)"; }
  else if (isFlush) { type = 6; name = "同花 (Flush)"; }
  else if (isStraight) { type = 5; name = "順子 (Straight)"; }
  else if (freq[0].count === 3) { type = 4; name = "三條 (Three of a Kind)"; }
  else if (freq[0].count === 2 && freq.length > 1 && freq[1].count === 2) { type = 3; name = "兩對 (Two Pair)"; }
  else if (freq[0].count === 2) { type = 2; name = "一對 (One Pair)"; }

  let score = type * 10000000000;
  freq.forEach((f, i) => { score += f.rank * Math.pow(100, 4 - i); });
  return { type, name, score };
};

const Card = ({ card, isPlayer, onClick, isSelectable, isXRayed }) => {
  if (!card) return null;
  const isHidden = card.hidden && !isPlayer && !isXRayed;
  const clickHandler = () => { if (isSelectable && onClick) onClick(); };

  let cardClasses = `w-16 h-24 sm:w-20 sm:h-28 rounded-lg shadow-xl border-2 flex flex-col justify-between p-2 relative animate-deal transition-transform duration-300 `;

  if (isSelectable) cardClasses += ' cursor-pointer hover:scale-110 ring-4 ring-purple-500 animate-pulse bg-purple-100 border-purple-400 ';
  else if (isXRayed) cardClasses += ' border-cyan-400 bg-cyan-50 shadow-[0_0_15px_rgba(34,211,238,0.8)] ';
  else cardClasses += ' border-gray-300 bg-white ';

  if (isHidden) {
    return (
      <div className="w-16 h-24 sm:w-20 sm:h-28 rounded-lg shadow-xl border-2 border-white bg-blue-900 flex items-center justify-center relative overflow-hidden animate-deal">
        <div className="absolute inset-2 border-2 border-blue-500 opacity-50 border-dashed"></div>
        <div className="text-blue-500 opacity-30 rotate-45 text-4xl">♠</div>
      </div>
    );
  }

  const isRed = card.suit === '♥' || card.suit === '♦';
  return (
    <div className={cardClasses} onClick={clickHandler}>
      <span className={`text-sm sm:text-base font-bold ${isRed ? 'text-red-600' : 'text-black'}`}>{card.suit}{card.display}</span>
      <span className={`text-2xl sm:text-3xl self-center ${isRed ? 'text-red-600' : 'text-black'}`}>{card.suit}</span>
      <span className={`text-sm sm:text-base font-bold rotate-180 ${isRed ? 'text-red-600' : 'text-black'}`}>{card.suit}{card.display}</span>

      {isPlayer && card.hidden && !isSelectable && (
        <div className="absolute inset-0 bg-blue-200/20 flex flex-col items-center justify-center rounded-lg pointer-events-none">
          <span className="text-[10px] text-blue-900 bg-white/70 px-1 rounded font-bold opacity-80 absolute bottom-1 right-1">你的底牌</span>
        </div>
      )}
      {isXRayed && (
        <div className="absolute inset-0 bg-cyan-300/20 flex flex-col items-center justify-center rounded-lg pointer-events-none">
          <span className="text-[10px] text-cyan-900 bg-cyan-200/90 px-1 rounded font-bold opacity-90 absolute bottom-1 right-1">透視眼看穿</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  // === 狀態宣告 ===
  const [phase, setPhase] = useState('MENU');
  const [stage, setStage] = useState(0);
  const [round, setRound] = useState(1);
  const [playerChips, setPlayerChips] = useState(10000);
  const [cpuChips, setCpuChips] = useState(10000);
  const [pot, setPot] = useState(0);

  const [playerHand, setPlayerHand] = useState([]);
  const [cpuHand, setCpuHand] = useState([]);
  const [message, setMessage] = useState('');

  const [lastBet, setLastBet] = useState(0);
  const [isAllIn, setIsAllIn] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);

  const currentOpponent = OPPONENTS[stage] || OPPONENTS[0];
  const [cpuEmotion, setCpuEmotion] = useState(currentOpponent.emoji);
  const [currentTip, setCurrentTip] = useState('');

  const [xRayUsed, setXRayUsed] = useState(false);
  const [rubUsed, setRubUsed] = useState(false);
  const [isXRayActive, setIsXRayActive] = useState(false);
  const [isRubbing, setIsRubbing] = useState(false);
  const [isRoundResolved, setIsRoundResolved] = useState(false);

  const deckRef = useRef([]);
  const stateRef = useRef({ playerChips, cpuChips, pot, playerHand, cpuHand, lastBet, isAllIn, round, stage });
  const actionLockRef = useRef(false);

  useEffect(() => {
    stateRef.current = { playerChips, cpuChips, pot, playerHand, cpuHand, lastBet, isAllIn, round, stage };
  });

  useEffect(() => {
    if (phase === 'PLAYER_TURN' || phase === 'PRE_SHOWDOWN_MAGIC') {
      actionLockRef.current = false;
    }
  }, [phase]);

  const triggerShake = () => {
    setIsShaking(true);
    playSound('allin');
    setTimeout(() => setIsShaking(false), 600);
  };

  const canUseMagic = phase === 'PLAYER_TURN' || phase === 'PRE_SHOWDOWN_MAGIC';

  const activateXRay = () => {
    if (xRayUsed || !canUseMagic || actionLockRef.current) return;
    playSound('magic');
    setXRayUsed(true);
    setIsXRayActive(true);
    setMessage('👁️ 獨眼龍發功！看穿了對手的底牌！');
    setCpuEmotion('😰');
  };

  const executeRubCard = (cardIndex) => {
    playSound('magic');
    setIsRubbing(false);
    setRubUsed(true);

    const { playerHand } = stateRef.current;
    let bestCard = null;
    let bestScore = -1;
    let bestDeckIndex = -1;

    deckRef.current.forEach((testCard, index) => {
      const testHand = [...playerHand];
      testHand[cardIndex] = testCard;

      const ranks = testHand.map(c => c.value);
      const suits = testHand.map(c => c.suit);
      const counts = {}; ranks.forEach(r => counts[r] = (counts[r] || 0) + 1);
      const freq = Object.values(counts);
      const pairs = freq.filter(c => c === 2).length;
      const threes = freq.filter(c => c === 3).length;
      const fours = freq.filter(c => c === 4).length;
      const suitCounts = {}; suits.forEach(s => suitCounts[s] = (suitCounts[s] || 0) + 1);
      const maxSuitCount = Math.max(...Object.values(suitCounts));

      let score = 0;
      if (fours > 0) score += 80000;
      else if (threes > 0 && pairs > 0) score += 70000;
      else if (maxSuitCount >= 5) score += 60000;
      else if (maxSuitCount === 4) score += 5000;
      else if (threes > 0) score += 4000;
      else if (pairs >= 2) score += 3000;
      else if (pairs === 1) score += 2000;
      score += testCard.value;

      if (score > bestScore) {
        bestScore = score;
        bestCard = testCard;
        bestDeckIndex = index;
      }
    });

    if (bestCard) {
      deckRef.current.splice(bestDeckIndex, 1);
      const newHand = [...playerHand];
      if (newHand[cardIndex].hidden) bestCard.hidden = true;
      newHand[cardIndex] = bestCard;
      setPlayerHand(newHand);
      setMessage('🫲 賭聖發功！一陣白煙過後，卡牌變換了！');
    }
  };

  // 遊戲主循環
  useEffect(() => {
    let timer;
    const opp = OPPONENTS[stateRef.current.stage] || OPPONENTS[0];

    if (phase === 'INIT_ROUND') {
      deckRef.current = getDeck();
      const pCard1 = { ...deckRef.current.pop(), hidden: true };
      const pCard2 = deckRef.current.pop();
      const cCard1 = { ...deckRef.current.pop(), hidden: true };
      const cCard2 = deckRef.current.pop();

      setPlayerHand([pCard1, pCard2]);
      setCpuHand([cCard1, cCard2]);

      setPlayerChips(c => c - 100);
      setCpuChips(c => c - 100);
      setPot(200);
      setLastBet(0);
      setIsAllIn(false);
      setIsXRayActive(false);
      setIsRubbing(false);
      setIsRoundResolved(false);
      setCpuEmotion(opp.emoji);
      playSound('deal');

      setMessage(`第 ${stateRef.current.round} 回合開始，雙方下底注 100 枚籌碼。`);

      timer = setTimeout(() => {
        setPhase('PLAYER_TURN');
        setMessage('輪到 賭俠 行動...');
      }, 2000);
    }
    else if (phase === 'CPU_THINKING') {
      timer = setTimeout(() => {
        const { isAllIn, lastBet, cpuHand, cpuChips, playerChips, stage } = stateRef.current;
        const oppAI = OPPONENTS[stage] || OPPONENTS[0];

        const analyzeHand = (hand) => {
          const ranks = hand.map(c => c.value);
          const suits = hand.map(c => c.suit);
          const counts = {}; ranks.forEach(r => counts[r] = (counts[r] || 0) + 1);
          const freq = Object.values(counts);
          const pairs = freq.filter(c => c === 2).length;
          const threes = freq.filter(c => c === 3).length;
          const fours = freq.filter(c => c === 4).length;
          const suitCounts = {}; suits.forEach(s => suitCounts[s] = (suitCounts[s] || 0) + 1);
          const maxSuitCount = Math.max(...Object.values(suitCounts));
          let isStraight = ranks.length >= 5 && ranks.every((r, i) => i === 0 || ranks[i - 1] - r === 1);
          if (fours > 0 || (threes > 0 && pairs > 0) || isStraight || maxSuitCount === 5) return 5;
          if (maxSuitCount === 4 && hand.length < 5) return 4;
          if (threes > 0) return 3;
          if (pairs >= 2) return 2;
          if (pairs === 1) return 1;
          return 0;
        };

        const strength = analyzeHand(cpuHand);
        let action = 'check';

        if (oppAI.id === 'hussein') {
          if (isAllIn) {
            if (strength >= 1 || Math.random() > 0.3) action = 'call';
            else action = 'fold';
          } else if (lastBet > 0) {
            if (strength >= 3 && cpuChips > lastBet + 1000) action = 'raise';
            else if (strength >= 1 || Math.random() > 0.3) action = 'call';
            else action = 'fold';
          } else {
            if (strength >= 2 && cpuChips > 1000) action = 'raise';
            else if (strength === 1 && Math.random() > 0.3) action = 'raise';
            else action = 'check';
          }
        }
        else if (oppAI.id === 'hung') {
          if (isAllIn) {
            if (strength >= 0 || Math.random() > 0.05) action = 'call';
            else action = 'fold';
          } else if (lastBet > 0) {
            if (strength >= 1 || Math.random() > 0.4) action = 'raise';
            else action = 'call';
          } else {
            if (Math.random() > 0.4) action = 'raise';
            else action = 'check';
          }
        }
        else if (oppAI.id === 'chan') {
          if (isAllIn) {
            if (strength >= 2 || (strength >= 1 && Math.random() > 0.3)) action = 'call';
            else action = 'fold';
          } else if (lastBet > 0) {
            if (strength >= 4) action = 'raise';
            else if (strength >= 1 || Math.random() > 0.2) action = 'call';
            else action = 'fold';
          } else {
            if (strength >= 3) action = 'raise';
            else action = 'check';
          }
        }

        if (lastBet > 0 && cpuChips <= lastBet) {
          if (action === 'raise' || action === 'allin') action = 'call';
        }
        if (action === 'raise' && (cpuChips <= lastBet + 1000 || playerChips <= lastBet + 1000)) {
          action = 'allin';
        }

        if (action === 'fold') {
          setCpuEmotion('😰');
          setMessage(`${oppAI.name}放棄了：『算你狠，我不跟。』`);
          setTimeout(() => setPhase('END_ROUND_PLAYER_WIN'), 2000);
        }
        else if (action === 'call' || action === 'check') {
          setCpuEmotion('😐');
          const matchAmount = Math.min(lastBet, cpuChips);
          const uncalled = lastBet - matchAmount;
          setCpuChips(c => c - matchAmount);
          if (uncalled > 0) setPlayerChips(c => c + uncalled);
          setPot(p => p + matchAmount - uncalled);
          setLastBet(0);
          if (matchAmount > 0 && cpuChips === matchAmount) setIsAllIn(true);
          setMessage(lastBet > 0 ? (uncalled > 0 ? `${oppAI.name}：『我籌碼不夠，全押跟進！』` : `${oppAI.name}點點頭：『我跟！』`) : `${oppAI.name}敲桌：『讓牌。』`);
          setTimeout(() => setPhase('DEALING'), 2000);
        }
        else if (action === 'raise') {
          setCpuEmotion('😏');
          const matchAmount = lastBet;
          const raiseAmount = 1000;
          const totalPay = Math.min(matchAmount + raiseAmount, cpuChips);
          setCpuChips(c => c - totalPay);
          setPot(p => p + totalPay);
          setLastBet(totalPay - matchAmount);
          setMessage(lastBet > 0 ? `${oppAI.name}冷笑：『想唬我？我反大你 ${totalPay - matchAmount} 枚籌碼！』` : `${oppAI.name}丟出籌碼：『我加註 1000 枚籌碼！』`);
          setTimeout(() => setPhase('PLAYER_TURN'), 2500);
        }
        else if (action === 'allin') {
          setCpuEmotion('😡');
          triggerShake();
          const totalPay = cpuChips;
          setCpuChips(0);
          setPot(p => p + totalPay);
          setLastBet(Math.max(0, totalPay - lastBet));
          setIsAllIn(true);
          setMessage(`${oppAI.name}眼神銳利：『想玩？我跟你梭哈！』`);
          setTimeout(() => setPhase('PLAYER_TURN'), 2500);
        }
      }, 1500);
    }
    else if (phase === 'DEALING') {
      const { playerHand, playerChips, cpuChips } = stateRef.current;
      if (playerHand.length >= 5) {
        if (!xRayUsed || !rubUsed) {
          setPhase('PRE_SHOWDOWN_MAGIC');
          setMessage('雙方底牌即將揭曉！是否要在最後一刻發功？');
        } else {
          setPhase('SHOWDOWN');
        }
        return;
      }
      setMessage('發下一張牌...');
      timer = setTimeout(() => {
        const nextP = deckRef.current.pop();
        const nextC = deckRef.current.pop();
        setPlayerHand(h => [...h, nextP]);
        setCpuHand(h => [...h, nextC]);
        setLastBet(0);
        setIsAllIn(false);
        playSound('deal');
        if (playerChips === 0 || cpuChips === 0) setPhase('DEALING_ALL_IN_LOOP');
        else {
          setPhase('PLAYER_TURN');
          setMessage('輪到 賭俠 行動...');
        }
      }, 1000);
    }
    else if (phase === 'DEALING_ALL_IN_LOOP') {
      setPhase('DEALING');
    }
    else if (phase === 'SHOWDOWN') {
      setCpuHand(h => {
        const newH = [...h];
        newH[0] = { ...newH[0], hidden: false };
        return newH;
      });
      setMessage('開牌！');
      timer = setTimeout(() => {
        const { playerHand, cpuHand, pot } = stateRef.current;
        const pEval = evaluate5Cards(playerHand);
        const cEval = evaluate5Cards(cpuHand);
        const curOpp = OPPONENTS[stateRef.current.stage] || OPPONENTS[0];

        if (pEval.score > cEval.score) {
          setMessage(`賭俠的【${pEval.name}】 贏了 ${curOpp.name}的【${cEval.name}】！`);
          setPlayerChips(c => c + pot);
          setCpuEmotion('😭');
          playSound('win');
          setIsCelebrating(true);
        } else if (cEval.score > pEval.score) {
          setMessage(`${curOpp.name}的【${cEval.name}】 贏了 賭俠的【${pEval.name}】！`);
          setCpuChips(c => c + pot);
          setCpuEmotion('😂');
        } else {
          setMessage(`雙方都是【${pEval.name}】，平手！`);
          setPlayerChips(c => c + Math.floor(pot / 2));
          setCpuChips(c => c + Math.ceil(pot / 2));
          setCpuEmotion('😳');
        }
        setPot(0);

        // 【重點更新】：隨機挑選豐富的理財小知識
        setCurrentTip(EDUCATIONAL_TIPS[Math.floor(Math.random() * EDUCATIONAL_TIPS.length)]);
        setIsRoundResolved(true);
      }, 1500);
    }
    else if (phase === 'END_ROUND_PLAYER_WIN') {
      const { pot } = stateRef.current;
      setPlayerChips(c => c + pot);
      setPot(0);
      playSound('win');
      setIsCelebrating(true);

      // 【重點更新】：對方蓋牌後也會隨機顯示知識
      setCurrentTip(EDUCATIONAL_TIPS[Math.floor(Math.random() * EDUCATIONAL_TIPS.length)]);
      timer = setTimeout(() => {
        setIsRoundResolved(true);
      }, 1000);
    }
    else if (phase === 'END_ROUND') {
      const { round, playerChips, cpuChips } = stateRef.current;
      if (round >= 5 || playerChips <= 0 || cpuChips <= 0) {
        if (playerChips > cpuChips) {
          if (stateRef.current.stage < OPPONENTS.length - 1) {
            setPhase('STAGE_CLEAR');
          } else {
            setPhase('CAMPAIGN_WIN');
          }
        } else {
          setPhase('GAME_OVER_LOSE');
        }
      } else {
        setRound(r => r + 1);
        setPhase('INIT_ROUND');
      }
    }
    return () => clearTimeout(timer);
  }, [phase]);

  // 操作處理
  const handleProceedToNext = () => {
    setIsRoundResolved(false);
    setIsCelebrating(false);
    setPhase('END_ROUND');
  };

  const handlePlayerAction = (type) => {
    if (phase !== 'PLAYER_TURN' || actionLockRef.current) return;
    actionLockRef.current = true;
    let betAmount = 0;
    const currentLastBet = stateRef.current.lastBet;
    if (type === 'fold') {
      setMessage('賭俠 選擇不跟，蓋牌。');
      setCpuChips(c => c + pot);
      setPot(0);
      setIsRoundResolved(true);
      setPhase('END_ROUND');
      return;
    }
    if (type === 'check') {
      if (currentLastBet > 0) {
        const matchAmt = Math.min(currentLastBet, playerChips);
        const uncalled = currentLastBet - matchAmt;
        setPlayerChips(c => c - matchAmt);
        if (uncalled > 0) setCpuChips(c => c + uncalled);
        setPot(p => p + matchAmt - uncalled);
        setMessage(uncalled > 0 ? `賭俠 籌碼不足，全押跟進 ${matchAmt} 枚籌碼！` : `賭俠 選擇跟進 ${matchAmt} 枚籌碼。`);
        setLastBet(0);
        if (matchAmt === playerChips) setIsAllIn(true);
        setPhase('DEALING');
        return;
      } else {
        setMessage('賭俠 敲敲桌子，選擇讓牌。');
        setPhase('CPU_THINKING');
      }
    }
    else if (type === 'raise') {
      const matchAmt = currentLastBet;
      const raiseAmount = 1000;
      betAmount = Math.min(matchAmt + raiseAmount, playerChips);
      setPlayerChips(c => c - betAmount);
      setPot(p => p + betAmount);
      const newLastBet = betAmount - matchAmt;
      setLastBet(newLastBet);
      if (betAmount === playerChips) {
        setIsAllIn(true);
        triggerShake();
      }
      setMessage(currentLastBet > 0 ? `賭俠 跟進並反加註 ${newLastBet} 枚籌碼！` : `賭俠 丟出籌碼，加註 1000 枚籌碼！`);
      setPhase('CPU_THINKING');
    }
    else if (type === 'allin') {
      triggerShake();
      if (playerChips <= currentLastBet) {
        const matchAmt = playerChips;
        const uncalled = currentLastBet - matchAmt;
        setPlayerChips(0);
        if (uncalled > 0) setCpuChips(c => c + uncalled);
        setPot(p => p + matchAmt - uncalled);
        setLastBet(0);
        setIsAllIn(true);
        setMessage('賭俠 推開剩餘籌碼：『我跟你拼了！』');
        setPhase('DEALING');
      } else {
        betAmount = playerChips;
        setPlayerChips(0);
        setPot(p => p + betAmount);
        setLastBet(betAmount - currentLastBet);
        setIsAllIn(true);
        setMessage('賭俠 霸氣推開所有籌碼：『梭哈！』');
        setPhase('CPU_THINKING');
      }
    }
  };

  const nextOpponent = OPPONENTS[stage + 1];

  return (
    <div className="min-h-screen bg-zinc-900 text-white font-sans flex flex-col items-center justify-center p-4">
      <style>{`
                @keyframes deal {
                    0% { transform: translateY(-50px) scale(0.5); opacity: 0; }
                    100% { transform: translateY(0) scale(1); opacity: 1; }
                }
                .animate-deal { animation: deal 0.3s ease-out forwards; }
                @keyframes fall {
                    0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
                    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
                }
                .animate-fall { animation: fall 2.5s linear forwards; }
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-10px) rotate(-2deg); }
                    75% { transform: translateX(10px) rotate(2deg); }
                }
                .animate-shake { animation: shake 0.4s ease-in-out infinite; }
            `}</style>

      <div className={`max-w-4xl w-full bg-green-800 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden border-4 border-yellow-700 relative ${isShaking ? 'animate-shake' : ''}`}>
        {isCelebrating && <ConfettiRain />}

        <div className="bg-green-950 py-3 text-center border-b-4 border-yellow-700 relative">
          <h1 className="text-2xl sm:text-3xl font-bold text-yellow-500 tracking-widest drop-shadow-md">慈善撲克王錦標賽</h1>
          {phase !== 'MENU' && phase !== 'CAMPAIGN_WIN' && phase !== 'GAME_OVER_LOSE' && phase !== 'STAGE_CLEAR' && (
            <p className="text-sm font-bold text-green-400 mt-1">第 {stage + 1} 戰 - 回合 {round} / 5</p>
          )}
        </div>

        {phase === 'MENU' ? (
          <div className="flex flex-col items-center justify-center min-h-[500px] py-12 px-4 sm:px-8 space-y-6 sm:space-y-8 text-center bg-gradient-to-b from-green-800 to-green-900">
            <h2 className="text-6xl sm:text-7xl font-black text-yellow-500 drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)] tracking-widest mb-4">賭神</h2>
            <div className="text-base sm:text-lg text-gray-200 max-w-xl text-left bg-black/50 p-6 rounded-xl border border-yellow-600/50 shadow-inner">
              <p className="mb-3 text-yellow-400 font-bold">【錦標賽規則說明】</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>挑戰三位傳奇對手：<span className="text-red-400">海珊</span> ➔ <span className="text-orange-400">洪光</span> ➔ <span className="text-gray-400">陳金城</span>。</li>
                <li>每個關卡 5 回合，籌碼 10,000 枚。</li>
                <li><strong>✨ 特異功能 (每關限用1次) ✨</strong><br />
                  👁️ <strong>透視眼</strong>：看穿對手底牌。<br />
                  🫲 <strong>搓牌</strong>：把自己的牌變好牌！
                </li>
              </ul>
            </div>
            <button onClick={() => { setStage(0); setRound(1); setPlayerChips(10000); setCpuChips(10000); setXRayUsed(false); setRubUsed(false); setPhase('INIT_ROUND'); }} className="px-10 sm:px-12 py-3 sm:py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black font-black rounded-full text-xl sm:text-2xl transition transform hover:scale-105 shadow-[0_0_30px_rgba(202,138,4,0.6)]">展開錦標賽</button>
          </div>
        ) : phase === 'STAGE_CLEAR' ? (
          <div className="flex flex-col items-center justify-center min-h-[500px] py-12 px-4 sm:px-8 space-y-6 text-center bg-black/80">
            <ConfettiRain />
            <h2 className="text-4xl sm:text-5xl font-bold text-green-400 mb-2 z-10">晉級成功！</h2>
            <div className="text-xl text-white bg-green-900/50 p-6 rounded-2xl border border-yellow-600/50 z-10">
              <p>你成功擊敗了 {currentOpponent.title} 【{currentOpponent.name}】！</p>
            </div>
            {nextOpponent && (
              <div className="mt-8 z-10">
                <p className="text-gray-400 mb-2">下一位挑戰者：</p>
                <p className={`text-4xl font-black ${nextOpponent.themeColor} animate-pulse`}>
                  {nextOpponent.emoji} {nextOpponent.title} {nextOpponent.name}
                </p>
              </div>
            )}
            <button onClick={() => { setStage(s => s + 1); setRound(1); setPlayerChips(10000); setCpuChips(10000); setXRayUsed(false); setRubUsed(false); setPhase('INIT_ROUND'); }} className="mt-8 px-8 py-3 bg-yellow-600 hover:bg-yellow-500 text-black font-bold rounded-xl text-xl transition shadow-lg z-10">迎戰下一位對手</button>
          </div>
        ) : phase === 'CAMPAIGN_WIN' ? (
          <div className="flex flex-col items-center justify-center min-h-[500px] py-12 px-4 sm:px-8 space-y-6 text-center bg-black/90">
            <ConfettiRain />
            <h2 className="text-5xl sm:text-6xl font-black text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.8)] z-10 mb-4 animate-pulse">👑 賭神傳人 👑</h2>
            <p className="text-2xl text-white z-10">恭喜！你擊敗了所有傳奇對手，稱霸了賭神宇宙！</p>
            <button onClick={() => setPhase('MENU')} className="mt-8 px-10 py-4 bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-black rounded-full text-2xl transition shadow-lg z-10">返回首頁</button>
          </div>
        ) : phase === 'GAME_OVER_LOSE' ? (
          <div className="flex flex-col items-center justify-center min-h-[500px] py-12 px-4 sm:px-8 space-y-6 text-center bg-black/90">
            <h2 className="text-5xl font-bold text-red-500 mb-2 z-10">淘汰出局</h2>
            <p className="text-2xl text-gray-300 z-10">你的籌碼輸光了，大賽之旅到此為止...</p>
            <div className={`mt-6 p-6 border-2 ${currentOpponent.borderColor} bg-black/50 rounded-xl z-10 max-w-md`}>
              <div className="text-5xl mb-2">{currentOpponent.emoji}</div>
              <p className={`text-xl font-bold ${currentOpponent.themeColor}`}>「{currentOpponent.winQuote}」</p>
            </div>
            <div className="bg-yellow-900/80 border-2 border-yellow-500 p-4 rounded-xl max-w-lg mt-4 z-10 shadow-lg"><p className="text-yellow-200 text-sm font-bold">{currentTip || EDUCATIONAL_TIPS[0]}</p></div>
            <button onClick={() => setPhase('MENU')} className="mt-6 px-8 py-3 bg-gray-600 hover:bg-gray-500 text-white font-bold rounded-xl text-xl transition shadow-lg z-10">重新報名錦標賽</button>
          </div>
        ) : (
          <div className="flex flex-col h-[550px] sm:h-[600px] justify-between p-4 sm:p-8 bg-pattern relative">
            <div className="absolute inset-0 bg-green-800 opacity-90 mix-blend-multiply pointer-events-none"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,#000_150%)] pointer-events-none"></div>

            <div className="flex justify-between items-start relative z-10">
              <div className={`flex flex-col bg-black/50 p-3 rounded-xl border-2 ${currentOpponent.borderColor} shadow-lg relative`}>
                <div className={`absolute -top-6 -right-4 bg-white rounded-full w-12 h-12 flex items-center justify-center text-3xl shadow-lg border-2 ${currentOpponent.borderColor} transition-transform hover:scale-110`}>{cpuEmotion}</div>
                <span className={`text-xl font-bold ${currentOpponent.themeColor} pr-4`}>{currentOpponent.name}</span>
                <span className="text-yellow-400 font-mono text-xl mt-1">🪙 {cpuChips}</span>
              </div>
              <div className="flex gap-1 sm:gap-2 pl-4">
                {cpuHand.map((card, i) => (
                  <Card key={i} card={card} isPlayer={false} isXRayed={i === 0 && (isXRayActive || isRoundResolved)} />
                ))}
              </div>
            </div>

            <div className="text-center relative z-10 flex flex-col items-center">
              <div className="bg-black/60 px-10 py-4 rounded-full border-2 border-yellow-600/50 mb-4 shadow-[0_0_20px_rgba(0,0,0,0.5)] transform transition-transform duration-300 hover:scale-105">
                <p className="text-gray-400 text-sm mb-1 tracking-widest font-bold">總籌碼池 POT</p>
                <p className="text-4xl sm:text-5xl font-black text-yellow-500">🪙 {pot}</p>
              </div>
              <div className="h-16 flex items-center justify-center w-full max-w-xl">
                {isRoundResolved && currentTip ? (
                  <div className="bg-yellow-900/90 border border-yellow-400 px-6 py-2 rounded-xl shadow-lg w-full animate-deal"><p className="text-xs sm:text-sm font-bold text-yellow-200">{currentTip}</p></div>
                ) : (
                  <p className="text-lg sm:text-xl font-bold text-white bg-blue-900/80 px-8 py-3 rounded-xl shadow-lg border border-blue-500/30">{isRubbing ? '✨ 請點選下方一張你的牌進行搓牌！ ✨' : message}</p>
                )}
              </div>
            </div>

            <div className="flex justify-between items-end relative z-10">
              <div className="flex gap-1 sm:gap-2 pr-4">
                {playerHand.map((card, i) => (
                  <Card key={i} card={card} isPlayer={true} isSelectable={isRubbing} onClick={() => executeRubCard(i)} />
                ))}
              </div>
              <div className="flex flex-col text-right bg-black/50 p-3 rounded-xl border border-black/50 shadow-lg relative">
                <div className="absolute -top-6 -left-4 bg-white rounded-full w-12 h-12 flex items-center justify-center text-3xl shadow-lg border-2 border-blue-500">👨💼</div>
                <span className="text-xl font-bold text-blue-300 pl-4">賭俠 (你)</span>
                <span className="text-yellow-400 font-mono text-xl mt-1">🪙 {playerChips}</span>
              </div>
            </div>
          </div>
        )}

        {phase !== 'MENU' && phase !== 'STAGE_CLEAR' && phase !== 'CAMPAIGN_WIN' && phase !== 'GAME_OVER_LOSE' && (
          <div className="bg-zinc-900 p-4 sm:p-6 flex flex-col items-center gap-3 border-t-4 border-yellow-700 relative z-20">
            {isRoundResolved ? (
              <div className="flex flex-wrap justify-center w-full animate-deal">
                <button onClick={handleProceedToNext} className="px-12 py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black font-black rounded-full text-xl sm:text-2xl transition transform hover:scale-105 shadow-[0_0_30px_rgba(202,138,4,0.6)] border-2 border-yellow-300">確認並進入下一回合 ➔</button>
              </div>
            ) : (
              <>
                {canUseMagic && (
                  <div className="flex gap-4 w-full max-w-lg mb-2">
                    <button onClick={activateXRay} disabled={xRayUsed || isRubbing} className={`flex-1 py-2 rounded-lg font-bold text-sm sm:text-base border-2 transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)] ${xRayUsed ? 'bg-gray-700 border-gray-600 text-gray-500 cursor-not-allowed' : 'bg-cyan-900 border-cyan-400 text-cyan-300 hover:bg-cyan-800 hover:scale-105'}`}>👁️ 獨眼龍透視眼</button>
                    {isRubbing ? <button onClick={() => setIsRubbing(false)} className="flex-1 py-2 rounded-lg font-bold text-sm sm:text-base border-2 bg-gray-700 border-gray-400 text-white hover:bg-gray-600">❌ 取消搓牌</button> : <button onClick={() => setIsRubbing(true)} disabled={rubUsed} className={`flex-1 py-2 rounded-lg font-bold text-sm sm:text-base border-2 transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)] ${rubUsed ? 'bg-gray-700 border-gray-600 text-gray-500 cursor-not-allowed' : 'bg-purple-900 border-purple-400 text-purple-300 hover:bg-purple-800 hover:scale-105'}`}>🫲 賭聖搓牌術</button>}
                  </div>
                )}
                {phase === 'PRE_SHOWDOWN_MAGIC' ? (
                  <button onClick={() => { actionLockRef.current = true; setPhase('SHOWDOWN'); }} className="px-10 py-3 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 disabled:opacity-40 rounded-xl font-bold text-white text-xl transition border-2 border-green-300 animate-pulse">👉 直接開牌</button>
                ) : (
                  phase === 'PLAYER_TURN' && (
                    <div className="flex flex-wrap justify-center w-full gap-2 sm:gap-4">
                      <button disabled={isRubbing} onClick={() => handlePlayerAction('fold')} className="flex-1 sm:flex-none px-4 sm:px-8 py-3 bg-red-800 hover:bg-red-700 disabled:opacity-40 rounded-xl font-bold text-white text-base sm:text-lg shadow-lg">不跟 (停損)</button>
                      <button disabled={isRubbing} onClick={() => handlePlayerAction('check')} className="flex-1 sm:flex-none px-4 sm:px-8 py-3 bg-blue-800 hover:bg-blue-700 disabled:opacity-40 rounded-xl font-bold text-white text-base sm:text-lg shadow-lg">{lastBet > 0 ? `跟進 ${lastBet}` : '讓牌'}</button>
                      <button disabled={playerChips <= lastBet || isRubbing} onClick={() => handlePlayerAction('raise')} className="flex-1 sm:flex-none px-4 sm:px-8 py-3 bg-yellow-600 hover:bg-yellow-500 disabled:opacity-40 rounded-xl font-bold text-black text-base sm:text-lg shadow-lg">{lastBet > 0 ? '反加註' : '加註 1000'}</button>
                      <button disabled={playerChips === 0 || isRubbing} onClick={() => handlePlayerAction('allin')} className="flex-1 sm:flex-none px-4 sm:px-8 py-3 bg-purple-800 hover:bg-purple-700 disabled:opacity-40 rounded-xl font-bold text-white text-base sm:text-lg shadow-lg border border-purple-500">梭哈！</button>
                    </div>
                  )
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
