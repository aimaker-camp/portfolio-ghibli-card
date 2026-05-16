import { useState, useRef, useEffect } from "react";
import "./App.css";

const PALETTES = [
  { name: "天空之城", bg: "#a3c4e6", sky: "#d4e3f2", cloud: "#fff5e6", text: "#3a4d5c" },
  { name: "龍貓綠林", bg: "#9ec19a", sky: "#c4dabd", cloud: "#f4ebd0", text: "#3a4d2f" },
  { name: "海邊夕陽", bg: "#f4b69e", sky: "#fcd6b8", cloud: "#fff0d6", text: "#5c3a3a" },
  { name: "千尋夜晚", bg: "#5a6b9c", sky: "#8a9dc8", cloud: "#e3d8f0", text: "#1f2a4d" },
  { name: "魔法森林", bg: "#7eaa8c", sky: "#b8d4b6", cloud: "#f0ead6", text: "#2d4a3a" },
];

export default function App() {
  const [name, setName] = useState("");
  const [hobby, setHobby] = useState("");
  const [dream, setDream] = useState("");
  const [paletteIdx, setPaletteIdx] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPaletteIdx(Math.floor(Math.random() * PALETTES.length));
  }, []);

  const palette = PALETTES[paletteIdx];
  const displayName = name.trim() || "未填名字";
  const displayHobby = hobby.trim() || "(寫一句你喜歡的事)";
  const displayDream = dream.trim() || "(寫一句你想做的事)";

  function nextPalette() {
    setPaletteIdx((i) => (i + 1) % PALETTES.length);
  }

  async function downloadCard() {
    const card = cardRef.current;
    if (!card) return;
    const svg = card.querySelector("svg");
    if (!svg) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const svg64 = btoa(unescape(encodeURIComponent(xml)));
    const dataUrl = `data:image/svg+xml;base64,${svg64}`;

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 1500;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, 1200, 1500);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${displayName}-自介卡.png`;
        a.click();
        URL.revokeObjectURL(url);
      }, "image/png");
    };
    img.src = dataUrl;
  }

  return (
    <div className="page">
      <header className="header">
        <a href="https://ai-class-summer.vercel.app/portfolio" className="back">
          ← 回作品集
        </a>
        <span className="brand">AI 造物營 ・ 範例作品</span>
      </header>

      <main className="main">
        <div className="title-wrap">
          <span className="eyebrow">水彩風自介</span>
          <h1 className="title">吉卜力風自介卡</h1>
          <p className="lead">
            填上你的名字、興趣、夢想 — 產出一張像繪本扉頁的卡片,可截圖也可下載 PNG。
          </p>
        </div>

        <div className="grid">
          <section className="inputs">
            <div className="field">
              <label className="label">你的名字</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={12}
                placeholder="例:小明"
                className="input"
              />
            </div>
            <div className="field">
              <label className="label">你喜歡的事(一句話)</label>
              <input
                type="text"
                value={hobby}
                onChange={(e) => setHobby(e.target.value)}
                maxLength={30}
                placeholder="例:看見海邊夕陽會發呆"
                className="input"
              />
            </div>
            <div className="field">
              <label className="label">你想做的事(一句話)</label>
              <input
                type="text"
                value={dream}
                onChange={(e) => setDream(e.target.value)}
                maxLength={30}
                placeholder="例:有一天環島騎腳踏車"
                className="input"
              />
            </div>

            <div className="buttons">
              <button onClick={nextPalette} className="btn btn-secondary">
                換配色 ・ {palette.name}
              </button>
              <button onClick={downloadCard} className="btn btn-primary">
                ↓ 下載 PNG
              </button>
            </div>

            <p className="hint">
              ✦ 填字 → 卡片即時變 → 滿意就下載成 PNG。
            </p>
          </section>

          {/* Preview */}
          <div ref={cardRef} className="preview-wrap">
            <div className="preview">
              <svg
                viewBox="0 0 400 500"
                xmlns="http://www.w3.org/2000/svg"
                className="card"
                style={{ background: palette.bg }}
              >
                <defs>
                  <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor={palette.sky} stopOpacity="0.85" />
                    <stop offset="1" stopColor={palette.bg} stopOpacity="1" />
                  </linearGradient>
                  <filter id="watercolor" x="-20%" y="-20%" width="140%" height="140%">
                    <feTurbulence baseFrequency="0.6" numOctaves="2" result="turb" />
                    <feDisplacementMap in="SourceGraphic" in2="turb" scale="3" />
                  </filter>
                </defs>

                <rect width="400" height="280" fill="url(#skyG)" />

                <ellipse cx="80" cy="80" rx="50" ry="18" fill={palette.cloud} opacity="0.7" filter="url(#watercolor)" />
                <ellipse cx="120" cy="95" rx="40" ry="14" fill={palette.cloud} opacity="0.6" filter="url(#watercolor)" />
                <ellipse cx="320" cy="130" rx="60" ry="20" fill={palette.cloud} opacity="0.75" filter="url(#watercolor)" />
                <ellipse cx="280" cy="145" rx="45" ry="15" fill={palette.cloud} opacity="0.55" filter="url(#watercolor)" />

                <circle cx="320" cy="65" r="22" fill={palette.cloud} opacity="0.9" />

                <path
                  d="M 0 280 Q 100 260 200 275 T 400 270 L 400 500 L 0 500 Z"
                  fill={palette.bg}
                  opacity="0.5"
                />
                <path
                  d="M 0 320 Q 80 305 200 315 T 400 310 L 400 500 L 0 500 Z"
                  fill={palette.bg}
                  opacity="0.8"
                />

                <ellipse cx="60" cy="295" rx="22" ry="28" fill={palette.text} opacity="0.4" />
                <rect x="56" y="305" width="8" height="22" fill={palette.text} opacity="0.5" />
                <ellipse cx="350" cy="305" rx="18" ry="22" fill={palette.text} opacity="0.4" />
                <rect x="347" y="313" width="6" height="18" fill={palette.text} opacity="0.5" />

                <rect
                  x="20"
                  y="345"
                  width="360"
                  height="135"
                  rx="12"
                  fill={palette.cloud}
                  opacity="0.92"
                />

                <text
                  x="200"
                  y="378"
                  textAnchor="middle"
                  fill={palette.text}
                  fontSize="28"
                  fontWeight="900"
                  fontFamily="'Noto Serif TC', serif"
                >
                  {displayName}
                </text>

                <text x="200" y="412" textAnchor="middle" fill={palette.text} fontSize="13" fontFamily="'Noto Sans TC', sans-serif" opacity="0.85">
                  我喜歡:{displayHobby}
                </text>
                <text x="200" y="436" textAnchor="middle" fill={palette.text} fontSize="13" fontFamily="'Noto Sans TC', sans-serif" opacity="0.85">
                  我想做:{displayDream}
                </text>
                <text x="200" y="465" textAnchor="middle" fill={palette.text} fontSize="10" fontWeight="700" opacity="0.6" letterSpacing="2">
                  — AI 造物營 ・ {palette.name} —
                </text>
              </svg>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>
          這個作品是 AI 做的 ・ 你的孩子上完 4 週課,也能做出自己的版本
        </p>
        <a href="https://ai-class-summer.vercel.app/#register" className="cta">
          看看 AI 造物營 →
        </a>
      </footer>
    </div>
  );
}
