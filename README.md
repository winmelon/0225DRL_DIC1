# Qi Rong — Personal Portfolio

> 單頁個人作品集網頁，風格參考 [Vibrant Designer Portfolio](https://www.figma.com/community/file/1572395765350072413/vibrant-designer-portfolio)

---

## 📁 檔案結構

```
hw1/
├── index.html   # 主頁面（純 HTML，無內嵌樣式或腳本）
├── style.css    # 所有視覺樣式
├── anime.js     # 所有動畫邏輯（依賴 anime.js v3 CDN）
└── README.md    # 本說明文件
```

---

## 🎨 設計風格

| 項目 | 說明 |
|------|------|
| **配色** | 霓虹萊姆綠 `#C8FF57`、珊瑚紅 `#FF5C3A`、電黃 `#FFE342`、天空藍 `#A8E6FF`、熱粉紅 `#FF3CAC` |
| **字體** | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk)（正文） + [Space Mono](https://fonts.google.com/specimen/Space+Mono)（數字 / 標籤） |
| **版面** | 12 欄 Bento Grid 磚格佈局、Hero 雙欄、Timeline、CTA |
| **噪點** | 全頁固定 SVG feTurbulence 噪點層，增加紋理感 |
| **混合模式** | Nav 使用 `mix-blend-mode: difference` 自動反色 |

---

## 📄 `index.html` — 頁面結構

| 區塊 | 說明 |
|------|------|
| **Marquee 跑馬燈** | 頂部萊姆綠背景無縫滾動文字帶 |
| **Nav** | 固定頂部導覽，含錨點連結 |
| **Hero** | 超大名字（`Qi` 實色 / `Rong` outline）、即時時鐘卡片、標籤列、描述文字、浮動徽章 |
| **Bento Grid** | 8 張卡片：引言、專案數、年資、技能、興趣、合作意願、即時時鐘小卡 |
| **Timeline** | 學習 / 工作歷程三筆 |
| **CTA** | 全螢幕召喚行動區，含磁性按鈕 |
| **Footer** | 版權資訊 |

---

## 🖌️ `style.css` — 樣式說明

- **CSS 自訂屬性**：所有主要顏色定義於 `:root`，方便全域替換
- **動畫初始狀態**：所有需要 anime.js 驅動的元素預設 `opacity: 0` 與位移/縮放，避免未動畫時閃現
- **RWD 斷點**：
  - `≤ 900px`：改為 6 欄、Hero 改單欄
  - `≤ 560px`：全部改單欄、row span 取消
- **純 CSS 動畫**：Marquee 滾動、Scroll-line 掃光、噪點層（不依賴 JS）

---

## 🎬 `anime.js` — 動畫功能清單

> 依賴 [anime.js v3](https://animejs.com/) CDN：
> `https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.2/anime.min.js`

### 持續執行（Loop）

| # | 功能 | 說明 |
|---|------|------|
| 1 | **即時時鐘** | 每 500ms 更新時間，每秒觸發 `scale` 閃動 pulse |
| 4 | **浮動徽章** | 進場後無限 `translateY` 上下浮動 |
| 13 | **裝飾圓圈脈動** | 背景裝飾圓形無限呼吸式 scale + opacity |
| 2 | **游標光暈** | 滑鼠跟隨的萊姆綠輻射光圈（`easeOutExpo` 追蹤） |

### 頁面載入序列（Page Load）

| # | 元素 | 效果 |
|---|------|------|
| 3a | Nav | `translateY(-30 → 0)` + fade in |
| 3b | Hero 名字「Qi」 | `translateY(60 → 0)` + fade in |
| 3c | Hero 名字「Rong」| 延遲 150ms，同上 |
| 3d | 時鐘卡片 | `translateX(50 → 0)` + fade in |
| 3e | 標籤 Tags | stagger 逐一 `translateY` 上浮 |
| 3f | 描述文字 | `translateY` + fade in |
| 3g | Scroll hint footer | `translateY` + fade in |

### 滾動觸發（Scroll-triggered，使用 IntersectionObserver）

| # | 目標 | 效果 |
|---|------|------|
| 5 | Section 標題 | 從左側 `translateX` 滑入 |
| 6 | Bento 卡片 | stagger `translateY + scale` 依序出現 |
| 7 | 技能 Pills | stagger `scale(0.6 → 1)` 彈出（`easeOutBack`） |
| 8 | 數字計數器 | `0 → 12+`、`0 → 3+` 滾動計數動畫 |
| 9 | Timeline 列 | 從左側 stagger 依序滑入 |
| 10 | CTA 區塊 | 標題 + 按鈕分階段進場 |
| 11 | Footer | `translateY` + fade in |

### 互動（Interaction）

| # | 功能 | 說明 |
|---|------|------|
| 12 | **卡片 3D 傾斜** | 滑鼠移入卡片時 `rotateX/Y` 立體傾斜，離開時彈性復原 |
| 14 | **磁性 CTA 按鈕** | 滑鼠靠近時按鈕磁吸跟隨，離開後 `easeOutElastic` 彈回 |
| 14b | **按鈕點擊回饋** | 點擊時 `scale(1 → 0.93 → 1)` 壓陷動畫 |

---

## 🚀 如何使用

直接用瀏覽器開啟 `index.html` 即可（需連線以載入 Google Fonts 及 anime.js CDN）。

```
d:\NTUT\enhanceLearing\hw1\index.html
```

> ⚠️ 動畫依賴 CDN，請確保網路連線正常。若需離線使用，可下載 `anime.min.js` 放到同一目錄並修改 `<script src>` 路徑。

---

## 🛠️ 技術清單

- HTML5 / CSS3（Grid、Custom Properties、`mix-blend-mode`）
- [anime.js v3](https://animejs.com/) — JavaScript 動畫引擎
- [Google Fonts](https://fonts.google.com/) — Space Grotesk + Space Mono
- `IntersectionObserver` API — 滾動觸發

---

*Built with ✦ for NTUT coursework — Qi Rong, 2026*
