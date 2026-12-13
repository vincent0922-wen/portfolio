<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { lang, localize, t } from '../locale'
const carouselItems = [
    // Florian Olivo (Unsplash): https://unsplash.com/photos/4hbJ-eymZ1o
    { route: 'skills', label: '專業技能', english: 'Skills & Tech Stack', image: 'carousel/skills-code.jpg', summary: '從 Figma 原型到響應式切版、Vue 3 與 API 串接。', action: '查看專業技能', en: { label: 'Skills', summary: 'From Figma prototypes to responsive layouts, Vue 3, and API integration.', action: 'View skills' } },
    // Kelly Sikkema (Unsplash): https://unsplash.com/photos/Cg60_WXjvC4
    { route: 'featured', label: '精選作品', english: 'Featured Projects', image: 'carousel/skills-wireframe.jpg', focus: '53% center', summary: '探索品牌電商首頁、台灣天氣小卡與 Figma 作品集原型。', action: '查看精選作品', en: { label: 'Featured Work', summary: 'Explore a fashion storefront, Taiwan Weather Cards, and a Figma portfolio prototype.', action: 'View featured projects' } },
    { route: 'about', label: '個人故事', english: 'About & Experience', image: 'carousel/about-study.jpg', summary: '從復興美工走向品牌電商、介面設計與前端開發。', action: '查看個人故事', en: { label: 'About Me', summary: 'From fine arts at Fu-Hsin to e-commerce, UI design, and front-end development.', action: 'Read my story' } },
    // Jakub Żerdzicki (Unsplash): https://unsplash.com/photos/F7cwacDb7go
    { route: 'interests', label: '生活亮點', english: 'Personal Touch', image: 'carousel/interests-camera.jpg', summary: '從手繪、羽球、日本設計與電影中汲取靈感。', action: '查看生活亮點', en: { label: 'Lifestyle', summary: 'I draw inspiration from fine arts, badminton, design in Japan, and cinema.', action: 'View lifestyle highlights' } },
    // 2H Media (Unsplash): https://unsplash.com/photos/mY8BLO7hMGk
    { route: 'contact', label: '聯絡我', english: 'Let’s Connect', image: 'carousel/contact-envelope.jpg', summary: '歡迎面試邀約、專案合作與前端技術交流。', action: '查看聯絡方式', en: { label: 'Contact', summary: 'Get in touch for interviews, project collaborations, or front-end discussions.', action: 'View contact information' } },
]


const position = ref(1)
const visualPosition = ref(position.value)
const isDragging = ref(false)
const direction = ref(1)
const activeIndex = computed(() => wrap(position.value))
const categories = computed(() => carouselItems.map(localize))
const category = computed(() => categories.value[activeIndex.value])

let animationFrame = 0

function wrap(index) {
    return (index % carouselItems.length + carouselItems.length) % carouselItems.length
}

function posterStyle(index) {
    const angle = (index - visualPosition.value) * 2 * Math.PI / carouselItems.length
    const lateral = Math.sin(angle)
    const forward = Math.cos(angle)
    const depth = (forward + 1) / 2

    return {
        '--poster-lateral': lateral,
        '--poster-rotation': -lateral * 43 + 'deg',
        '--poster-scale': .52 + depth * .48,
        '--poster-light': .08 + depth * .92,
        '--poster-opacity': Math.max(0, Math.min(1, (forward + .28) * 1.8)),
        pointerEvents: forward < -.28 ? 'none' : undefined,
        zIndex: 2 + Math.round(depth * 100),
    }
}

function animateTo(target) {
    cancelAnimationFrame(animationFrame)
    const start = visualPosition.value
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || start === target) {
        visualPosition.value = target
        return
    }

    const startedAt = performance.now()
    function update(now) {
        const progress = Math.min((now - startedAt) / 360, 1)
        visualPosition.value = start + (target - start) * (1 - (1 - progress) ** 3)
        if (progress < 1) animationFrame = requestAnimationFrame(update)
    }
    animationFrame = requestAnimationFrame(update)
}

onUnmounted(() => cancelAnimationFrame(animationFrame))

let gesture = null
let ignoreClick = false

function moveBy(step) {
    if (step === 0) return
    direction.value = Math.sign(step)
    position.value += step
    animateTo(position.value)
}

function selectCategory(index) {
    const forward = (index - activeIndex.value + carouselItems.length) % carouselItems.length
    moveBy(forward > carouselItems.length / 2 ? forward - carouselItems.length : forward)
}

function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return
    ignoreClick = false
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, width: event.currentTarget.clientWidth }
}

