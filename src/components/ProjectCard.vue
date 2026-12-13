<script setup>
import { computed } from 'vue'
import { projectCategoryLabel } from '../portfolio'
import { localize, t } from '../locale'
import ProjectStarIcon from './ProjectStarIcon.vue'

const props = defineProps({
    project: { type: Object, required: true },
    featuredLayout: Boolean,
})

const project = computed(() => localize(props.project))
const emit = defineEmits(['toggle-featured'])
</script>

<template>
    <article class="project-card" :class="{ 'featured-project-card': featuredLayout, 'featured-project-design': featuredLayout && project.type === 'design' }">
        <div class="project-cover" :class="'cover-' + project.id">
            <svg v-if="featuredLayout && project.coverCrop" class="project-cover-crop" :viewBox="`0 0 ${project.coverCrop.width} ${project.coverCrop.height}`" aria-hidden="true" focusable="false">
                <svg :width="project.coverCrop.width" :height="project.coverCrop.height" :viewBox="`0 ${project.coverCrop.startY} ${project.coverCrop.width} ${project.coverCrop.height}`" overflow="hidden">
                    <image :href="project.image" :width="project.coverCrop.width" :height="project.coverCrop.imageHeight" />
                </svg>
            </svg>
            <img v-else :src="project.image" alt="" loading="lazy">
        </div>
        <div class="project-body">
            <p class="project-category">{{ projectCategoryLabel(project.category) }}</p>
            <h3>
                <RouterLink :to="{ name: 'project-detail', params: { id: project.id } }">{{ project.title }}</RouterLink>
            </h3>
            <!-- 有獨立摘要的作品沿用摘要，其餘與精選分頁共用介紹。 -->
            <p class="project-summary">{{ featuredLayout ? project.description : (project.summary ?? project.description) }}</p>
            <ul v-if="featuredLayout && project.type === 'design' && project.designHighlights?.length" class="project-design-highlights">
                <li v-for="highlight in project.designHighlights" :key="highlight">{{ highlight }}</li>
            </ul>
            <ul class="tags" :aria-label="t('使用技術', 'Technologies used')">
                <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
            </ul>
            <div v-if="featuredLayout" class="project-actions featured-project-actions">
                <template v-if="project.type === 'frontend'">
                    <a v-if="project.demoUrl" class="button project-button-primary" :href="project.demoUrl" target="_blank" rel="noopener">Live Demo <span aria-hidden="true">↗</span></a>
                    <button v-else class="button project-button-primary" type="button" disabled :aria-label="t('Live Demo（連結尚未提供）', 'Live Demo (link unavailable)')">Live Demo <span aria-hidden="true">↗</span></button>
                    <a v-if="project.githubUrl" class="button project-button-secondary" :href="project.githubUrl" target="_blank" rel="noopener">{{ t('GitHub 原始碼', 'GitHub Source') }}</a>
                </template>
                <template v-else>
                    <a v-if="project.demoUrl" class="button project-button-primary" :href="project.demoUrl" target="_blank" rel="noopener">{{ t('查看 Figma 原型', 'View Figma Prototype') }} <span aria-hidden="true">↗</span></a>
                    <button v-else class="button project-button-primary" type="button" disabled :aria-label="t('查看 Figma 原型（連結尚未提供）', 'View Figma prototype (link unavailable)')">{{ t('查看 Figma 原型', 'View Figma Prototype') }} <span aria-hidden="true">↗</span></button>
                    <RouterLink class="button project-button-secondary" :to="{ name: 'project-detail', params: { id: project.id } }">{{ t('設計規範拆解', 'Design Breakdown') }}</RouterLink>
                </template>
            </div>
            <div v-else class="project-actions featured-project-actions home-project-actions">
                <a v-if="project.demoUrl" class="button project-button-primary" :href="project.demoUrl" target="_blank" rel="noopener">
                    {{ project.type === 'design' ? t('Figma 原型', 'Figma Prototype') : 'Live Demo' }} <span aria-hidden="true">↗</span>
                </a>
                <a v-if="project.githubUrl" class="button project-button-secondary" :href="project.githubUrl" target="_blank" rel="noopener">GitHub</a>
                <button
                    v-else-if="project.type === 'frontend'" class="button project-button-secondary" type="button" disabled
                    :title="t('GitHub 連結尚未提供', 'GitHub link unavailable')"
                    :aria-label="t('GitHub 連結尚未提供', 'GitHub link unavailable')"
                >GitHub</button>
            </div>
            <p v-if="project.type === 'frontend' && project.demoNote" class="project-link-note">
                {{ project.demoNote }}
            </p>
        </div>
        <button
            v-if="featuredLayout"
            class="project-feature-toggle"
            type="button"
            :aria-label="t('精選：', 'Feature project: ') + project.title"
            :aria-pressed="project.isFeatured"
            :title="project.isFeatured ? t('移出精選', 'Remove from My Picks') : t('加入精選', 'Add to My Picks')"
            @click="emit('toggle-featured')"
        >
            <ProjectStarIcon />
        </button>
    </article>
</template>

