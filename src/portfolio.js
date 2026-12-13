import { t } from './locale'

export const figmaUrl = 'https://www.figma.com/design/Fz9v4EgQl9WCHRgcQteyEm/Self-Introduction?node-id=24-2'

export const skills = [
    { name: 'HTML', symbol: '5', color: '#ec6f50', group: '前端開發', description: '以語意化結構安排網頁內容。' },
    { name: 'CSS', symbol: '#', color: '#48aafa', group: '前端開發', description: '使用 Flexbox、Grid 和媒體查詢完成響應式排版。' },
    { name: 'JavaScript', symbol: 'JS', color: '#e8c54a', group: '前端開發', description: '處理使用者操作、畫面更新與資料。' },
    { name: 'Vue.js', symbol: 'V', color: '#48c89a', group: '前端開發', description: '用元件、props、emits 和路由組織互動頁面。' },
    { name: 'Git / GitHub', symbol: 'Git', color: '#aa9cf5', group: '前端開發', description: '追蹤專案的修改紀錄，管理不同版本。' },
    { name: 'Figma', symbol: 'Fi', color: '#c68af8', group: '介面設計', description: '規劃頁面結構、視覺樣式和互動原型。' },
    { name: 'Illustrator', symbol: 'Ai', color: '#f3a146', group: '介面設計', description: '製作向量圖形與介面所需的視覺素材。' },
    { name: 'Photoshop', symbol: 'Ps', color: '#69c8fc', group: '介面設計', description: '編修圖片與調整作品的視覺呈現。' },
]

export const projectCategories = {
    api: 'Vue.js / API 串接',
    layout: '響應式切版',
    games: 'JS 互動遊戲',
    design: 'UI/UX 介面設計',
}

const englishCategories = {
    api: 'Vue.js / API Integration',
    layout: 'Responsive Layout',
    games: 'Interactive JavaScript',
    design: 'UI/UX Design',
}

export function projectCategoryLabel(id) {
    return t(projectCategories[id], englishCategories[id])
}

const weatherDemoUrl = import.meta.env.VITE_WEATHER_DEMO_URL // 本機可連即時版，公開版使用原版介面與範例資料。
const publicWeatherDemoUrl = 'https://vincent0922-wen.github.io/taiwan-weather-cards/'