function drag(event) {
    if (gesture?.id !== event.pointerId) return
    const deltaX = event.clientX - gesture.x
    if (!isDragging.value) {
        if (Math.abs(deltaX) < 8 || Math.abs(deltaX) < Math.abs(event.clientY - gesture.y)) return
        event.currentTarget.setPointerCapture(event.pointerId)
        cancelAnimationFrame(animationFrame)
        gesture.startPosition = visualPosition.value
        isDragging.value = true
        ignoreClick = true
    }
    visualPosition.value = gesture.startPosition - Math.max(-1, Math.min(1, deltaX / (gesture.width * .52)))
}

function finishDrag(event) {
    if (gesture?.id !== event.pointerId) return
    const deltaX = event.clientX - gesture.x
    if (isDragging.value && event.type === 'pointerup' && Math.abs(deltaX) >= Math.min(52, gesture.width * .18)) {
        direction.value = deltaX < 0 ? 1 : -1
        position.value += direction.value
    }
    gesture = null
    isDragging.value = false
    animateTo(position.value)
}

function leaveStage(event) {
    if (!isDragging.value) finishDrag(event)
}

function preventDragClick(event) {
    if (!ignoreClick || event.detail === 0) return
    event.preventDefault()
    event.stopPropagation()
    ignoreClick = false
}

</script>

<template>
    <div class="hero-layout">
        <slot name="profile" />
        <aside class="hero-carousel" :style="{ '--carousel-direction': direction }" :aria-label="t('作品集分類輪播', 'Portfolio carousel')" @keydown.left.prevent="moveBy(-1)" @keydown.right.prevent="moveBy(1)">
            <div class="hero-carousel-copy">
                <Transition name="carousel-copy">
                    <div :key="category.label" class="hero-carousel-copy-slide">
                        <h2 class="hero-carousel-title" :aria-label="category.label">
                            <span v-for="(character, index) in Array.from(category.label)" :key="index" aria-hidden="true" :style="{ '--character-index': index }">{{ character === ' ' ? '\u00a0' : character }}</span>
                        </h2>
                        <p class="hero-carousel-intro">{{ category.summary }}</p>
                    </div>
                </Transition>
            </div>
            <p class="hero-carousel-status" role="status">{{ category.label }}{{ t('，', ', ') }}{{ activeIndex + 1 }} / {{ categories.length }}</p>

            <div
                class="hero-carousel-stage"
                :class="{ 'hero-carousel-dragging': isDragging }"
                @pointerdown="startDrag"
                @pointermove="drag"
                @pointerup="finishDrag"
                @pointercancel="finishDrag"
                @lostpointercapture.self="finishDrag"
                @pointerleave="leaveStage"
                @dragstart.prevent
                @click.capture="preventDragClick"
            >
                <div
                    v-for="(slide, index) in categories"
                    :key="slide.route"
                    class="hero-carousel-slide"
                    :style="posterStyle(index)"
                    :aria-hidden="index === activeIndex ? undefined : true"
                >
                    <RouterLink class="hero-carousel-link" :to="{ name: slide.route }" :inert="index !== activeIndex" :aria-label="slide.action">
                        <span class="hero-cover-art">
                            <img :src="'./assets/' + slide.image" alt="" draggable="false" :style="{ objectPosition: slide.focus }">
                        </span>
                        <span class="hero-cover-heading">
                            <span v-if="lang === 'zh'" lang="en">{{ slide.english }}</span>
                            <strong>{{ slide.label }}</strong>
                            <span class="hero-cover-summary">{{ slide.summary }}</span>
                        </span>
                    </RouterLink>
                </div>
            </div>
            <p class="hero-carousel-count" aria-hidden="true">
                {{ String(activeIndex + 1).padStart(2, '0') }} / {{ String(categories.length).padStart(2, '0') }}
            </p>
            <div class="hero-carousel-controls" role="group" :aria-label="t('切換作品集卡片', 'Carousel controls')">
                <button class="hero-carousel-arrow hero-carousel-previous" type="button" :aria-label="t('上一張卡片', 'Previous slide')" @click="moveBy(-1)"></button>
                <div class="hero-carousel-dots" role="group" :aria-label="t('選擇分類', 'Choose a category')">
                    <button v-for="(item, index) in categories" :key="item.route" class="hero-carousel-dot" type="button" :aria-label="item.label" :aria-current="activeIndex === index ? 'true' : undefined" :title="item.label" @click="selectCategory(index)"></button>
                </div>
                <button class="hero-carousel-arrow" type="button" :aria-label="t('下一張卡片', 'Next slide')" @click="moveBy(1)"></button>
            </div>
        </aside>
    </div>
</template>

