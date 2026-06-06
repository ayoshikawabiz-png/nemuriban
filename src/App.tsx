import React, { useState } from 'react';

export default function App() {
  const [selectedTime, setSelectedTime] = useState(20);
  const [sensitivity, setSensitivity] = useState(50);
  const presets = [5, 10, 15, 20, 30, 45, 60];

  const getSensitivityLabel = (value: number) => {
    if (value < 33) return '低';
    if (value < 66) return '中（おすすめ）';
    return '高';
  };

  return (
    <div className="min-h-screen bg-[#080B14] text-slate-200 p-4 md:p-8 flex flex-col items-center font-sans selection:bg-sky-500/30">
      
      {/* ヘッダー部分 */}
      <div className="text-center mb-8 mt-6">
        <div className="text-5xl mb-3 drop-shadow-lg">🌙</div>
        <h1 className="text-2xl font-bold tracking-widest text-white mb-2">昼寝防止アラーム</h1>
        <p className="text-slate-400 text-sm font-medium">タイマー中に動くとアラームが鳴ります</p>
      </div>

      <div className="w-full max-w-md flex flex-col gap-5 pb-10">
        
        {/* タイマー時間設定 */}
        <div className="bg-[#12182B] border border-slate-800/80 rounded-2xl p-6 shadow-xl">
          <h2 className="text-sky-400 text-sm font-bold tracking-wide mb-4">タイマー時間</h2>
          
          <div className="grid grid-cols-4 gap-3 mb-8">
            {presets.map(time => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                  selectedTime === time
                    ? 'bg-sky-400 text-slate-900 shadow-[0_0_20px_rgba(56,189,248,0.4)]'
                    : 'bg-[#1A233A] text-slate-300 hover:bg-[#222E4A]'
                }`}
              >
                {time}分
              </button>
            ))}
          </div>

          <div className="flex justify-between items-end mb-3">
            <span className="text-sm text-slate-400 font-medium">カスタム</span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black text-white">{selectedTime}</span>
              <span className="text-sm text-slate-400 font-medium">分</span>
            </div>
          </div>
          
          <input
            type="range"
            min="1"
            max="90"
            value={selectedTime}
            onChange={(e) => setSelectedTime(Number(e.target.value))}
            className="w-full h-2 bg-[#1A233A] rounded-lg appearance-none cursor-pointer accent-sky-400"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-3 font-medium">
            <span>1分</span>
            <span>90分</span>
          </div>
        </div>

        {/* センサー感度設定 */}
        <div className="bg-[#12182B] border border-slate-800/80 rounded-2xl p-6 shadow-xl">
          <div className="flex justify-between items-end mb-5">
            <h2 className="text-sky-400 text-sm font-bold tracking-wide">センサー感度</h2>
            <span className="text-sm text-slate-300 font-medium">
              {getSensitivityLabel(sensitivity)}
            </span>
          </div>
          
          <input
            type="range"
            min="0"
            max="100"
            value={sensitivity}
            onChange={(e) => setSensitivity(Number(e.target.value))}
            className="w-full h-2 bg-[#1A233A] rounded-lg appearance-none cursor-pointer accent-sky-400 mb-2"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-3 font-medium">
            <span>低</span>
            <span>高</span>
          </div>
        </div>

        {/* スタートボタン */}
        <button className="w-full py-5 mt-2 bg-sky-400 hover:bg-sky-300 text-slate-900 font-extrabold text-lg rounded-2xl shadow-[0_0_25px_rgba(56,189,248,0.3)] transition-all duration-200 active:scale-[0.98]">
          タイマー開始！布団の上に置く
        </button>

        {/* 使い方 */}
        <div className="bg-[#12182B] border border-slate-800/80 rounded-2xl p-6 shadow-xl mt-2">
          <h2 className="text-sky-400 text-sm font-bold tracking-wide mb-4">使い方</h2>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-sm text-slate-300 font-medium">
              <span className="text-sky-400 font-black text-base">1.</span>
              時間を設定してタイマーを開始
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-300 font-medium">
              <span className="text-sky-400 font-black text-base">2.</span>
              スマホを掛け布団の上に置く
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-300 font-medium">
              <span className="text-sky-400 font-black text-base">3.</span>
              布団が動いたらアラームが鳴ります
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-300 font-medium">
              <span className="text-sky-400 font-black text-base">4.</span>
              タイマーが終わったら成功！
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}