export const projects = [
    {
        en: {
            title: 'ELLE Fashion E-commerce Homepage',
            description: 'A polished fashion e-commerce homepage featuring luggage and backpacks.',
            tags: ['E-commerce Layout', 'RWD', 'Vue 3'],
            points: ['Product categories and dropdown menus', 'Hero and promotional banners', 'Product grid, names, and prices'],
        },
        id: 'elle-fashion', type: 'frontend', category: 'layout', title: 'ELLE Fashion 電商首頁',
        image: './assets/elle-fashion.png', demoUrl: './demos/elle-fashion/HOME.html',
        githubUrl: 'https://github.com/vincent0922-wen/elle-fashion-homepage', isFeatured: true,
        description: '以行李箱與時尚背包為主題，製作高質感品牌電商首頁。',
        tags: ['電商切版', 'RWD', 'Vue 3'], points: ['商品分類與下拉選單', '主視覺及促銷橫幅', '商品網格、名稱和價格'],
    },
    {
        en: {
            title: 'Taiwan Weather Cards',
            description: 'Integrates the Central Weather Administration API for real-time forecasts and search across all 22 cities and counties in Taiwan.',
            demoNote: weatherDemoUrl ? '' : 'Interactive demo · Sample forecasts',
            tags: ['Vue.js', 'API Integration', 'Weather API'],
            points: ['Forecasts for 22 cities and counties with regional filters', 'Landmark photos for each location', 'Clickable cards with detailed forecasts'],
        },
        id: 'weather', type: 'frontend', category: 'api', title: '台灣天氣小卡',
        image: './assets/weather.png', demoUrl: weatherDemoUrl || publicWeatherDemoUrl,
        githubUrl: 'https://github.com/vincent0922-wen/taiwan-weather-cards', isFeatured: true,
        demoNote: weatherDemoUrl ? '' : '互動示範・範例預報',
        description: '串接中央氣象署 API，提供全台 22 縣市即時天氣預報與搜尋。',
        tags: ['Vue.js', 'API 串接', '氣象局 API'], points: ['22 縣市預報與地區篩選', '以地標照片區分縣市', '點選卡片查看詳細預報'],
    },
    {
        en: {
            title: 'Rock, Paper, Scissors',
            summary: 'A browser-based version of rock, paper, scissors.',
            description: 'Choose a move and see the outcome based on your choice and the computer’s.',
            points: ['Choose a move', 'See the result of each round'],
        },
        id: 'rock-paper-scissors', type: 'frontend', category: 'games', title: '猜拳遊戲',
        image: './assets/rock-paper-scissors.png',
        demoUrl: 'https://vincent0922-wen.github.io/20261112/mora/',
        githubUrl: 'https://github.com/vincent0922-wen/20261112/tree/main/mora', isFeatured: true,
        summary: '把剪刀、石頭、布做成可在瀏覽器遊玩的互動練習。',
        description: '選擇想出的拳，畫面依照玩家與電腦的選擇顯示這回合的結果。',
        tags: ['HTML', 'CSS', 'JavaScript'], points: ['玩家選擇出拳', '顯示對戰結果'],
    },
    {
        en: {
            title: 'Calculator',
            summary: 'Enter numbers, choose an operation, and view the result.',
            description: 'A simple keypad and display for practicing click handling, numeric input, and arithmetic.',
            points: ['Number and operation buttons', 'A live display for input and results'],
        },
        id: 'calculator', type: 'frontend', category: 'games', title: '計算機',
        image: './assets/calculator.png',
        demoUrl: 'https://vincent0922-wen.github.io/20261112/calculator/idnex.html',
        githubUrl: 'https://github.com/vincent0922-wen/20261112/tree/main/calculator', isFeatured: true,
        summary: '用網頁按鍵輸入數字、選擇運算，並查看計算結果。',
        description: '透過簡單的按鍵和顯示區，練習處理點擊、數字輸入與運算結果。',
        tags: ['HTML', 'CSS', 'JavaScript'], points: ['數字和運算按鍵', '畫面更新輸入與結果'],
    },
    {
        en: {
            title: 'Figma Portfolio Design',
            description: 'A complete personal brand identity and multi-page prototype that bring design and development together.',
            tags: ['UI/UX', 'Interface Design', 'Design System'],
            designHighlights: [
                'Crafted dark-mode visual hierarchy and glassmorphism aesthetics',
                'Built reusable Figma component libraries with Auto Layout specs',
            ],
            points: ['Purple-blue neon hero', 'Content structure for projects and skills', 'Personal story and learning timeline'],
            breakdown: [
                { title: 'Color and typography', description: 'A deep purple-blue background frames the hero, with bright accents for my name and interactive links. Light surfaces and dark text make project summaries easier to read.' },
                { title: 'Grid and cards', description: 'A modular grid lays out the introduction, skills, and work preview. Consistent rounded corners and borders tie the cards together.' },
                { title: 'Prototype interactions', description: 'Lifestyle cards expand to reveal details in place. The contact prototype uses separate visual states for copy and submit feedback.' },
            ],
            linkLabel: 'Open the original Figma design',
        },
        id: 'figma-portfolio', type: 'design', category: 'design', title: 'Figma 個人作品集設計',
        image: './assets/figma-portfolio.png',
        coverCrop: { startY: 29, width: 488, height: 227, imageHeight: 1450 }, // 只顯示截圖的深色首屏。
        demoUrl: 'https://www.figma.com/proto/Fz9v4EgQl9WCHRgcQteyEm/Self-Introduction?node-id=24-2&scaling=scale-down-width&page-id=0%3A1&starting-point-node-id=24%3A2',
        githubUrl: null, isFeatured: true,
        description: '完整規劃個人品牌視覺系統與多頁原型，實現設計與開發整合。',
        tags: ['UI/UX', '介面設計', 'Design System'], points: ['紫藍霓虹主視覺', '作品和技能區塊的資訊規劃', '個人故事與學習時間軸'],
        designHighlights: [
            '規劃深色科技視覺層級與玻璃擬態卡片質感',
            '建立可複用 Figma 元件庫與 Auto Layout 響應式規範',
        ],
        breakdown: [
            { title: '色彩與文字層級', description: '以深紫藍建立首屏背景，亮色強調姓名與互動入口。內頁採用淺底與深色文字，讓作品摘要更易閱讀。' },
            { title: '網格與卡片', description: '首屏以模組化網格排列自介、技能和作品預覽。各卡片共用圓角與邊框，讓不同內容維持一致的視覺層級。' },
            { title: '原型互動', description: '生活亮點卡片可展開，讓訪客在原處閱讀細節。聯絡區用不同畫面狀態呈現複製與送出的回饋。' },
        ],
        link: figmaUrl, linkLabel: '開啟 Figma 原稿',
    },
]
