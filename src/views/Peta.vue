<template>
  <div class="peta-page">
    <main class="main-content">
      <div class="header">
        <div class="header-content">
          <div class="header-main">
            <router-link to="/" class="back-link">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Kembali ke Beranda
            </router-link>
            <div class="header-title">
              <h1>Peta Investasi Sulawesi Selatan</h1>
              <p>Visualisasi Data Peluang Investasi Berbasis Geospasial</p>
            </div>
          </div>
          <div class="header-stats">
            <div class="stat">
              <div class="stat-value">{{ markerData.length }}</div>
              <div class="stat-label">Total Data</div>
            </div>
            <div class="stat">
              <div class="stat-value">{{ activeFilters.length }}</div>
              <div class="stat-label">Sektor Aktif</div>
            </div>
          </div>
        </div>
      </div>
      <!-- Main Layout -->
      <div class="layout-container">
        <!-- Left Panel - Filter & Controls -->
        <aside class="control-panel">
          <!-- Search Box -->
          <div class="search-section">
            <div class="search-container">
              <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="M21 21l-4.35-4.35"/>
              </svg>
              <input 
                v-model="searchQuery"
                placeholder="Cari lokasi atau deskripsi..."
                class="search-input"
                @keyup.enter="handleSearch"
              />
            </div>
          </div>

          <!-- Filter Section -->
          <div class="filter-section">
            <div class="section-header">
              <h3>Filter Berdasarkan Sektor</h3>
              <div class="filter-actions">
                <button @click="selectAllFilters" class="action-btn small">
                  Pilih Semua
                </button>
                <button @click="clearAllFilters" class="action-btn small danger">
                  Hapus
                </button>
              </div>
            </div>
            
            <div class="filter-grid">
              <div
                v-for="sektor in sektorList" 
                :key="sektor"
                class="filter-card"
                :class="{ active: activeFilters.includes(sektor) }"
                @click="toggleFilter(sektor)"
              >
                <div class="filter-icon" :style="{ background: getSektorColor(sektor) }">
                  <!-- PERTANIAN -->
                  <svg v-if="sektor === 'Pertanian'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                    <path d="M2 17l10 5 10-5"/>
                  </svg>

                  <!-- PERKEBUNAN -->
                  <svg v-else-if="sektor === 'Perkebunan'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 22V8"/>
                    <circle cx="12" cy="5" r="4"/>
                  </svg>

                  <!-- PERIKANAN -->
                  <svg v-else-if="sektor === 'Perikanan'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                  </svg>

                  <!-- PETERNAKAN -->
                  <svg v-else-if="sektor === 'Peternakan'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 10l9-7 9 7v11H3V10z"/>
                    <path d="M9 21v-6h6v6"/>
                  </svg>

                  <!-- PERTAMBANGAN -->
                  <svg v-else-if="sektor === 'Pertambangan'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M14.5 17.5L3 6"/>
                    <path d="M13 19l-2-2"/>
                  </svg>

                  <!-- INDUSTRI -->
                  <svg v-else-if="sektor === 'Industri'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="9" width="18" height="13" rx="2"/>
                    <line x1="9" x2="9" y1="22" y2="12"/>
                    <line x1="15" x2="15" y1="22" y2="12"/>
                  </svg>

                  <!-- PERDAGANGAN -->
                  <svg v-else-if="sektor === 'Perdagangan'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="7" width="20" height="15" rx="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                  </svg>

                  <!-- PARIWISATA -->
                  <svg v-else-if="sektor === 'Pariwisata'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 6v6l4 2"/>
                  </svg>
                </div>
                <div class="filter-content">
                  <h4>{{ sektor }}</h4>
                  <span class="filter-count">
                    {{ getSektorCount(sektor) }} data
                  </span>
                </div>
                <div class="filter-check">
                  <svg v-if="activeFilters.includes(sektor)" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <!-- Stats Panel -->
          <div class="stats-panel">
            <div class="stats-header">
              <h4>Ringkasan Data</h4>
            </div>
            <div class="stats-grid">
              <div class="stat-item">
                <div class="stat-indicator" style="background: linear-gradient(135deg, #3b82f6, #1e40af);"></div>
                <div class="stat-info">
                  <div class="stat-number">{{ markerData.length }}</div>
                  <div class="stat-title">Total Peluang</div>
                </div>
              </div>
              <div class="stat-item">
                <div class="stat-indicator" style="background: linear-gradient(135deg, #10b981, #059669);"></div>
                <div class="stat-info">
                  <div class="stat-number">{{ filteredMarkers.length }}</div>
                  <div class="stat-title">Tampil</div>
                </div>
              </div>
              <div class="stat-item">
                <div class="stat-indicator" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed);"></div>
                <div class="stat-info">
                  <div class="stat-number">{{ activeFilters.length }}</div>
                  <div class="stat-title">Filter Aktif</div>
                </div>
              </div>
              <div class="stat-item">
                <div class="stat-indicator" style="background: linear-gradient(135deg, #f59e0b, #d97706);"></div>
                <div class="stat-info">
                  <div class="stat-number">{{ uniqueKabupaten.length }}</div>
                  <div class="stat-title">Kabupaten/Kota</div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <!-- Main Panel - Map & Results -->
        <div class="main-panel">
          <!-- Map Section -->
          <div class="map-section">
            <div class="map-header">
              <h3>Peta Interaktif Sulawesi Selatan</h3>
              <div class="map-controls">
                <button class="control-btn" @click="resetView">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0"/>
                    <path d="M9 12h6M12 9v6"/>
                  </svg>
                  Reset View
                </button>
                <button class="control-btn" @click="toggleLegend">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>
                    <path d="M22 12A10 10 0 0 0 12 2v10z"/>
                  </svg>
                  History
                </button>
              </div>
            </div>
            <div class="map-container">
              <div class="map-wrapper">
                <PetaLeaflet
                  :markers="filteredMarkers"
                  :active-filters="activeFilters"
                  ref="petaComponent"
                />
              </div>
            </div>
          </div>

          <!-- Results Section - FIXED HEIGHT -->
          <div class="results-section">
            <div class="results-header">
              <div class="results-title">
                <h3>Hasil Pencarian</h3>
                <span class="results-count">{{ filteredMarkers.length }} data ditemukan</span>
              </div>
              <div class="sort-controls">
                <select v-model="sortBy" class="sort-select" @change="handleSortChange">
                  <option value="name">Nama A-Z</option>
                  <option value="value">Nilai Investasi</option>
                  <option value="sector">Sektor</option>
                </select>
              </div>
            </div>

            <div class="results-container">
              <!-- Empty State -->
              <div v-if="filteredMarkers.length === 0" class="empty-state">
                <div class="empty-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="8"/>
                    <path d="M21 21l-4.35-4.35"/>
                    <line x1="15" y1="9" x2="9" y2="15"/>
                    <line x1="9" y1="9" x2="15" y2="15"/>
                  </svg>
                </div>
                <h4>Tidak ada hasil ditemukan</h4>
                <p>Coba ubah filter atau kata kunci pencarian</p>
                <button @click="clearAllFilters" class="reset-btn">
                  Reset Semua Filter
                </button>
              </div>

              <!-- Results List - SCROLLABLE SECTION -->
              <div v-else class="results-list">
                <div
                  v-for="(location, index) in sortedMarkers" 
                  :key="location.id"
                  class="result-card"
                  @click="zoomToLocation(location)"
                  :class="{ highlight: highlightedLocation === location.id }"
                >
                  <div class="card-header">
                    <div class="card-badge" :style="{ background: getSektorColor(location.sektor) }">
                      <span class="badge-text">{{ location.sektor }}</span>
                    </div>
                    <div class="card-number">#{{ index + 1 }}</div>
                  </div>
                  
                  <div class="card-body">
                    <div class="card-content">
                      <h4>{{ location.nama }}</h4>
                      <p class="card-desc">
                        {{ location.deskripsi?.substring(0, 100) || 'Tidak ada deskripsi tersedia' }}
                        {{ location.deskripsi?.length > 100 ? '...' : '' }}
                      </p>
                      <div class="card-meta">
                        <span class="meta-item">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                            <circle cx="12" cy="10" r="3"/>
                          </svg>
                          {{ location.jenis }}
                        </span>
                        <span class="meta-item">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                          </svg>
                          {{ location.nilai }}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <!-- BUTTON YANG LEBIH PROPORSIONAL -->
                  <div class="card-footer">
                    <button class="detail-btn" @click.stop="viewDetail(location)">
                      Detail
                    </button>
                    <button class="locate-btn" @click.stop="zoomToLocation(location)">
                      Tunjuk di Peta
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { dataSulsel } from '@/data/sulselData.js'
import PetaLeaflet from '@/components/PetaLeaflet.vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const petaComponent = ref(null)

