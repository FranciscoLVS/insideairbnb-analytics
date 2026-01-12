import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '../views/LandingPage.vue'
import LoginPage from '../views/LoginPage.vue'
import SignupPage from '../views/SignupPage.vue'
import HomePage from '../views/HomePage.vue'
import ProfilePage from '../views/ProfilePage.vue'
import DashboardPage from '../views/DashboardPage.vue'
import DataExplorerPage from '../views/DataExplorerPage.vue'
import MapsPage from '../views/MapsPage.vue'
import GraphsPage from '../views/GraphsPage.vue'
import AnomaliesPage from '../views/AnomaliesPage.vue'
import ComparisonPage from '../views/ComparisonPage.vue'

const routes = [
    {
        path: '/',
        name: 'Landing',
        component: LandingPage
    },
    {
        path: '/login',
        name: 'Login',
        component: LoginPage
    },
    {
        path: '/signup',
        name: 'Signup',
        component: SignupPage
    },
    {
        path: '/home',
        name: 'Home',
        component: HomePage,
        meta: { requiresAuth: true }
    },
    {
        path: '/profile',
        name: 'Profile',
        component: ProfilePage,
        meta: { requiresAuth: true }
    },
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: DashboardPage,
        meta: { requiresAuth: true }
    },
    {
        path: '/data-explorer',
        name: 'DataExplorer',
        component: DataExplorerPage,
        meta: { requiresAuth: true }
    },
    {
        path: '/maps',
        name: 'Maps',
        component: MapsPage,
        meta: { requiresAuth: true }
    },
    {
        path: '/graphs',
        name: 'Graphs',
        component: GraphsPage,
        meta: { requiresAuth: true }
    },
    {
        path: '/anomalies',
        name: 'Anomalies',
        component: AnomaliesPage,
        meta: { requiresAuth: true }
    },
    {
        path: '/comparison',
        name: 'Comparison',
        component: ComparisonPage,
        meta: { requiresAuth: true }
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

// Navigation guard para verificar autenticação
router.beforeEach((to, from, next) => {
    // Importar dinamicamente para evitar problemas de circular dependency
    const sessionData = localStorage.getItem('auth_session')
    let isAuthenticated = false

    if (sessionData) {
        try {
            const session = JSON.parse(sessionData)
            // Verificar se a sessão não expirou
            if (session.expiresAt && new Date(session.expiresAt) > new Date()) {
                isAuthenticated = true
            } else {
                // Limpar sessão expirada
                localStorage.removeItem('auth_session')
                localStorage.removeItem('auth_user')
                localStorage.removeItem('user')
            }
        } catch (e) {
            isAuthenticated = false
        }
    }

    if (to.meta.requiresAuth && !isAuthenticated) {
        next('/login')
    } else if ((to.name === 'Login' || to.name === 'Signup') && isAuthenticated) {
        // Se já está autenticado, redirecionar para home
        next('/home')
    } else {
        next()
    }
})

export default router
