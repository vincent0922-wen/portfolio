<script setup>
import { computed, ref } from 'vue'
import { projects } from '../portfolio'
import { localize, t } from '../locale'

const skillGroups = [
    {
        id: 'layout',
        en: {
            title: 'Front-end Layout & Interaction',
            focus: 'Translate designs into responsive layouts with clear interaction feedback',
            points: [
                ['Semantic structure and layout', 'Use HTML5 to structure pages and CSS3, Flexbox, and Grid to build layouts for different devices.'],
                ['Motion and micro-interactions', 'Use CSS transitions, hover states, and scroll effects to provide clear feedback.'],
                ['Maintainable styles', 'Use consistent component names and style structures to make shared layouts easier to update.'],
            ],
        },
        title: '前端切版與動態互動',
        stack: 'HTML5 / CSS3 / RWD',
        focus: '還原設計稿，兼顧響應式版型與操作回饋',
        points: [
            ['語意化架構與切版', '用 HTML5 規劃頁面結構，搭配 CSS3、Flexbox 與 Grid 製作跨裝置版面。'],
            ['動態與微互動設計', '以 CSS 過渡、滑鼠懸停和捲動效果，提供清楚的操作回饋。'],
            ['易於維護的樣式', '統一元件命名與樣式結構，讓共用版型更容易調整。'],
        ],
        tags: [{ label: 'HTML5', tone: 'clay' }, { label: 'CSS3', tone: 'sky' }, { label: 'Flexbox / Grid' }, { label: 'RWD', tone: 'sand' }, { label: 'CSS 動畫', enLabel: 'CSS Animation', tone: 'rose' }],
        projectId: 'elle-fashion',
    },
    {
        id: 'logic',
        en: {
            title: 'Front-end Logic & Frameworks',
            focus: 'Break down interactions, connect APIs, and manage component state',
            points: [
                ['JavaScript fundamentals', 'Use ES6 and DOM events to handle user input, update the interface, and coordinate interactions.'],
                ['Vue.js components', 'Break pages into Vue 3 components and share data through props and events.'],
                ['APIs and version control', 'Fetch data asynchronously, handle loading and errors, and track changes with Git and GitHub.'],
            ],
        },
        title: '前端邏輯與框架應用',
        stack: 'JavaScript / Vue.js / API',
        focus: '拆解互動邏輯，串接資料並整理元件狀態',
        points: [
            ['JavaScript 核心開發', '使用 ES6 語法與 DOM 事件，處理使用者輸入、畫面更新和互動流程。'],
            ['Vue.js 元件化開發', '運用 Vue 3 拆分畫面，透過 props 和事件管理元件間的資料。'],
            ['API 串接與版本控制', '用 Fetch 取得非同步資料，處理載入和錯誤狀態，並使用 Git 與 GitHub 追蹤修改。'],
        ],
        tags: [{ label: 'JavaScript (ES6+)', tone: 'sand' }, { label: 'Vue 3', tone: 'sage' }, { label: 'Fetch / API' }, { label: 'DOM' }, { label: 'Git / GitHub' }],
        projectId: 'weather',
    },
    {
        id: 'design',
        en: {
            title: 'UI/UX & Experience Design',
            focus: 'Turn user flows into prototypes that can be tested',
            points: [
                ['Interface design and prototyping', 'Use Figma to create wireframes, high-fidelity mockups, and interactive prototypes.'],
                ['Design systems and components', 'Standardize colors, typography, and UI components to build consistent experiences across pages.'],
                ['User flows', 'Plan navigation, reading order, and primary action placement so users can complete their tasks.'],
            ],
        },
        title: 'UI/UX 介面與體驗設計',
        stack: 'Figma / Design System / UX',
        focus: '從使用流程出發，整理成能驗證的介面原型',
        points: [
            ['介面與原型設計', '用 Figma 規劃 Wireframe，製作高擬真畫面與可操作的 Prototype。'],
            ['設計系統與元件', '統一色彩、字級和 UI 元件，讓不同頁面的操作方式一致。'],
            ['使用者動線規劃', '從導覽、閱讀順序到主要按鈕的位置，安排清楚的使用流程。'],
        ],
        tags: [{ label: 'Figma', tone: 'clay' }, { label: 'Wireframe' }, { label: 'Prototype' }, { label: 'Design System' }, { label: 'UI Component' }, { label: 'UX Flow' }],
        projectId: 'figma-portfolio',
    },
]

