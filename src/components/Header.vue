<!-- components/Header.vue -->
<template>
  <header class="global-header">
    <div class="header-container">
      <!-- Logo -->
      <router-link to="/" class="logo">
        <span class="logo-text">INVESTSULSEL</span>
      </router-link>
      
      <!-- Desktop Navigation -->
      <nav class="nav-menu desktop">
        <router-link to="/" class="nav-link" :class="{ active: $route.path === '/' }">
          Beranda
        </router-link>
        <router-link to="/peta" class="nav-link" :class="{ active: $route.path === '/peta' }">
          Peta
        </router-link>
        <router-link to="/sektor" class="nav-link" :class="{ active: $route.path === '/sektor' }">
          Sektor
        </router-link>
        <router-link to="/profil-daerah" class="nav-link">
          Profil Daerah
        </router-link>
        <router-link to="/projects" class="nav-link" :class="{ active: $route.path === '/projects' }">
          Proyek
        </router-link>
        <router-link to="/tentang" class="nav-link" :class="{ active: $route.path === '/tentang' }">
          Tentang
        </router-link>
      </nav>
      
      <!-- Mobile Menu Button -->
      <button class="mobile-menu-btn" @click="toggleMobileMenu">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 12h18M3 6h18M3 18h18"/>
        </svg>
      </button>
    </div>
    
    <!-- Mobile Navigation Menu -->
    <div class="mobile-menu-overlay" :class="{ 'active': isMobileMenuOpen }" @click="closeMobileMenu"></div>
    
    <nav class="nav-menu mobile" :class="{ 'active': isMobileMenuOpen }">
      <router-link to="/" class="nav-link" :class="{ active: $route.path === '/' }" @click="closeMobileMenu">
        Beranda
      </router-link>
      <router-link to="/peta" class="nav-link" :class="{ active: $route.path === '/peta' }" @click="closeMobileMenu">
        Peta
      </router-link>
      <router-link to="/sektor" class="nav-link" :class="{ active: $route.path === '/sektor' }" @click="closeMobileMenu">
        Sektor
      </router-link>
      <router-link to="/profil-daerah" class="nav-link">
        Profil Daerah
      </router-link>
      <router-link to="/projects" class="nav-link" :class="{ active: $route.path === '/projects' }" @click="closeMobileMenu">
        Proyek
      </router-link>
      <router-link to="/tentang" class="nav-link" :class="{ active: $route.path === '/tentang' }" @click="closeMobileMenu">
        Tentang
      </router-link>
    </nav>
  </header>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isMobileMenuOpen = ref(false)

// Toggle mobile menu
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  // Prevent body scroll when menu is open
  document.body.style.overflow = isMobileMenuOpen.value ? 'hidden' : 'auto'
}

// Close mobile menu
const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  document.body.style.overflow = 'auto'
}

// Close menu when route changes
watch(() => route.path, () => {
  closeMobileMenu()
})

// Close menu on escape key
const handleEscapeKey = (event) => {
  if (event.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

// Add/remove event listener
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  document.addEventListener('keydown', handleEscapeKey)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleEscapeKey)
  document.body.style.overflow = 'auto' // Reset scroll
})
</script>

<style scoped>
.global-header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000000;
    background: rgba(15, 23, 42, 0.95);
    backdrop-filter: blur(10px);
    border-bottom: none !important;
}

.header-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Logo */
.logo {
  text-decoration: none;
  z-index: 1002;
}

.logo-text {
  font-size: 1.8rem;
  font-weight: 700;
  color: #60a5fa;
  letter-spacing: 1px;
}

/* Desktop Navigation */
.nav-menu.desktop {
  display: flex;
  gap: 40px;
}

.nav-menu.mobile {
  display: none;
}

.nav-link {
  color: #cbd5e1;
  text-decoration: none;
  font-size: 1rem;
  font-weight: 500;
  padding: 8px 0;
  position: relative;
  transition: color 0.3s;
  white-space: nowrap;
}

.nav-link:hover,
.nav-link.active {
  color: white;
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: #60a5fa;
  border-radius: 1px;
}

/* Mobile Menu Button */
.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  padding: 8px;
  z-index: 1002;
}

.mobile-menu-btn svg {
  width: 28px;
  height: 28px;
}

/* Mobile Menu Overlay */
.mobile-menu-overlay {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.mobile-menu-overlay.active {
  display: block;
  opacity: 1;
}

/* Responsive */
@media (max-width: 1200px) {
  .nav-menu.desktop {
    gap: 30px;
  }
}

@media (max-width: 768px) {
  .header-container {
    padding: 15px 20px;
  }
  
  .logo-text {
    font-size: 1.5rem;
  }
  
  /* Hide desktop menu, show mobile button */
  .nav-menu.desktop {
    display: none;
  }
  
  .mobile-menu-btn {
    display: block;
  }
  
  /* Mobile navigation menu */
  .nav-menu.mobile {
    position: fixed;
    top: 0;
    right: -100%;
    width: 280px;
    height: 100vh;
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    display: flex;
    flex-direction: column;
    gap: 0;
    padding: 100px 30px 30px;
    transition: right 0.3s ease;
    z-index: 1001;
    box-shadow: -5px 0 20px rgba(0, 0, 0, 0.3);
  }
  
  .nav-menu.mobile.active {
    right: 0;
  }
  
  .nav-menu.mobile .nav-link {
    padding: 15px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    width: 100%;
    font-size: 1.1rem;
  }
  
  .nav-menu.mobile .nav-link:last-child {
    border-bottom: none;
  }
  
  .nav-menu.mobile .nav-link.active::after {
    display: none;
  }
  
  .nav-menu.mobile .nav-link.active {
    background: rgba(96, 165, 250, 0.1);
    padding-left: 15px;
    border-radius: 8px;
  }
}

@media (max-width: 480px) {
  .header-container {
    padding: 12px 15px;
  }
  
  .logo-text {
    font-size: 1.3rem;
  }
  
  .nav-menu.mobile {
    width: 250px;
  }
}
</style>