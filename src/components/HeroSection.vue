<template>
  <div class="hero-section">
    <div class="container">
      <div class="hero-content">
        <h1 class="hero-title">PETA PELUANG INVESTASI</h1>
        <p class="hero-subtitle">Sulawesi Selatan</p>
        <p class="hero-description">
          Platform digital untuk menampilkan informasi peluang investasi di seluruh wilayah Sulawesi Selatan secara visual dan interaktif.
        </p>
        
        <!-- Komponen Pencarian -->
        <div class="search-container">
          <div class="search-box">
            <div class="search-input-wrapper">
              <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="M21 21l-4.35-4.35"/>
              </svg>
              <input 
                type="text" 
                v-model="searchQuery"
                @keyup.enter="performSearch"
                placeholder="Cari data investasi berdasarkan wilayah, sektor, atau kata kunci..."
                class="search-input"
              >
            </div>
            <button @click="performSearch" class="search-button">
              Cari
            </button>
          </div>
          
          <!-- Filter Pencarian -->
          <div class="search-filters">
            <div class="filter-group">
              <label class="filter-label">Sektor:</label>
              <select v-model="selectedSector" class="filter-select">
                <option value="">Semua Sektor</option>
                <option value="pertanian">Pertanian</option>
                <option value="perikanan">Perikanan</option>
                <option value="industri">Industri</option>
                <option value="pariwisata">Pariwisata</option>
                <option value="infrastruktur">Infrastruktur</option>
              </select>
            </div>
            
            <div class="filter-group">
              <label class="filter-label">Wilayah:</label>
              <select v-model="selectedRegion" class="filter-select">
                <option value="">Semua Wilayah</option>
                <option value="makassar">Makassar</option>
                <option value="parepare">Parepare</option>
                <option value="palopo">Palopo</option>
                <option value="maros">Maros</option>
                <option value="gowa">Gowa</option>
              </select>
            </div>
          </div>
        </div>
        
        <!-- Quick Stats -->
        <div class="quick-stats">
          <div class="stat-item">
            <div class="stat-number">24</div>
            <div class="stat-label">Kabupaten/Kota</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">150+</div>
            <div class="stat-label">Peluang Investasi</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">12</div>
            <div class="stat-label">Sektor Prioritas</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const searchQuery = ref('')
const selectedSector = ref('')
const selectedRegion = ref('')

const performSearch = () => {
  if (!searchQuery.value.trim()) return
  
  router.push({
    path: '/search-results',
    query: {
      q: searchQuery.value,
      sector: selectedSector.value,
      region: selectedRegion.value
    }
  })
}
</script>

<style scoped>
.hero-section {
  background: linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%);
  color: white;
  padding: 10px 0 10px;
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" preserveAspectRatio="none"><path d="M0,0 L1000,0 L1000,100 L0,100" fill="white" opacity="0.05"/></svg>');
  background-size: cover;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  position: relative;
  z-index: 1;
}

.hero-content {
  text-align: center;
  max-width: 900px;
  margin: 0 auto;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 10px;
  letter-spacing: 1px;
}

.hero-subtitle {
  font-size: 1.8rem;
  color: #93c5fd;
  margin-bottom: 30px;
  font-weight: 300;
}

.hero-description {
  font-size: 1.2rem;
  line-height: 1.6;
  margin-bottom: 50px;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  color: #e5e7eb;
}

/* Search Container */
.search-container {
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  margin-bottom: 40px;
}

.search-box {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
}

.search-input-wrapper {
  flex: 1;
  position: relative;
}

.search-icon {
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  color: #6b7280;
}

.search-input {
  width: 100%;
  padding: 18px 20px 18px 60px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1.1rem;
  transition: all 0.3s;
}

.search-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.search-button {
  background: #1e40af;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0 40px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s;
}

.search-button:hover {
  background: #1e3a8a;
}

/* Search Filters */
.search-filters {
  display: flex;
  gap: 30px;
  justify-content: center;
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-label {
  color: #374151;
  font-weight: 600;
  font-size: 0.95rem;
}

.filter-select {
  padding: 10px 15px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: white;
  color: #374151;
  font-size: 0.95rem;
  min-width: 180px;
  cursor: pointer;
}

.filter-select:focus {
  outline: none;
  border-color: #3b82f6;
}

/* Quick Stats */
.quick-stats {
  display: flex;
  justify-content: center;
  gap: 60px;
  margin-top: 40px;
  padding-top: 40px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: #60a5fa;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 0.95rem;
  color: #d1d5db;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.4rem;
  }
  
  .search-box {
    flex-direction: column;
  }
  
  .search-button {
    padding: 18px;
  }
  
  .search-filters {
    flex-direction: column;
    align-items: stretch;
  }
  
  .quick-stats {
    flex-direction: column;
    gap: 30px;
  }
}
</style>