const tools = [
    { name: 'HTML5', icon: 'html' }, { name: 'CSS3', icon: 'css' }, { name: 'JavaScript', icon: 'javascript' },
    { name: 'Vue.js', icon: 'vue' }, { name: 'Git', symbol: 'git' }, { name: 'GitHub', icon: 'github' },
    { name: 'Figma', icon: 'figma' }, { name: 'VS Code', symbol: 'editor' },
]
const groups = computed(() => skillGroups.map(localize))
const activeIndex = ref(0)
const tablist = ref(null)
const toolsPaused = ref(false)
const toolsMotionLabel = computed(() => toolsPaused.value ? t('繼續播放工具列', 'Resume tool strip') : t('暫停工具列', 'Pause tool strip'))
const projectNames = computed(() => Object.fromEntries(projects.map(project => [project.id, localize(project).title])))

function selectTabWithKeyboard(event) {
    const last = skillGroups.length - 1
    const nextIndex = {
        ArrowUp: (activeIndex.value + last) % skillGroups.length,
        ArrowDown: (activeIndex.value + 1) % skillGroups.length,
        Home: 0,
        End: last,
    }[event.key]
    if (nextIndex === undefined) return

    event.preventDefault()
    activeIndex.value = nextIndex
    tablist.value.children[nextIndex].focus()
}
</script>