// Data
const markerData = ref(dataSulsel)
const activeFilters = ref([])
const searchQuery = ref('')
const sortBy = ref('name')
const highlightedLocation = ref(null)
const showLegend = ref(false)

// Sektor List
const sektorList = computed(() => {
  return [...new Set(markerData.value.map(item => item.sektor).filter(Boolean))]
})

// Computed
const filteredMarkers = computed(() => {
  let result = markerData.value
  
  if (activeFilters.value.length > 0) {
    result = result.filter(item => activeFilters.value.includes(item.sektor))
  }
  
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(item => 
      item.nama?.toLowerCase().includes(q) ||
      item.sektor?.toLowerCase().includes(q) ||
      item.deskripsi?.toLowerCase().includes(q)
    )
  }
  
  return result
})

const sortedMarkers = computed(() => {
  const markers = [...filteredMarkers.value]
  
  switch (sortBy.value) {
    case 'name':
      return markers.sort((a, b) => a.nama?.localeCompare(b.nama))
    case 'value':
      return markers.sort((a, b) => {
        const valA = parseValue(a.nilai)
        const valB = parseValue(b.nilai)
        return valB - valA
      })
    case 'sector':
      return markers.sort((a, b) => a.sektor?.localeCompare(b.sektor))
    default:
      return markers
  }
})

