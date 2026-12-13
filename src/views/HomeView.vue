<script setup>
import { computed } from 'vue'
import ProfileCard from '../components/ProfileCard.vue'
import ProjectCard from '../components/ProjectCard.vue'
import HeroCarousel from '../components/HeroCarousel.vue'
import { projects } from '../portfolio'
import { homeContent } from '../homeContent'
import { localize, t } from '../locale'

const featuredProjects = projects.filter(project => ['weather', 'elle-fashion', 'figma-portfolio'].includes(project.id))
const work = computed(() => localize(homeContent.work))
const about = computed(() => localize(homeContent.about))
const strengths = computed(() => homeContent.strengths.map(localize))
const contact = computed(() => localize(homeContent.contact))
</script>

<template>
    <section class="hero" :aria-label="t('個人自介', 'Introduction')">
        <HeroCarousel>
            <template #profile>
                <ProfileCard />
            </template>
        </HeroCarousel>
    </section>

    <section class="shell content-section" aria-labelledby="featured-title">
        <div class="section-heading">
            <div>
                <p class="eyebrow" lang="en">{{ work.eyebrow }}</p>
                <h2 id="featured-title">{{ work.title }}</h2>
            </div>
            <RouterLink class="text-action" :to="{ name: 'featured' }">{{ work.link }} <span aria-hidden="true">↗</span></RouterLink>
        </div>
        <div class="project-grid">
            <ProjectCard v-for="project in featuredProjects" :key="project.id" :project="project" />
        </div>
    </section>

    <section class="about-band" aria-labelledby="about-title">
        <div class="shell content-section">
            <div class="section-heading">
                <div>
                    <p class="eyebrow" lang="en">{{ about.eyebrow }}</p>
                    <h2 id="about-title">{{ about.title }}</h2>
                </div>
                <RouterLink class="text-action" :to="{ name: 'about' }">{{ about.link }} <span aria-hidden="true">↗</span></RouterLink>
            </div>
            <div class="about-grid">
                <article class="home-profile-card">
                    <h3>{{ about.profileTitle }}</h3>
                    <p>{{ about.bio }}</p>
                    <ul class="tags home-interest-tags" :aria-label="about.interestsLabel" role="list">
                        <li v-for="interest in about.interests" :key="interest">{{ interest }}</li>
                    </ul>
                </article>
                <section class="home-strengths-card" aria-labelledby="home-strengths-title">
                    <h3 id="home-strengths-title">{{ about.strengthsTitle }}</h3>
                    <ol class="home-strengths" role="list">
                        <li v-for="strength in strengths" :key="strength.number">
                            <span class="home-strength-number" aria-hidden="true">{{ strength.number }}</span>
                            <strong>{{ strength.title }}</strong>
                            <p>{{ strength.description }}</p>
                        </li>
                    </ol>
                </section>
            </div>
        </div>
    </section>

    <section class="shell content-section" aria-labelledby="contact-title">
        <div class="home-contact">
            <div>
                <p class="eyebrow" lang="en">{{ contact.eyebrow }}</p>
                <h2 id="contact-title">{{ contact.title }}</h2>
                <p class="home-contact-description">{{ contact.description }}</p>
            </div>
            <RouterLink class="button project-button-primary home-contact-button" :to="{ name: 'contact' }">
                {{ contact.link }} <span aria-hidden="true">↗</span>
            </RouterLink>
        </div>
    </section>
</template>

<style scoped>
.home-profile-card, .home-strengths-card, .home-contact {
    padding: clamp(18px, 2.6vw, 32px);
    border: 1px solid var(--line);
    border-radius: 14px;
    background: var(--surface);
}
.home-profile-card > p, .home-contact-description {
    margin-top: 9px;
    color: var(--muted);
    font-size: .94rem;
    line-height: 1.75;
}
.home-interest-tags { margin-top: 16px; }
.home-interest-tags li { border-radius: 999px; }

.home-strengths {
    display: grid;
    gap: 8px;
    margin: 12px 0 0;
    padding: 0;
    list-style: none;
}
.home-strengths li {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) minmax(0, 1.4fr); /* 每個階段將序號、標題與說明排在同一條列。 */
    align-items: baseline;
    gap: 6px 10px;
    padding: 10px 12px;
    border: 1px solid var(--line);
    border-radius: 9px;
    background: var(--surface-soft);
    font-size: .875rem;
}
.home-strength-number { color: var(--accent); font-weight: 700; }
.home-strengths li > p { color: var(--muted); line-height: 1.55; }

.home-contact { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px 24px; }
.home-contact h2 { font-size: clamp(1.7rem, 3.7vw, 2.55rem); line-height: 1.25; letter-spacing: -.035em; }
.home-contact-button { color: #fff; }

@media (width < 960px) {
    .home-strengths li { grid-template-columns: auto minmax(0, 1fr); }
    .home-strengths li > p { grid-column: 2; }
}
</style>

