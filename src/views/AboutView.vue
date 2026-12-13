<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { lang, localize, t } from '../locale'

const sectionAssets = import.meta.env.BASE_URL + 'assets/sections/'

const experiences = [
    {
        highlightId: 'engineering',
        icon: 'frontend',
        value: '工程落地',
        caption: 'Figma 到 Vue 3 獨立開發',
        period: '2026 至今',
        title: '前端工程與 Vue.js 專案實作',
        description: '系統化掌握 HTML5、CSS3（RWD）、JavaScript（ES6+）與 Vue 3 元件化開發，獨立完成電商響應式切版、中央氣象署 API 串接與互動遊戲等實戰作品。',
        details: [
            '運用 Vue 3 Composition API 打造模組化元件與雙語切換功能',
            '串接政府開放資料 API 實作全台即時天氣動態篩選',
            '堅持語意化 CSS 命名與流暢微互動設計，提升網頁效能與體驗',
        ],
        en: {
            value: 'Engineering',
            caption: 'Independent development from Figma to Vue 3',
            period: '2026 – Present',
            title: 'Frontend Engineering & Vue.js Projects',
            description: 'Systematically mastered HTML5, CSS3 (RWD), JavaScript (ES6+), and Vue 3 component architecture, independently building responsive e-commerce layouts, weather API apps, and interactive games.',
            details: [
                'Built modular components and bilingual switching with Vue 3 Composition API',
                'Integrated open weather APIs for real-time dynamic filtering across Taiwan',
                'Applied semantic CSS conventions and micro-interactions for maintainability',
            ],
        },
    },
    {
        highlightId: 'aesthetics',
        icon: 'design',
        value: '科班美學',
        caption: '復興美工色彩與構圖底蘊',
        period: '2025 至 2026',
        title: 'UI/UX 介面設計與原型規劃',
        description: '運用 Figma 建立 Wireframe、Design System 與可互動 Prototype，專注於資訊層級、微互動細節與跨裝置使用者體驗。',
        details: [
            '建立可重複使用的 UI 元件庫（Components）與 Auto Layout 響應式規範',
            '規劃深色科技與暖色極簡等多種風格作品集原型，縮短設計到開發落差',
        ],
        en: {
            value: 'Fine Arts Foundation',
            caption: 'Color and composition training at Fu-Hsin',
            period: '2025 – 2026',
            title: 'UI/UX Interface Design & Prototyping',
            description: 'Utilized Figma to craft wireframes, design systems, and interactive prototypes, focusing on visual hierarchy, micro-interactions, and cross-device user experience.',
            details: [
                'Created reusable UI component libraries and Auto Layout responsive specs',
                'Prototyped multiple design systems to bridge the gap between design and code',
            ],
        },
    },
    {
        highlightId: 'business',
        icon: 'capabilities',
        value: '商業思維',
        caption: '電商營運與使用者動線實戰',
        period: '過往實戰經歷',
        title: '電商營運與視覺整合',
        description: '累積品牌電商視覺規劃、活動頁面設計與商品上架動線優化經驗，培養出以「使用者轉換與商業需求」為導向的設計思維。',
        details: [
            '主導促銷活動視覺與商品陳列規劃，優化消費者瀏覽與下單動線',
            '具備跨部門溝通經驗，能精準理解商業目標並轉化為具體介面設計',
        ],
        en: {
            value: 'Business Thinking',
            caption: 'Hands-on e-commerce operations and user flows',
            period: 'Prior Experience',
            title: 'E-Commerce Operations & Visual Integration',
            description: 'Accumulated hands-on experience in e-commerce visual planning, campaign landing pages, and user flow optimization—cultivating a conversion-driven design mindset.',
            details: [
                'Led promotional campaign visuals and product merchandising to optimize user journeys',
                'Translated business goals into actionable interface improvements across teams',
            ],
        },
    },
]