const uniqueKabupaten = computed(() => {
  const kabupatens = markerData.value.map(item => item.jenis || item.nama?.split(' ')[0])
  return [...new Set(kabupatens.filter(Boolean))]
})

// Helper functions
const parseValue = (value) => {
  if (!value) return 0
  const num = value.replace(/[^0-9]/g, '')
  return parseInt(num) || 0
}

const getSektorCount = (sektor) => {
  return markerData.value.filter(item => item.sektor === sektor).length
}

const getSektorColor = (sektor) => {
  const colors = {
    'Pertanian': '#10b981',
    'Perkebunan': '#84cc16',
    'Perikanan': '#0ea5e9',
    'Peternakan': '#8b5cf6',
    'Pertambangan': '#f59e0b',
    'Industri': '#ef4444',
    'Perdagangan': '#3b82f6',
    'Pariwisata': '#ec4899'
  }
  return colors[sektor] || '#6b7280'
}

// Methods
const toggleFilter = (sektor) => {
  const idx = activeFilters.value.indexOf(sektor)
  if (idx === -1) {
    activeFilters.value.push(sektor)
  } else {
    activeFilters.value.splice(idx, 1)
  }
}

const selectAllFilters = () => {
  activeFilters.value = [...sektorList]
}

const clearAllFilters = () => {
  activeFilters.value = []
  searchQuery.value = ''
}

const zoomToLocation = (location) => {
  highlightedLocation.value = location.id
  window.dispatchEvent(new CustomEvent('focus-location', {
    detail: { lat: location.lat, lng: location.lng, zoom: 13 }
  }))
  
  setTimeout(() => {
    if (highlightedLocation.value === location.id) {
      highlightedLocation.value = null
    }
  }, 3000)
}

window.addEventListener('focus-single-location', (event) => {
  console.log('Event diterima di parent:', event.detail)
  // Event akan diteruskan ke PetaLeaflet component
})

const viewDetail = (location) => {
  router.push({
    name: 'DetailProyek',
    params: { id: location.id }
  })
}

const resetView = () => {
  window.dispatchEvent(new CustomEvent('reset-map-view'))
}

const toggleLegend = () => {
  showLegend.value = !showLegend.value
  
  // Dispatch event untuk toggle legend di peta
  window.dispatchEvent(new CustomEvent('toggle-legend', { 
    detail: { 
      show: showLegend.value,
      sektorList: sektorList.map(sektor => ({
        name: sektor,
        color: getSektorColor(sektor),
        count: getSektorCount(sektor)
      }))
    }
  }))
  
  // Tampilkan feedback
  if (showLegend.value) {
    console.log('Legenda ditampilkan')
  } else {
    console.log('Legenda disembunyikan')
  }
}

const handleSearch = () => {
  // Trigger search secara manual
  console.log('Mencari dengan keyword:', searchQuery.value)
}

const handleSortChange = () => {
  console.log('Sorting diubah ke:', sortBy.value)
}

</script>

<style scoped>
.peta-page {
  background: #f8fafc;
  padding: 0;
  padding-top: 70px;
}

/* HEADER */
.header {
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  color: white;
  padding: 20px 30px;
  position: relative;
  overflow: hidden;
  width: 100%;
}

.header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0,100 L100,0 L100,100 Z" fill="rgba(255,255,255,0.03)"/></svg>');
  background-size: cover;
}

