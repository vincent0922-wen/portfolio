<script setup>
import { useRoute } from 'vue-router'
import { lang, setLanguage, t } from '../locale'

const route = useRoute()
const links = [
    { name: 'home', zh: '首頁', en: 'Home' },
    { name: 'skills', zh: '專業技能', en: 'Skills' },
    { name: 'featured', zh: '精選作品', en: 'Projects' },
    { name: 'about', zh: '個人故事', en: 'About' },
    { name: 'interests', zh: '生活亮點', en: 'Lifestyle' },
    { name: 'contact', zh: '聯絡我', en: 'Contact' },
]
</script>

<template>
    <header class="site-header" :class="{ 'site-header-home': route.name === 'home', 'site-header-skills': route.name === 'skills' }">
        <div class="shell header-inner">
            <RouterLink class="brand" to="/" :aria-label="t('Vincent，回首頁', 'Vincent, return home')"><span class="brand-mark" aria-hidden="true">V</span> Vincent<span class="brand-period">.</span></RouterLink>
            <nav :aria-label="t('主要導覽', 'Main navigation')">
                <RouterLink v-for="link in links" :key="link.name" :to="{ name: link.name }">{{ t(link.zh, link.en) }}</RouterLink>
            </nav>
            <div class="site-language" role="group" :aria-label="t('網站語言', 'Site language')">
                <button type="button" lang="zh-Hant" :aria-pressed="lang === 'zh'" @click="setLanguage('zh')">中文</button>
                <button type="button" lang="en" aria-label="English" :aria-pressed="lang === 'en'" @click="setLanguage('en')">EN</button>
            </div>
        </div>
    </header>
</template>