const milestones = computed(() => experiences.map(localize))
const hoveredHighlight = ref(null)
const focusedHighlight = ref(null)
const activeHighlight = computed(() => hoveredHighlight.value ?? focusedHighlight.value) // 左右卡片共用滑鼠與鍵盤高亮。
const expandedDetails = ref(new Set())
const timeline = ref(null)
const revealedIndex = ref(-1)
const tooltipDismissed = ref(false)
const progressIndex = computed(() => activeHighlight.value
    ? experiences.findIndex(item => item.highlightId === activeHighlight.value)
    : revealedIndex.value) // 懸停對準當前節點，移開後回到捲動進度。

let progressObserver

onMounted(() => {
    const nodes = timeline.value.querySelectorAll('.timeline-node')
    if (!('IntersectionObserver' in window)) {
        revealedIndex.value = nodes.length - 1
        return
    }

    progressObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue
            revealedIndex.value = Math.max(revealedIndex.value, Number(entry.target.dataset.index))
            progressObserver.unobserve(entry.target)
        }
    }, { threshold: 0.5 })

    nodes.forEach(node => progressObserver.observe(node))
})

onBeforeUnmount(() => progressObserver?.disconnect())

function followHighlight(id) {
    timeline.value.querySelector('#timeline-toggle-' + id)?.focus() // 手機也能從名片跳到對應成果。
}

function highlightFocus(event, id) {
    if (event.target.matches(':focus-visible')) focusedHighlight.value = id
}

function clearFocus(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) focusedHighlight.value = null
}

function toggleDetails(id) {
    const details = expandedDetails.value
    if (details.has(id)) details.delete(id)
    else details.add(id)
}
</script>

