<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
    lang: { type: String, default: 'zh', validator: value => ['zh', 'en'].includes(value) },
})

const interests = [
    {
        id: 'fine-arts',
        image: 'lifestyle-fine-arts.jpg',
        enTag: '01 / FINE ARTS',
        zhTitle: '手繪創作與科班美學',
        enTitle: 'Fine Arts & Visual Foundation',
        zhDesc: '畢業於復興美工，曾深入鑽研素描、水彩、油畫與國畫創作，作品皆獲校內展入選並多次榮獲佳作肯定。這段科班訓練奠定了我對色彩敏銳度、光影立體感與版面構圖的直覺，並延伸應用於現代數位介面設計中。',
        enDesc: 'A graduate of Fu-Hsin Trade & Arts School with extensive training in sketching, watercolor, oil, and traditional ink painting—all selected for exhibitions with multiple merit awards. This fine arts foundation shapes my intuition for color, lighting, and composition in modern UI design.',
        zhTags: ['#復興美工', '#素描水彩', '#油畫國畫', '#美學底蘊'],
        enTags: ['#FineArts', '#Watercolor', '#OilAndInk', '#VisualDesign'],
    },
    {
        id: 'sports',
        image: 'badminton.png',
        enTag: '02 / SPORTS',
        zhTitle: '羽球競技與運動日常',
        enTitle: 'Badminton & Active Lifestyle',
        zhDesc: '享受羽球場上的快速反應與節奏變化，在攻防之間培養出良好的抗壓性與團隊協作思維；平時也透過籃球與游泳維持規律運動習慣，保持專注力與清晰思緒。',
        enDesc: 'Thriving on fast-paced rallies and dynamic court play in badminton, building resilience and teamwork. I also enjoy basketball and swimming to stay active, focused, and energized.',
        zhTags: ['#羽球', '#籃球', '#游泳', '#團隊默契'],
        enTags: ['#Badminton', '#Basketball', '#Swimming', '#Teamwork'],
    },
    {
        id: 'japan',
        image: 'japan.png',
        enTag: '03 / JAPAN',
        zhTitle: '日本旅遊與職人美學',
        enTitle: 'Japan Travel & Craftsmanship',
        zhDesc: '熱愛走訪日本城市與巷弄，習慣在旅途中觀察細膩的空間指標系統、平面設計與職人對細節的極致追求，將這份對「使用者體驗」的敏銳度轉化為日常設計養分。',
        enDesc: 'Passionate about exploring Japanese cities, observing thoughtful signage systems, graphic design, and the artisan spirit of perfection—turning everyday UX observations into design inspiration.',
        zhTags: ['#日本設計觀察', '#職人精神', '#空間動線'],
        enTags: ['#DesignObservation', '#Craftsmanship', '#UserExperience'],
    },
    {
        id: 'cinema',
        image: 'lifestyle-cinema.jpg',
        enTag: '04 / CINEMA',
        zhTitle: '電影與影集視覺賞析',
        enTitle: 'Cinema & Series Aesthetics',
        zhDesc: '喜歡沉浸在電影與影集的世界裡，特別留意導演的鏡頭語言、光影色彩配置與轉場節奏，常從中汲取網頁微互動與視覺層次的設計靈感。',
        enDesc: 'Enthusiastic about films and series, paying close attention to cinematography, color grading, and scene transitions to inspire visual hierarchy and web micro-interactions.',
        zhTags: ['#鏡頭語言', '#色彩光影', '#敘事節奏'],
        enTags: ['#Cinematography', '#ColorGrading', '#VisualStorytelling'],
    },
]

const english = computed(() => props.lang === 'en')
const expandedId = ref(interests[0].id) // 展開狀態獨立於語言，切換翻譯時保留選擇。

function toggleCard(id) {
    expandedId.value = expandedId.value === id ? null : id
}
</script>

<template>
    <div :lang="english ? 'en' : 'zh-Hant'">
        <div class="lifestyle-accordion">
            <article v-for="interest in interests" :key="interest.id" class="accordion-card" :class="{ 'accordion-card-expanded': expandedId === interest.id }">
                <img class="accordion-photo" :src="'./assets/sections/' + interest.image" alt="" decoding="async">
                <div class="accordion-content">
                    <h2 class="accordion-heading">
                        <button
                            :id="'lifestyle-trigger-' + interest.id" class="accordion-trigger" type="button"
                            :aria-controls="'lifestyle-panel-' + interest.id" :aria-expanded="expandedId === interest.id"
                            @click="toggleCard(interest.id)"
                        >
                            <span class="accordion-category" lang="en" aria-hidden="true">{{ interest.enTag }}</span>
                            <span class="accordion-title">{{ english ? interest.enTitle : interest.zhTitle }}</span>
                            <span class="accordion-icon" aria-hidden="true">{{ expandedId === interest.id ? '−' : '+' }}</span>
                        </button>
                    </h2>
                    <Transition name="accordion-detail">
                        <div
                            v-show="expandedId === interest.id" :id="'lifestyle-panel-' + interest.id" class="accordion-detail"
                            role="region" :aria-labelledby="'lifestyle-trigger-' + interest.id" :aria-hidden="expandedId !== interest.id"
                        >
                            <p>{{ english ? interest.enDesc : interest.zhDesc }}</p>
                            <ul class="accordion-tags" role="list">
                                <li v-for="tag in (english ? interest.enTags : interest.zhTags)" :key="tag">{{ tag }}</li>
                            </ul>
                        </div>
                    </Transition>
                </div>
            </article>
        </div>

        <div class="accordion-progress" role="group" :aria-label="english ? 'Choose a lifestyle card' : '選擇生活亮點卡片'">
            <button
                v-for="interest in interests" :key="interest.id" class="accordion-dot" type="button"
                :aria-label="english ? interest.enTitle : interest.zhTitle" :aria-controls="'lifestyle-panel-' + interest.id"
                :aria-current="expandedId === interest.id ? 'true' : undefined" @click="expandedId = interest.id"
            ></button>
        </div>
    </div>
</template>
