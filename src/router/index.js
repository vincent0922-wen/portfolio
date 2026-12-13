import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import SkillsView from '../views/SkillsView.vue'
import ProjectDetailView from '../views/ProjectDetailView.vue'
import FeaturedView from '../views/FeaturedView.vue'
import AboutView from '../views/AboutView.vue'
import InterestsView from '../views/InterestsView.vue'
import ContactView from '../views/ContactView.vue'

export default createRouter({
    history: createWebHashHistory(),
    routes: [
        { path: '/', name: 'home', component: HomeView },
        { path: '/skills', name: 'skills', component: SkillsView },
        { path: '/projects', name: 'projects', redirect: { name: 'featured' } },
        { path: '/projects/:id', name: 'project-detail', component: ProjectDetailView },
        { path: '/featured', name: 'featured', component: FeaturedView },
        { path: '/about', name: 'about', component: AboutView },
        { path: '/interests', name: 'interests', component: InterestsView },
        { path: '/contact', name: 'contact', component: ContactView },
        { path: '/:pathMatch(.*)*', redirect: { name: 'home' } },
    ],
    scrollBehavior(_to, _from, savedPosition) {
        return savedPosition ?? { top: 0 }
    },
})