<template>
    <div class="section-page story-section">
        <div class="shell inner-page">
            <header class="page-heading section-page-heading">
                <p class="eyebrow section-badge" lang="en">About &amp; Experience</p>
                <h1>{{ t('個人故事 & 學習經歷', 'About & Experience') }}</h1>
                <p>{{ t('從復興美工的視覺底蘊到前端工程開發，將美感思維與程式邏輯完美落地。', 'From a fine arts foundation at Fu-Hsin Trade & Arts School to frontend engineering—turning visual aesthetics into functional code.') }}</p>
            </header>

            <div class="story-layout">
                <article class="identity-card" aria-labelledby="identity-title">
                    <div class="identity-heading">
                        <div class="identity-portrait">
                            <img :src="sectionAssets + 'vincent-portrait.png'" alt="" width="82" height="82">
                            <span
                                class="identity-availability" :class="{ 'tooltip-dismissed': tooltipDismissed }"
                                role="img" tabindex="0" aria-labelledby="availability-tooltip"
                                @mouseenter="tooltipDismissed = false" @focus="tooltipDismissed = false"
                                @keydown.esc.stop="tooltipDismissed = true"
                            >
                                <span id="availability-tooltip" class="availability-tooltip" role="tooltip">
                                    <span lang="en">Open to Work</span> / <span lang="zh-Hant">積極求職中</span>
                                </span>
                            </span>
                        </div>
                        <div>
                            <h2 id="identity-title">{{ t('關於我 / Vincent', 'About Me / Vincent') }}</h2>
                            <p>{{ t('前端工程・UI/UX 設計', 'Frontend Engineering · UI/UX Design') }}</p>
                        </div>
                    </div>

                    <div class="identity-bio">
                        <p>{{ t('復興美工科班出身，擁有紮實的色彩、光影與版面構圖底蘊。在過去的電商實務工作中，深感使用者體驗與技術實現的緊密關聯，因而全心投入前端開發與 UI/UX 設計領域。', 'Graduated from Fu-Hsin Trade & Arts School with a solid foundation in color, lighting, and layout composition. Through hands-on e-commerce experience, I realized the vital link between UX and technical execution, leading me to dedicate myself to frontend development and UI/UX design.') }}</p>
                        <p>{{ t('擅長運用 Figma 進行原型規劃與協作，並透過 HTML、CSS、JavaScript 與 Vue 3 實現高還原度、響應式且充滿互動細節的網頁產品，致力於讓設計美感與工程邏輯完美落地。', 'Skilled in prototyping with Figma and bringing designs to life with HTML, CSS, JavaScript, and Vue 3—crafting pixel-perfect, responsive, and interactive web experiences.') }}</p>
                    </div>

                    <ul class="tags identity-tags" role="list">
                        <li>{{ t('#復興美工', '#FuHsinArts') }}</li>
                        <li>{{ t('#電商實戰', '#ECommerce') }}</li>
                        <li>{{ t('#UI/UX 與前端', '#UI/UX & Frontend') }}</li>
                    </ul>

                    <ul class="identity-values" role="list" :aria-label="t('核心價值', 'Core strengths')">
                        <li v-for="item in milestones" :key="item.highlightId">
                            <button
                                class="identity-value" :class="{ 'is-highlighted': activeHighlight === item.highlightId }" type="button"
                                @mouseenter="hoveredHighlight = item.highlightId" @mouseleave="hoveredHighlight = null"
                                @focusin="highlightFocus($event, item.highlightId)" @focusout="clearFocus"
                                @click="followHighlight(item.highlightId)"
                            >
                                <img :src="sectionAssets + item.icon + '.svg'" alt="" width="26" height="26">
                                <span><strong>{{ item.value }}</strong><small>{{ item.caption }}</small></span>
                            </button>
                        </li>
                    </ul>
                </article>

                <section class="experience-timeline" aria-labelledby="timeline-title">
                    <h2 id="timeline-title">
                        {{ t('學習與經歷時間軸', 'Learning & Experience Timeline') }}
                        <span v-if="lang === 'zh'" lang="en">/ Timeline</span>
                    </h2>
                    <ol ref="timeline" class="timeline-list" role="list">
                        <li
                            v-for="(item, index) in milestones" :key="item.highlightId"
                            class="timeline-item"
                            :class="{ 'is-highlighted': activeHighlight === item.highlightId, 'is-reached': index <= progressIndex, 'has-progress': index < progressIndex }"
                        >
                            <span class="timeline-node" :data-index="index" aria-hidden="true"></span>
                            <article
                                class="timeline-card"
                                @mouseenter="hoveredHighlight = item.highlightId" @mouseleave="hoveredHighlight = null"
                                @focusin="highlightFocus($event, item.highlightId)" @focusout="clearFocus"
                            >
                                <p class="timeline-period">{{ item.period }}</p>
                                <h3>{{ item.title }}</h3>
                                <p class="timeline-description">{{ item.description }}</p>
                                <div
                                    :id="'timeline-details-' + item.highlightId" class="timeline-details"
                                    :class="{ 'is-expanded': expandedDetails.has(item.highlightId) }"
                                    :aria-hidden="!expandedDetails.has(item.highlightId)"
                                >
                                    <div class="timeline-details-content">
                                        <ul><li v-for="detail in item.details" :key="detail">{{ detail }}</li></ul>
                                    </div>
                                </div>
                                <button
                                    :id="'timeline-toggle-' + item.highlightId" class="timeline-toggle" type="button"
                                    :aria-expanded="expandedDetails.has(item.highlightId)"
                                    :aria-controls="'timeline-details-' + item.highlightId"
                                    @click="toggleDetails(item.highlightId)"
                                >
                                    {{ expandedDetails.has(item.highlightId) ? t('收合', 'Show less') : t('查看具體產出', 'View outcomes') }}
                                    <span class="timeline-chevron" aria-hidden="true"></span>
                                </button>
                            </article>
                        </li>
                    </ol>
                </section>
            </div>
        </div>
    </div>
</template>


<style scoped>
.story-section {
    background: radial-gradient(ellipse at 18% 8%, var(--surface), transparent 65%), var(--surface-soft);
}

.story-layout {
    display: grid;
    grid-template-columns: minmax(0, 4fr) minmax(0, 6fr); /* 維持 40／60 比例，欄位可隨視窗縮放。 */
    gap: 32px;
}

