<script setup>
import { computed, ref } from 'vue'
import ProjectCard from '../components/ProjectCard.vue'
import ProjectStarIcon from '../components/ProjectStarIcon.vue'
import { projectCategories, projectCategoryLabel, projects } from '../portfolio'
import { t } from '../locale'

const storageKey = 'vincent-portfolio-featured-projects'
const visibleFrontendLimit = 4
const activeFilter = ref('featured')
const expanded = ref(false)

let savedFeatured = {}
try {
    savedFeatured = JSON.parse(localStorage.getItem(storageKey) ?? '{}') ?? {}
} catch {
    // 儲存資料無法讀取時，使用作品原本的精選設定。
}

const projectList = ref(projects.map(project => {
    const saved = savedFeatured[project.id]
    return { ...project, isFeatured: typeof saved === 'boolean' ? saved : project.isFeatured }
}))

const featuredCount = computed(() => projectList.value.filter(project => project.isFeatured).length)
const filters = computed(() => [
    { id: 'featured', label: `${t('我的精選', 'My Picks')} (${featuredCount.value})` },
    ...Object.keys(projectCategories).map(id => ({ id, label: projectCategoryLabel(id) })),
    { id: 'all', label: `${t('全部作品', 'All Projects')} (${projectList.value.length})` },
])

const filteredProjects = computed(() => {
    if (activeFilter.value === 'all') return projectList.value
    if (activeFilter.value === 'featured') return projectList.value.filter(project => project.isFeatured)
    return projectList.value.filter(project => project.category === activeFilter.value)
})

const frontendProjects = computed(() => filteredProjects.value.filter(project => project.type === 'frontend'))
const designProjects = computed(() => filteredProjects.value.filter(project => project.type === 'design'))
const canExpand = computed(() => ['featured', 'all'].includes(activeFilter.value)
    && frontendProjects.value.length > visibleFrontendLimit) // 只有總覽需要收合。
const remainingFrontendCount = computed(() => frontendProjects.value.length - visibleFrontendLimit)
const visibleFrontend = computed(() => canExpand.value && !expanded.value
    ? frontendProjects.value.slice(0, visibleFrontendLimit)
    : frontendProjects.value)

function selectFilter(filter) {
    if (activeFilter.value === filter) return
    activeFilter.value = filter
    expanded.value = false // 切換分類後恢復預設收合。
}

function toggleFeatured(project) {
    project.isFeatured = !project.isFeatured
    const selections = Object.fromEntries(projectList.value.map(item => [item.id, item.isFeatured]))

    try {
        localStorage.setItem(storageKey, JSON.stringify(selections))
    } catch {
        // 無法寫入時，當前頁面仍可切換星星。
    }
}
</script>

<template>
    <div class="section-page featured-projects-page">
        <div class="shell inner-page">
            <header class="page-heading section-page-heading featured-projects-heading">
                <p class="eyebrow section-badge">Featured Projects</p>
                <h1>{{ t('精選作品集預覽', 'Featured Work') }}</h1>
            </header>

            <div class="project-filters" role="group" :aria-label="t('作品分類篩選', 'Filter projects')">
                <button v-for="filter in filters" :key="filter.id" class="project-filter" type="button" :aria-pressed="activeFilter === filter.id" @click="selectFilter(filter.id)">
                    <ProjectStarIcon v-if="filter.id === 'featured'" class="project-filter-star" />
                    {{ filter.label }}
                </button>
            </div>

            <p class="project-filter-status" role="status">{{ t(`符合分類的作品共 ${filteredProjects.length} 件`, `Matching projects: ${filteredProjects.length}`) }}</p>
            <p v-if="!filteredProjects.length" class="project-filter-empty">
                {{ activeFilter === 'featured'
                    ? t('目前沒有精選作品。可到「全部作品」點選星星加入。', 'No picks yet. Open All Projects and select a star to add one.')
                    : t('這個分類目前沒有作品。', 'There are no projects in this category.') }}
            </p>

            <section v-if="frontendProjects.length" class="featured-group" aria-labelledby="frontend-projects-heading">
                <h2 id="frontend-projects-heading">{{ t('前端實作', 'Front-end Projects') }}</h2>
                <TransitionGroup id="frontend-projects" name="project-filter-motion" tag="div" class="featured-frontend-grid" appear>
                    <ProjectCard v-for="project in visibleFrontend" :key="project.id" :project="project" featured-layout @toggle-featured="toggleFeatured(project)" />
                </TransitionGroup>
                <div v-if="canExpand" class="project-expand">
                    <button type="button" class="button project-button-secondary" :aria-expanded="expanded" aria-controls="frontend-projects" @click="expanded = !expanded">
                        {{ expanded ? t('收合部分作品', 'Show fewer projects') : t(`展開更多前端實作 (+${remainingFrontendCount})`, `Show more front-end projects (+${remainingFrontendCount})`) }}
                        <span aria-hidden="true">{{ expanded ? '↑' : '↓' }}</span>
                    </button>
                </div>
            </section>

            <section v-if="designProjects.length" class="featured-group" aria-labelledby="design-projects-heading">
                <h2 id="design-projects-heading">{{ t('UI/UX 介面設計', 'UI/UX Design') }}</h2>
                <TransitionGroup name="project-filter-motion" tag="div" class="featured-design-list" appear>
                    <ProjectCard v-for="project in designProjects" :key="project.id" :project="project" featured-layout @toggle-featured="toggleFeatured(project)" />
                </TransitionGroup>
            </section>
        </div>
    </div>
</template>
