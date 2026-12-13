<script setup>
import { computed } from 'vue'
import { projectCategoryLabel } from '../portfolio'
import { localize, t } from '../locale'

const props = defineProps({ project: { type: Object, required: true } })
const project = computed(() => localize(props.project))
</script>

<template>
    <article>
        <header class="page-heading detail-heading">
            <p class="eyebrow">{{ projectCategoryLabel(project.category) }}</p>
            <h1>{{ project.title }}</h1>
            <p>{{ project.description }}</p>
            <ul class="tags" :aria-label="t('使用技術', 'Technologies used')">
                <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
            </ul>
        </header>
        <div class="detail-grid">
            <figure class="detail-figure">
                <img :src="project.image" :alt="t(project.title + '畫面', 'Screenshot of ' + project.title)">
            </figure>
            <div class="detail-notes">
                <h2>{{ t('作品重點', 'Project Highlights') }}</h2>
                <ul>
                    <li v-for="point in project.points" :key="point">{{ point }}</li>
                </ul>
                <a v-if="project.link" class="button button-primary" :href="project.link" target="_blank" rel="noopener"> {{ project.linkLabel }} ↗</a>
            </div>
        </div>
        <section v-if="project.breakdown" class="design-breakdown" aria-labelledby="design-breakdown-heading">
            <h2 id="design-breakdown-heading">{{ t('設計規範拆解', 'Design Breakdown') }}</h2>
            <div class="design-breakdown-grid">
                <article v-for="item in project.breakdown" :key="item.title" class="detail-notes">
                    <h3>{{ item.title }}</h3>
                    <p>{{ item.description }}</p>
                </article>
            </div>
        </section>
    </article>
</template>