.identity-card, .timeline-card {
    min-width: 0;
    border: 1px solid var(--line);
    border-radius: 20px;
    background: var(--surface);
    box-shadow: 0 8px 24px var(--shadow-soft);
}

.identity-card {
    display: flex;
    flex-direction: column;
    gap: 18px;
    padding: clamp(18px, 2.25vw, 34px);
}

.identity-heading {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 16px;
}

.identity-heading h2, .experience-timeline h2 { font-size: 1.125rem; line-height: 1.4; }
.identity-heading p {
    display: inline-block;
    margin-top: 5px;
    padding: 4px 9px;
    border-radius: 999px;
    background: var(--surface-tint);
    color: var(--accent);
    font-size: .78rem;
}

.identity-portrait { position: relative; }
.identity-portrait img {
    width: clamp(62px, 6.5vw, 82px);
    height: auto;
    aspect-ratio: 1;
    border: 1px solid var(--line-strong);
    border-radius: 50%;
    object-fit: cover;
}
.identity-availability {
    position: absolute;
    right: -3px;
    bottom: -3px;
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 50%;
}
.identity-availability::before {
    width: 15px;
    height: 15px;
    border: 2px solid var(--surface);
    border-radius: inherit;
    background: #268451;
    animation: availability-pulse 2.4s ease-out infinite;
    content: "";
}
@keyframes availability-pulse {
    0% { box-shadow: 0 0 0 0 #26845172; }
    70%, 100% { box-shadow: 0 0 0 7px #26845100; }
}
.availability-tooltip {
    position: absolute;
    z-index: 2;
    bottom: 100%;
    left: 0;
    width: max-content;
    max-width: calc(100vw - 120px);
    padding: 6px 9px;
    border-radius: 8px;
    background: var(--ink);
    color: var(--surface);
    font-size: .76rem;
    line-height: 1.5;
    opacity: 0;
    pointer-events: none;
    transition: opacity .16s ease;
}
.availability-tooltip::after {
    position: absolute;
    inset: calc(100% - 1px) auto auto 8px;
    border: 5px solid transparent;
    border-top-color: var(--ink);
    content: "";
}
.identity-availability:is(:hover, :focus-visible):not(.tooltip-dismissed) .availability-tooltip {
    opacity: 1;
    pointer-events: auto;
}

.identity-bio { display: grid; gap: 12px; }
.identity-bio p, .timeline-description {
    color: var(--muted);
    font-size: .94rem;
    line-height: 1.7;
}
.identity-tags { margin: 0; }
.identity-tags li { padding: 5px 9px; border-radius: 999px; }

.identity-values {
    display: grid;
    gap: 9px;
    margin: auto 0 0;
    padding: 0;
    list-style: none;
}
.identity-value {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    padding: 10px 12px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: var(--surface-soft);
    color: var(--ink);
    text-align: start;
}
.identity-value img {
    flex: none;
    width: 32px;
    height: 32px;
    padding: 5px;
    border-radius: 7px;
    background: var(--surface-tint);
}
.identity-value strong, .identity-value small { display: block; }
.identity-value small { margin-top: 3px; color: var(--muted); line-height: 1.4; }

.experience-timeline { display: grid; grid-template-rows: auto 1fr; gap: 14px; min-width: 0; }
.experience-timeline h2 span { color: var(--muted); font-size: .85rem; font-weight: 500; }
.timeline-list {
    --stage-gap: 16px;
    --node-offset: 28px;
    --rail-center: 7px;
    display: flex;
    flex-direction: column;
    gap: var(--stage-gap);
    min-width: 0;
    margin: 0;
    padding: 0;
    list-style: none;
}
.timeline-item {
    position: relative;
    display: grid;
    flex: 1 0 auto;
    padding-inline-start: 32px;
    min-width: 0;
}
.timeline-item:not(:last-child)::before, .timeline-item:not(:last-child)::after {
    position: absolute;
    top: var(--node-offset);
    left: var(--rail-center);
    width: 2px;
    height: calc(100% + var(--stage-gap)); /* 每段從本節點延伸到下一節點，成果展開時同步拉長。 */
    transform-origin: top;
    background: #dcd3ca;
    content: "";
}
.timeline-item:not(:last-child)::after {
    background: var(--accent);
    transform: scaleY(0);
    transition: transform .38s ease;
}
.timeline-item.has-progress::after { transform: scaleY(1); }
.timeline-node {
    position: absolute;
    z-index: 1;
    top: calc(var(--node-offset) - 6px);
    left: calc(var(--rail-center) - 5px);
    width: 12px;
    height: 12px;
    border: 2px solid var(--surface);
    border-radius: 50%;
    background: var(--line-strong);
    box-shadow: 0 0 0 2px var(--surface-tint);
    transition: transform .22s ease, background-color .22s ease, box-shadow .22s ease;
}
.timeline-item.is-reached .timeline-node { background: var(--accent); }
.timeline-item.is-highlighted .timeline-node {
    transform: scale(1.25);
    box-shadow: 0 0 0 3px var(--surface-tint), 0 0 10px var(--accent-fill);
}

.timeline-card {
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 6px;
    padding: clamp(14px, 1.4vw, 22px);
}
.timeline-card h3 { font-size: clamp(1rem, 1.32vw, 1.19rem); line-height: 1.4; }
.timeline-period {
    padding: 3px 9px;
    border-radius: 999px;
    background: var(--surface-tint);
    color: var(--accent);
    font-size: .75rem;
    font-weight: 700;
}
.identity-value, .timeline-card {
    transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease;
}
.identity-value.is-highlighted, .timeline-item.is-highlighted .timeline-card {
    transform: translateY(-3px);
    border-color: var(--accent);
    box-shadow: 0 10px 24px var(--shadow-raised);
}

.timeline-details {
    display: grid;
    grid-template-rows: 0fr;
    width: 100%;
    opacity: 0;
    transition: grid-template-rows .32s ease, opacity .22s ease; /* 以內文自然高度展開，雙語皆可換行。 */
}
.timeline-details.is-expanded { grid-template-rows: 1fr; opacity: 1; }
.timeline-details-content { min-height: 0; overflow: hidden; }
.timeline-details ul {
    margin: 4px 0 6px;
    padding: 10px 10px 10px 28px;
    border-radius: 10px;
    background: var(--surface-soft);
    color: var(--muted);
    font-size: .88rem;
    line-height: 1.6;
}
.timeline-details li + li { margin-top: 5px; }
.timeline-toggle {
    align-self: flex-end;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 32px;
    margin-top: auto;
    padding: 4px 3px;
    border: 0;
    border-radius: 4px;
    background: transparent;
    color: var(--accent);
    font-size: .84rem;
    font-weight: 700;
}
.timeline-toggle:hover { color: var(--accent-hover); text-decoration: underline; }
.timeline-toggle:active { color: var(--accent-pressed); }
.timeline-chevron {
    width: 7px;
    height: 7px;
    border-right: 1.5px solid currentColor;
    border-bottom: 1.5px solid currentColor;
    transform: translateY(-2px) rotate(45deg);
    transition: transform .22s ease;
}
.timeline-toggle[aria-expanded="true"] .timeline-chevron { transform: translateY(2px) rotate(225deg); }

@media (width < 768px) {
    .story-layout { grid-template-columns: minmax(0, 1fr); }
    .timeline-item { padding-inline-start: 24px; }
}
@media (prefers-reduced-motion: reduce) {
    .identity-availability::before { animation: none; }
    .identity-value, .timeline-card, .timeline-node, .timeline-item::after,
    .timeline-details, .timeline-chevron, .availability-tooltip { transition: none; }
    .identity-value.is-highlighted, .timeline-item.is-highlighted .timeline-card,
    .timeline-item.is-highlighted .timeline-node { transform: none; }
}
</style>