<template>
    <div class="section-page skills-page">
        <svg class="skills-symbols" width="0" height="0" aria-hidden="true" focusable="false">
            <symbol id="skill-icon-layout" viewBox="0 0 24 24">
                <path d="m8 6-5 6 5 6m8-12 5 6-5 6M14 4l-4 16" />
            </symbol>
            <symbol id="skill-icon-logic" viewBox="0 0 24 24">
                <circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" />
                <path d="M5 7v10m14-10v10M7 19l10-14" />
            </symbol>
            <symbol id="skill-icon-design" viewBox="0 0 24 24">
                <path d="m3 7 4-4 14 14-4 4L3 7Zm9 1 5-5 4 4-5 5m-8 0-4 4-1 5 5-1 4-4M8 8l2-2m2 6 2-2m2 6 2-2" />
            </symbol>
            <symbol id="skill-icon-project" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9" r="1.5" /><path d="m4 17 5-5 4 4 3-3 5 5" />
            </symbol>
            <symbol id="skill-tool-git" viewBox="0 0 24 24">
                <path fill="#db583c" d="m10.6 2.4-8.2 8.2a2 2 0 0 0 0 2.8l8.2 8.2a2 2 0 0 0 2.8 0l8.2-8.2a2 2 0 0 0 0-2.8l-8.2-8.2a2 2 0 0 0-2.8 0Z" />
                <path d="m7 6 10 10M12 11v7" fill="none" stroke="#fff" stroke-width="1.4" /><circle cx="12" cy="11" r="1.5" fill="#fff" /><circle cx="12" cy="18" r="1.5" fill="#fff" /><circle cx="17" cy="16" r="1.5" fill="#fff" />
            </symbol>
            <symbol id="skill-tool-editor" viewBox="0 0 24 24">
                <path fill="#087ab8" d="m17.8 2 4.2 2v16l-4.2 2-9-8-4.5 3.5L2 16v-2l3.7-2L2 10V8l2.3-1.5L8.8 10l9-8Zm.2 5.6-5.6 4.4L18 16.4Z" />
            </symbol>
        </svg>

        <div class="shell inner-page skills-shell">
            <header class="page-heading section-page-heading skills-heading">
                <p class="eyebrow section-badge">Skills &amp; Tech Stack</p>
                <h1>{{ t('專業技能與常用工具', 'Skills & Tools') }}</h1>
            </header>

            <div class="skills-layout">
                <div ref="tablist" class="skills-tabs" role="tablist" :aria-label="t('技能分類', 'Skill categories')" aria-orientation="vertical" @keydown="selectTabWithKeyboard">
                    <button
                        v-for="(group, index) in groups" :id="'skill-tab-' + group.id" :key="group.id"
                        class="skills-tab" type="button" role="tab" :aria-selected="activeIndex === index"
                        :aria-controls="'skill-panel-' + group.id" :tabindex="activeIndex === index ? 0 : -1"
                        @click="activeIndex = index"
                    >
                        <span class="skills-tab-number" aria-hidden="true">0{{ index + 1 }}</span>
                        <svg class="skills-tab-icon" aria-hidden="true"><use :href="'#skill-icon-' + group.id" /></svg>
                        <strong>{{ group.title }}</strong>
                        <span class="skills-tab-stack">{{ group.stack }}</span>
                    </button>
                </div>

                <section
                    v-for="(group, index) in groups" v-show="activeIndex === index"
                    :id="'skill-panel-' + group.id" :key="group.id" class="skills-panel" role="tabpanel"
                    :aria-labelledby="'skill-tab-' + group.id" tabindex="0"
                >
                    <article class="skills-detail">
                        <svg class="skills-watermark" aria-hidden="true"><use :href="'#skill-icon-' + group.id" /></svg>
                        <header class="skills-detail-heading">
                            <h2><span aria-hidden="true">0{{ index + 1 }}</span> {{ group.title }}</h2>
                            <p class="skills-focus"><span>CORE FOCUS</span> {{ group.focus }}</p>
                        </header>
                        <ul class="skills-points">
                            <li v-for="[label, description] in group.points" :key="label"><strong>{{ label }}</strong>{{ t('：', ': ') }}{{ description }}</li>
                        </ul>
                        <ul class="tags skills-tags" :aria-label="t('相關技能', 'Related skills')" role="list">
                            <li v-for="tag in group.tags" :key="tag.label" :data-tone="tag.tone">{{ t(tag.label, tag.enLabel ?? tag.label) }}</li>
                        </ul>
                    </article>

                    <div class="skills-example">
                        <span class="skills-example-icon" aria-hidden="true"><svg><use href="#skill-icon-project" /></svg></span>
                        <div class="skills-example-copy">
                            <h3>{{ t('應用此技能的代表作品', 'Featured project using this skill') }}</h3>
                            <p>{{ projectNames[group.projectId] }}</p>
                        </div>
                        <RouterLink class="button skills-example-link" :to="{ name: 'project-detail', params: { id: group.projectId } }" :aria-label="t('查看對應作品：', 'View project: ') + projectNames[group.projectId]">
                            {{ t('查看對應作品', 'View project') }} <span aria-hidden="true">→</span>
                        </RouterLink>
                    </div>
                </section>
            </div>

            <section class="skills-toolstack" aria-labelledby="skills-tools-title">
                <h2 id="skills-tools-title">Daily Toolstack</h2>
                <div id="skills-tools" class="skills-tools" :class="{ 'tools-paused': toolsPaused }">
                    <ul v-for="copy in 2" :key="copy" class="skills-tool-list" :class="{ 'skills-tool-copy': copy === 2 }" role="list" :aria-hidden="copy === 2 ? true : undefined">
                        <li v-for="tool in tools" :key="tool.name">
                            <img v-if="tool.icon" :src="'./assets/sections/' + tool.icon + '.svg'" alt="">
                            <svg v-else aria-hidden="true"><use :href="'#skill-tool-' + tool.symbol" /></svg>
                            {{ tool.name }}
                        </li>
                    </ul>
                </div>
                <button class="tools-motion-button" type="button" aria-controls="skills-tools" :aria-label="toolsMotionLabel" :title="toolsMotionLabel" @click="toolsPaused = !toolsPaused">
                    <span class="tools-motion-icon" :class="{ 'tools-play-icon': toolsPaused }" aria-hidden="true"></span>
                </button>
            </section>
        </div>
    </div>
</template>
