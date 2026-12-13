<script setup>
import { onMounted, onUnmounted, ref, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import NavBar from './components/NavBar.vue'
import { t } from './locale'

const route = useRoute()

watchEffect(() => {
    document.documentElement.lang = t('zh-Hant', 'en')
    document.title = t('温嘉育｜個人作品集', 'Vincent Wen | Portfolio')
})

const showBackToTop = ref(false)

function updateBackToTop() {
    showBackToTop.value = window.scrollY > 400
}

function backToTop() {
    document.querySelector('.site-header .brand')?.focus({ preventScroll: true })
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
}

onMounted(() => {
    updateBackToTop()
    window.addEventListener('scroll', updateBackToTop, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', updateBackToTop))

function focusContent() {
    document.getElementById('main-content')?.focus()
}
</script>

<template>
    <a class="skip-link" href="#main-content" @click.prevent="focusContent">{{ t('跳到主要內容', 'Skip to main content') }}</a>
    <NavBar />
    <main id="main-content" tabindex="-1">
        <RouterView />
    </main>
    <button v-show="showBackToTop" class="button button-primary back-to-top" type="button" @click="backToTop">{{ t('回到頂端', 'Back to top') }} <span aria-hidden="true">↑</span></button>
    <footer class="footer">
        <div class="shell footer-inner">
            <span lang="en">© 2026 Vincent Wen</span>
            <RouterLink v-if="route.path !== '/' && !showBackToTop" to="/">
                {{ t('回到首頁', 'Back to home') }} <span aria-hidden="true">↑</span>
            </RouterLink>
        </div>
    </footer>
</template>

