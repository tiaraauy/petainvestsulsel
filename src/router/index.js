// router/index.js
import { createRouter, createWebHistory } from 'vue-router'

// Import komponen-komponen
import Home from '@/views/Home.vue'
import Peta from '@/views/Peta.vue'
import ProfilDaerah from '@/views/ProfilDaerah.vue'
import ProjectDetail from '@/views/ProjectDetail.vue'
import Projects from '@/views/Projects.vue' // <- INI YANG BARU

const routes = [
  // Home page
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: 'Beranda - Peta Investasi Sulsel'
    }
  },
  
  {
    path: '/projects',
    name: 'Projects', // Nama: Projects (bukan ProjectDetail)
    component: Projects, // Component: Projects.vue
    meta: {
      title: 'Daftar Proyek - Peta Investasi Sulsel'
    }
  },
  
  // Halaman Detail Proyek (SATU SAJA, tidak perlu duplikat)
  {
    path: '/project/:id',
    name: 'ProjectDetail',
    component: ProjectDetail,
    props: true,
    meta: {
      title: 'Detail Proyek - Peta Investasi Sulsel'
    }
  },
  
  // Search Results page
  {
    path: '/search-results',
    name: 'SearchResults',
    component: () => import('@/views/SearchResults.vue'),
    meta: {
      title: 'Hasil Pencarian - Peta Investasi Sulsel'
    }
  },
  
  // Peta page
  {
    path: '/peta',
    name: 'Peta',
    component: Peta,
    meta: {
      title: 'Peta Interaktif - Peta Investasi Sulsel'
    }
  },
  
  // Sektor page
  {
    path: '/sektor',
    name: 'Sektor',
    component: () => import('@/views/Sektor.vue'),
    meta: {
      title: 'Sektor Prioritas - Peta Investasi Sulsel'
    }
  },

  {
    path: '/profil-daerah',
    name: 'ProfilDaerah',
    component: () => import('@/views/ProfilDaerah.vue'),
    meta: {
      title: 'Profil Daerah - Peta Investasi Sulsel'
    }
  },
  
  // Tambahkan route untuk detail wilayah
  {
    path: '/wilayah/:id',
    name: 'DetailWilayah',
    component: () => import('@/views/DetailWilayah.vue'),
    meta: {
      title: 'Detail Wilayah - Peta Investasi Sulsel'
    }
  },

  // Tentang page
  {
    path: '/tentang',
    name: 'Tentang',
    component: () => import('@/views/About.vue'),
    meta: {
      title: 'Tentang - Peta Investasi Sulsel'
    }
  },
  
  
  // Detail Proyek (perdaerah) dengan ID parameter
  {
    path: '/detail/:id',
    name: 'DetailProyek',
    component: () => import('@/views/DetailProyek.vue'),
    props: true,
    meta: {
      title: 'Detail Proyek - Peta Investasi Sulsel'
    }
  },
  
  // Detail Proyek dengan query parameter (alternatif)
  {
    path: '/detail',
    name: 'DetailProyekQuery',
    component: () => import('@/views/DetailProyek.vue'),
    meta: {
      title: 'Detail Proyek - Peta Investasi Sulsel'
    }
  },
  
  // Redirect semua route yang tidak dikenal ke home
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

// Middleware untuk mengubah title halaman
router.beforeEach((to, from, next) => {
  const defaultTitle = 'Peta Investasi Sulawesi Selatan'
  const pageTitle = to.meta.title || defaultTitle
  document.title = pageTitle
  next()
})

// Fungsi helper untuk navigasi
export const routerHelpers = {
  navigateToSearch: (query) => {
    router.push({
      name: 'SearchResults',
      query: { q: query }
    })
  },
  
  navigateToDetail: (id) => {
    router.push({
      name: 'ProjectDetail',
      params: { id: id }
    })
  },
  
  navigateToPetaWithLocation: (lat, lng, id, zoom = 15) => {
    router.push({
      name: 'Peta',
      query: {
        lat: lat,
        lng: lng,
        id: id,
        zoom: zoom,
        single: 'true'
      }
    })
  }
}

export default router