<script setup>
import { t } from '../locale'
import { heroSlogan } from '../homeContent'
</script>

<template>
    <div class="profile">
        <p class="hero-topline">VINCENT WEN <span aria-hidden="true">|</span> PORTFOLIO</p>
        <h1>Hi, I’m<br><span>Vincent.</span></h1>
        <p class="profile-title">{{ t('温嘉育', 'Vincent Wen') }} <span aria-hidden="true">/</span> {{ t('前端開發・UI/UX 設計', 'Front-end Development & UI/UX Design') }}</p>
        <p class="profile-description">{{ t(heroSlogan.zh, heroSlogan.en) }}</p>
        <div class="hero-actions">
            <RouterLink class="button hero-cta" :to="{ name: 'featured' }">{{ t('探索作品', 'Explore my work') }} <span aria-hidden="true">↗</span></RouterLink>
        </div>
    </div>
</template>

