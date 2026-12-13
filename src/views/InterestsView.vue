<script setup>
import LifestyleAccordion from '../components/LifestyleAccordion.vue'
import { lang, t } from '../locale'
</script>

<template>
    <div class="section-page lifestyle-page">
        <div class="shell inner-page">
            <header class="page-heading section-page-heading">
                <p class="eyebrow section-badge" lang="en">Personal Touch</p>
                <h1>{{ t('個人興趣與生活亮點', 'Personal Interests & Lifestyle Highlights') }}</h1>
                <p>{{ t('工作之外的熱情與生活體驗，形塑了我對細節的專注與團隊合作思維。', 'Life beyond work shapes my eye for detail and the way I collaborate.') }}</p>
            </header>
            <LifestyleAccordion :lang="lang" />
        </div>
    </div>
</template>