.header-content {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1600px;
  margin: 0 auto;
}

.header-main {
  flex: 1;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #cbd5e1;
  text-decoration: none;
  font-size: 0.9rem;
  margin-bottom: 8px;
  padding: 6px 0;
  transition: color 0.3s;
}

.back-link:hover {
  color: #60a5fa;
}

.back-link svg {
  width: 18px;
  height: 18px;
}

.header-title h1 {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 4px;
  color: white;
  line-height: 1.2;
}

.header-title p {
  color: #94a3b8;
  font-size: 0.9rem;
  line-height: 1.3;
}

.header-stats {
  display: flex;
  gap: 20px;
}

.stat {
  text-align: center;
}

.stat-value {
  font-size: 1.6rem;
  font-weight: 700;
  color: #f8fafc;
  margin-bottom: 2px;
  line-height: 1;
}

.stat-label {
  color: #cbd5e1;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  white-space: nowrap;
}

/* MAIN LAYOUT */
.main-content {
  padding: 20px 30px;
  max-width: 1600px;
  margin: 0 auto;
  overflow: visible;
}

.layout-container {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 20px;
  min-height: 0;
}

/* CONTROL PANEL */
.control-panel {
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: auto;
  overflow: visible;
}

/* Search Section */
.search-section {
  background: white;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.search-container {
  position: relative;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  color: #94a3b8;
}

.search-input {
  width: 100%;
  padding: 12px 16px 12px 42px;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 0.9rem;
  color: #1e293b;
  background: white;
  transition: all 0.3s;
}

.search-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
}

.search-input::placeholder {
  color: #94a3b8;
}

/* Filter Section */
.filter-section {
  background: white;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  flex: none;
  display: block;
  height: auto;
  min-height: auto;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-header h3 {
  color: #1e293b;
  font-size: 1rem;
  font-weight: 600;
}

.filter-actions {
  display: flex;
  gap: 6px;
}

.action-btn.small {
  padding: 6px 10px;
  font-size: 0.8rem;
  background: #f1f5f9;
  color: #475569;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.action-btn.small:hover {
  background: #e2e8f0;
  transform: translateY(-1px);
}

.action-btn.small.danger {
  background: #fee2e2;
  color: #dc2626;
  border-color: #fecaca;
}

.action-btn.small.danger:hover {
  background: #fecaca;
}

.filter-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  flex: 1;
  overflow-y: visible;
  padding-right: 0;
  height: auto;
}

.filter-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s;
  background: white;
}

