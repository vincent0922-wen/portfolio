<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ProjectDetail from '../components/ProjectDetail.vue'
import { projects } from '../portfolio'
import { t } from '../locale'

const route = useRoute()
const project = computed(() => projects.find(item => item.id === route.params.id))
</script>

<template>
    <div class="shell inner-page">
        <RouterLink class="text-action back-link" :to="{ name: 'featured' }">← {{ t('回精選作品', 'Back to featured work') }}</RouterLink>
        <ProjectDetail v-if="project" :project="project" />
        <h1 v-else>{{ t('找不到這件作品', 'Project not found') }}</h1>
    </div>
</template>