.filter-card:hover {
  border-color: #cbd5e1;
  transform: translateX(4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.filter-card.active {
  border-color: #3b82f6;
  background: #eff6ff;
}

.filter-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: var(--sektor-color);
}

.filter-icon svg {
  width: 22px;
  height: 22px;
  color: white;
  stroke-width: 1.5;
}

.filter-content {
  flex: 1;
  min-width: 0;
}

.filter-content h4 {
  color: #1e293b;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 2px;
}

.filter-count {
  color: #64748b;
  font-size: 0.8rem;
}

.filter-check {
  width: 20px;
  height: 20px;
  border: 2px solid #cbd5e1;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.filter-card.active .filter-check {
  background: #3b82f6;
  border-color: #3b82f6;
}

.filter-card.active .filter-check svg {
  color: white;
  width: 14px;
  height: 14px;
}

/* Stats Panel */
.stats-panel {
  background: white;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.stats-header {
  margin-bottom: 16px;
}

.stats-header h4 {
  color: #1e293b;
  font-size: 1rem;
  font-weight: 600;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.stat-indicator {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  flex-shrink: 0;
}

.stat-info {
  flex: 1;
}

.stat-number {
  font-size: 1.1rem;
  font-weight: 700;
  color: #1e293b;
  line-height: 1;
}

.stat-title {
  font-size: 0.8rem;
  color: #64748b;
  margin-top: 2px;
}

/* MAIN PANEL */
.main-panel {
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow: visible;
}

/* Map Section */
.map-section {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  flex: 0 0 50%;
  min-height: 0;
  max-height: 80vh;
}

.map-header {
  padding: 16px 20px;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f8fafc;
  border-radius: 12px 12px 0 0;
}

.map-header h3 {
  color: #1e293b;
  font-size: 1.1rem;
  font-weight: 600;
}

.map-controls {
  display: flex;
  gap: 10px;
}

.control-btn {
  padding: 8px 14px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  color: #475569;
  font-size: 0.85rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s;
  white-space: nowrap;
}

.control-btn:hover {
  background: #f1f5f9;
  border-color: #cbd5e1;
  transform: translateY(-1px);
}

.control-btn svg {
  width: 16px;
  height: 16px;
}

.map-container {
  padding: 16px;
  flex: 1;
}

.map-wrapper {
  width: 100%;
  border-radius: 8px;
}

/* RESULTS SECTION */
.results-section {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  height: 555px;
}

.results-header {
  padding: 16px 20px;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f8fafc;
  border-radius: 12px 12px 0 0;
  flex-shrink: 0;
}

.results-title {
  display: flex;
  align-items: center;
  gap: 10px;
}

.results-title h3 {
  color: #1e293b;
  font-size: 1.1rem;
  font-weight: 600;
}

.results-count {
  background: #e0f2fe;
  color: #0369a1;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.sort-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sort-select {
  padding: 8px 12px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  background: white;
  color: #475569;
  font-size: 0.85rem;
  cursor: pointer;
  min-width: 140px;
}

.sort-select:focus {
  outline: none;
  border-color: #3b82f6;
}

.results-container {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  min-height: 0;
}

/* Empty State */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;
  color: #64748b;
}

.empty-icon {
  width: 60px;
  height: 60px;
  background: #f1f5f9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.empty-icon svg {
  width: 32px;
  height: 32px;
  color: #94a3b8;
}

.empty-state h4 {
  color: #1e293b;
  font-size: 1.2rem;
  margin-bottom: 8px;
  font-weight: 600;
}

.empty-state p {
  color: #64748b;
  margin-bottom: 20px;
  max-width: 350px;
  font-size: 0.9rem;
}

.reset-btn {
  padding: 10px 20px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.reset-btn:hover {
  background: #2563eb;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
}

/* Results List */
.results-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: fit-content;
}

.result-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.result-card:hover {
  border-color: #cbd5e1;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.result-card.highlight {
  border-color: #3b82f6;
  background: #eff6ff;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-badge {
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  background: var(--sektor-color);
}

.badge-text {
  color: white;
}

.card-number {
  color: #94a3b8;
  font-size: 0.85rem;
  font-weight: 600;
}

.card-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.card-content {
  flex: 1;
  min-width: 0;
}

.card-content h4 {
  color: #1e293b;
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 6px;
  line-height: 1.3;
}

.card-desc {
  color: #64748b;
  font-size: 0.85rem;
  line-height: 1.4;
  margin-bottom: 10px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-meta {
  display: flex;
  gap: 16px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #64748b;
  font-size: 0.8rem;
  white-space: nowrap;
}

.meta-item svg {
  width: 14px;
  height: 14px;
}

/* BUTTONS */
.card-footer {
  display: flex;
  gap: 10px;
  margin-top: 8px;
}

.detail-btn,
.locate-btn {
  flex: 1;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: all 0.2s;
  white-space: nowrap;
  height: 38px;
}

.detail-btn {
  background: #f1f5f9;
  color: #475569;
  border: 1px solid #e2e8f0;
}

.detail-btn:hover {
  background: #e2e8f0;
}

.locate-btn {
  background: #3b82f6;
  color: white;
  border: none;
}

.locate-btn:hover {
  background: #2563eb;
}

/* SCROLLBARS */
.control-panel::-webkit-scrollbar,
.results-container::-webkit-scrollbar {
  width: 6px;
}

.control-panel::-webkit-scrollbar-track,
.results-container::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 3px;
}

.control-panel::-webkit-scrollbar-thumb,
.results-container::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 3px;
}

.control-panel::-webkit-scrollbar-thumb:hover,
.results-container::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .header {
    padding: 16px;
  }
  
  .header-content {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }
  
  .back-link {
    justify-content: center;
  }
  
  .header-stats {
    width: 100%;
    justify-content: center;
    gap: 30px;
  }
  
  .header-title h1 {
    font-size: 1.4rem;
  }
  
  .header-title p {
    font-size: 0.85rem;
  }
  
  .main-content {
    padding: 12px;
  }
  
  .layout-container {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  
  .map-section {
    height: 400px;
  }
  
  .results-section {
    height: 300px;
  }
  
  .card-footer {
    flex-direction: column;
    gap: 8px;
  }
  
  .detail-btn,
  .locate-btn {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .map-section {
    height: 350px;
  }
  
  .results-section {
    height: 280px;
  }
  
  .card-footer {
    flex-direction: column;
    gap: 8px;
  }
}
</style>