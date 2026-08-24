<template>
  <div class="search-results">
    <div class="container">
      <!-- Header Pencarian -->
      <div class="search-header">
        <div class="back-button" @click="$router.go(-1)">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Kembali
        </div>
        
        <div class="search-query-info">
          <h1>Hasil Pencarian</h1>
          <p v-if="searchQuery">Kata kunci: "<strong>{{ searchQuery }}</strong>"</p>
          <p v-else-if="sectorFilter && searchType === 'sector'">
            Sektor: "<strong>{{ sectorFilter.replace(/_/g, ' ') }}</strong>"
          </p>
          <p v-if="totalResults">{{ totalResults }} hasil ditemukan</p>
        </div>
        
        <!-- Filter Bar -->
        <div class="results-filter">
          <div class="filter-options">
            <button 
              v-for="filter in availableFilters" 
              :key="filter.value"
              :class="['filter-btn', { active: activeFilter === filter.value }]"
              @click="activeFilter = filter.value"
            >
              {{ filter.label }}
            </button>
          </div>
          
          <div class="sort-options">
            <label>Urutkan:</label>
            <select v-model="sortBy" class="sort-select">
              <option value="relevance">Paling Relevan</option>
              <option value="newest">Terbaru</option>
              <option value="region">Wilayah</option>
              <option value="sector">Sektor</option>
              <option value="investment">Nilai Investasi</option>
            </select>
          </div>
        </div>
      </div>
      
      <!-- Loading State -->
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>Mencari data...</p>
      </div>
      
      <!-- Results Grid -->
      <div v-else class="results-grid">
        <div v-if="filteredResults.length === 0" class="no-results">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="M21 21l-4.35-4.35"/>
            <line x1="15" y1="9" x2="9" y2="15"/>
            <line x1="9" y1="9" x2="15" y2="15"/>
          </svg>
          <h3>Tidak ada hasil ditemukan</h3>
          <p>Coba gunakan kata kunci yang berbeda atau periksa ejaan</p>
        </div>
        
        <div v-else>
          <div class="results-list">
            <div 
              v-for="result in paginatedResults" 
              :key="result.id"
              class="result-item"
            >
              <div class="result-content">
                <div class="result-header">
                  <span class="result-region">{{ result.region }}</span>
                  <span class="result-sector">{{ result.sector }}</span>
                  <span class="result-jenis">{{ result.jenis }}</span>
                </div>
                <h3 class="result-title">{{ result.title }}</h3>
                <p class="result-description">{{ result.description }}</p>
                <div class="result-meta">
                  <span class="meta-item">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    {{ result.investmentValue }}
                  </span>
                  <span v-if="result.proyek" class="meta-item">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                      <polyline points="10 9 9 9 8 9"/>
                    </svg>
                    {{ result.proyekCount }} Proyek
                  </span>
                </div>
                <div class="result-proyek" v-if="result.proyek">
                  <strong>Proyek Unggulan:</strong> {{ result.proyek }}
                </div>
                <div class="result-kontak">
                  <strong>Kontak:</strong> {{ result.kontak }}
                </div>
                <div class="result-website" v-if="result.website">
                  <strong>Website:</strong> 
                  <a :href="result.website" target="_blank" class="website-link">{{ result.website }}</a>
                </div>
              </div>
                <button class="detail-button" @click="viewOnMap(result.id)">
                  Lihat di Peta
                </button>
                <button class="detail-button secondary" @click="viewDetail(result.id)">
                  Lihat Detail
                </button>
            </div>
          </div>
          
          <!-- Pagination -->
          <div v-if="totalPages > 1" class="pagination">
            <button
              :disabled="currentPage === 1"
              @click="currentPage--"
              class="pagination-btn"
            >
              Sebelumnya
            </button>
            
            <div class="page-numbers">
              <button
                v-for="page in visiblePages"
                :key="page"
                :class="['page-btn', { active: currentPage === page }]"
                @click="currentPage = page"
              >
                {{ page }}
              </button>
            </div>
            
            <button
              :disabled="currentPage === totalPages"
              @click="currentPage++"
              class="pagination-btn"
            >
              Berikutnya
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { dataSulsel } from '../data/sulselData.js'

const route = useRoute()
const router = useRouter()
const searchQuery = ref('')
const activeFilter = ref('all')
const sortBy = ref('relevance')
const currentPage = ref(1)
const resultsPerPage = 10
const loading = ref(false)
const sectorFilter = ref('')
const searchType = ref('')

// Debug
console.log('SearchResult mounted')

// Transform data dari dataSulsel ke format yang dibutuhkan
const transformDataSulsel = (data) => {
  return data.map((item) => ({
    id: item.id,
    title: item.nama,
    description: item.deskripsi,
    region: item.nama,
    sector: item.sektor,
    jenis: item.jenis,
    investmentValue: item.nilai,
    proyek: item.proyek,
    proyekCount: item.proyek ? item.proyek.split(',').length : 0,
    kontak: item.kontak,
    website: item.website,
    lat: item.lat,
    lng: item.lng,
    rawData: item
  }))
}

// Data hasil transformasi
const allResults = ref([])

// Filter yang tersedia berdasarkan data
const availableFilters = computed(() => {
  const sectors = [...new Set(allResults.value.map(item => item.sector).filter(Boolean))]
  
  const filters = [
    { label: 'Semua', value: 'all' }
  ]
  
  sectors.forEach(sector => {
    filters.push({
      label: sector,
      value: sector.toLowerCase().replace(/\s+/g, '_')
    })
  })
  
  // Tambah filter jenis (Kota/Kabupaten)
  filters.push(
    { label: 'Kota', value: 'kota' },
    { label: 'Kabupaten', value: 'kabupaten' }
  )
  
  return filters
})

// Fungsi pencarian berdasarkan parameter URL
const performSearch = () => {
  console.log('performSearch called with:', {
    searchQuery: searchQuery.value,
    sectorFilter: sectorFilter.value,
    searchType: searchType.value
  })
  
  // CASE 1: Filter berdasarkan sektor
  if (sectorFilter.value && searchType.value === 'sector') {
    const filterValue = sectorFilter.value.replace(/_/g, ' ')
    console.log('Filtering by sector:', filterValue)
    
    const sectorResults = dataSulsel.filter(item =>
      item.sektor && item.sektor.toLowerCase() === filterValue.toLowerCase()
    )
    
    allResults.value = transformDataSulsel(sectorResults)
    console.log(`Found ${sectorResults.length} results for sector ${filterValue}`)
    return
  }
  
  // CASE 2: Pencarian dengan kata kunci
  const query = searchQuery.value.toLowerCase().trim()
  if (query) {
    console.log('Searching with query:', query)
    
    const searchResults = dataSulsel.filter(item => {
      const searchFields = [
        item.nama,
        item.deskripsi,
        item.sektor,
        item.proyek,
        item.jenis,
        item.kontak
      ]
      
      return searchFields.some(field =>
        field && field.toString().toLowerCase().includes(query)
      )
    })
    
    allResults.value = transformDataSulsel(searchResults)
    console.log(`Found ${searchResults.length} results for query ${query}`)
    return
  }
  
  // CASE 3: Tampilkan semua data
  console.log('Showing all data')
  allResults.value = transformDataSulsel(dataSulsel)
}

// Hasil yang difilter (untuk filter UI tambahan)
const filteredResults = computed(() => {
  let filtered = [...allResults.value]
  
  // Filter berdasarkan kategori (dari UI)
  if (activeFilter.value !== 'all') {
    const filterValue = activeFilter.value.replace(/_/g, ' ')
    
    if (filterValue === 'kota' || filterValue === 'kabupaten') {
      filtered = filtered.filter(result => 
        result.jenis && result.jenis.toLowerCase() === filterValue
      )
    } else {
      filtered = filtered.filter(result => 
        result.sector && result.sector.toLowerCase().includes(filterValue)
      )
    }
  }
  
  // Sort
  switch (sortBy.value) {
    case 'newest':
      filtered.sort((a, b) => (b.id || 0) - (a.id || 0))
      break
    case 'region':
      filtered.sort((a, b) => (a.region || '').localeCompare(b.region || ''))
      break
    case 'sector':
      filtered.sort((a, b) => (a.sector || '').localeCompare(b.sector || ''))
      break
    case 'investment':
      filtered.sort((a, b) => {
        const valA = extractInvestmentValue(a.investmentValue)
        const valB = extractInvestmentValue(b.investmentValue)
        return valB - valA
      })
      break
    default:
      // Default: relevance berdasarkan pencarian
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        filtered.sort((a, b) => {
          const scoreA = calculateRelevanceScore(a, query)
          const scoreB = calculateRelevanceScore(b, query)
          return scoreB - scoreA
        })
      }
  }
  
  return filtered
})

// Helper function untuk ekstrak nilai investasi dari string
const extractInvestmentValue = (str) => {
  if (!str) return 0
  
  const match = str.match(/Rp\s*([\d,\.]+)\s*([TBM])/)
  if (!match) return 0
  
  let value = parseFloat(match[1].replace(',', '.'))
  const unit = match[2]
  
  switch (unit) {
    case 'T': value *= 1000; break
    case 'B': break
    case 'M': value /= 1000; break
  }
  
  return value
}

// Helper function untuk menghitung skor relevansi
const calculateRelevanceScore = (item, query) => {
  let score = 0
  const fields = [
    { field: item.title, weight: 3 },
    { field: item.description, weight: 2 },
    { field: item.sector, weight: 2 },
    { field: item.proyek, weight: 1 },
    { field: item.region, weight: 1 }
  ]
  
  fields.forEach(({ field, weight }) => {
    if (field && field.toLowerCase().includes(query)) {
      score += weight
    }
  })
  
  return score
}

// Pagination
const totalResults = computed(() => filteredResults.value.length)
const totalPages = computed(() => Math.ceil(totalResults.value / resultsPerPage))

const paginatedResults = computed(() => {
  const start = (currentPage.value - 1) * resultsPerPage
  const end = start + resultsPerPage
  return filteredResults.value.slice(start, end)
})

// Tampilkan maksimal 5 halaman di pagination
const visiblePages = computed(() => {
  const pages = []
  const maxVisible = 5
  let start = Math.max(1, currentPage.value - 2)
  let end = Math.min(totalPages.value, start + maxVisible - 1)
  
  if (end - start < maxVisible - 1) {
    start = Math.max(1, end - maxVisible + 1)
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  
  return pages
})

// Fungsi untuk melihat di peta
const viewOnMap = (id) => {
  const result = allResults.value.find(item => item.id === id)
  if (result && result.lat && result.lng) {
    router.push({
      path: '/peta',
      query: { 
        lat: result.lat,
        lng: result.lng,
        wilayah: result.title
      }
    })
  }
}

// Fungsi untuk melihat detail
const viewDetail = (id) => {
  router.push(`/detail/${id}`)
}

// Fungsi untuk update parameter dari URL
const updateFromRoute = () => {
  console.log('Route updated:', route.query)
  
  // Update refs dari query params
  searchQuery.value = route.query.q || ''
  sectorFilter.value = route.query.filter || ''
  searchType.value = route.query.type || ''
  
  // Reset ke halaman 1
  currentPage.value = 1
  
  // Set active filter jika dari sektor
  if (sectorFilter.value && searchType.value === 'sector') {
    activeFilter.value = sectorFilter.value
  } else {
    activeFilter.value = 'all'
  }
  
  // Lakukan pencarian
  performSearch()
}

// Watch untuk perubahan route
watch(
  () => route.query,
  () => {
    updateFromRoute()
  },
  { deep: true, immediate: true }
)

// Watch untuk perubahan filter/sort
watch([activeFilter, sortBy], () => {
  currentPage.value = 1
})

// Inisialisasi
onMounted(() => {
  console.log('Component mounted, route query:', route.query)
  loading.value = true
  
  // Langsung update dari route saat mounted
  updateFromRoute()
  
  setTimeout(() => {
    loading.value = false
  }, 500)
})
</script>

<style scoped>
.search-results {
  min-height: 100vh;
  background: #f9fafb;
  padding: 40px 0 80px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Search Header */
.search-header {
  margin-bottom: 40px;
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #4b5563;
  background: white;
  padding: 10px 20px;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  cursor: pointer;
  font-size: 0.95rem;
  margin-bottom: 20px;
  transition: all 0.3s;
}

.back-button:hover {
  background: #f3f4f6;
  border-color: #d1d5db;
}

.back-button svg {
  width: 20px;
  height: 20px;
}

.search-query-info h1 {
  font-size: 2.2rem;
  color: #1f2937;
  margin-bottom: 10px;
  font-weight: 700;
}

.search-query-info p {
  color: #6b7280;
  font-size: 1.1rem;
  margin: 5px 0;
}

/* Results Filter */
.results-filter {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 30px;
  padding: 20px;
  background: white;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
}

.filter-options {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 8px 16px;
  border: 1px solid #e5e7eb;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  color: #4b5563;
  transition: all 0.3s;
}

.filter-btn:hover {
  border-color: #d1d5db;
  background: #f9fafb;
}

.filter-btn.active {
  background: #1e40af;
  color: white;
  border-color: #1e40af;
}

.sort-options {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sort-options label {
  color: #4b5563;
  font-size: 0.95rem;
}

.sort-select {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: white;
  color: #374151;
  font-size: 0.95rem;
  cursor: pointer;
}

.sort-select:focus {
  outline: none;
  border-color: #3b82f6;
}

/* Loading State */
.loading-state {
  text-align: center;
  padding: 60px 0;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 3px solid #e5e7eb;
  border-top-color: #1e40af;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-state p {
  color: #6b7280;
  font-size: 1.1rem;
}

/* Results List */
.results-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.result-item {
  background: white;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
  padding: 25px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  transition: all 0.3s;
}

.result-item:hover {
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  border-color: #d1d5db;
  transform: translateY(-2px);
}

.result-content {
  flex: 1;
  min-width: 0;
}

.result-header {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 12px;
  align-items: center;
}

.result-region,
.result-sector,
.result-jenis {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  white-space: nowrap;
}

.result-region {
  background: #eff6ff;
  color: #1e40af;
  border: 1px solid #dbeafe;
}

.result-sector {
  background: #f0fdf4;
  color: #166534;
  border: 1px solid #dcfce7;
}

.result-jenis {
  background: #f3e8ff;
  color: #6b21a8;
  border: 1px solid #e9d5ff;
}

.result-title {
  font-size: 1.3rem;
  color: #1f2937;
  margin-bottom: 10px;
  font-weight: 600;
  line-height: 1.4;
}

.result-description {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 15px;
}

.result-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 10px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #6b7280;
  font-size: 0.9rem;
  padding: 4px 0;
}

.meta-item svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.result-proyek,
.result-kontak,
.result-website {
  font-size: 0.9rem;
  color: #4b5563;
  margin-top: 8px;
  line-height: 1.4;
}

.result-proyek strong,
.result-kontak strong,
.result-website strong {
  color: #374151;
}

.website-link {
  color: #2563eb;
  text-decoration: none;
  margin-left: 5px;
}

.website-link:hover {
  text-decoration: underline;
}

.detail-button {
  background: #1e40af;
  color: white;
  border: none;
  padding: 10px 25px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;
  white-space: nowrap;
  margin-left: 20px;
  flex-shrink: 0;
}

.detail-button:hover {
  background: #1e3a8a;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(30, 64, 175, 0.2);
}

/* No Results */
.no-results {
  text-align: center;
  padding: 80px 0;
  background: white;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
}

.no-results svg {
  width: 80px;
  height: 80px;
  color: #9ca3af;
  margin-bottom: 20px;
}

.no-results h3 {
  font-size: 1.5rem;
  color: #374151;
  margin-bottom: 10px;
}

.no-results p {
  color: #6b7280;
  font-size: 1.1rem;
}

/* Pagination */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 40px;
  padding: 20px;
}

.pagination-btn {
  padding: 10px 20px;
  border: 1px solid #d1d5db;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  color: #374151;
  transition: all 0.3s;
  font-weight: 500;
}

.pagination-btn:not(:disabled):hover {
  border-color: #9ca3af;
  background: #f9fafb;
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-numbers {
  display: flex;
  gap: 8px;
}

.page-btn {
  width: 40px;
  height: 40px;
  border: 1px solid #d1d5db;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  color: #374151;
  transition: all 0.3s;
  font-weight: 500;
}

.page-btn:hover {
  border-color: #9ca3af;
  background: #f9fafb;
}

.page-btn.active {
  background: #1e40af;
  color: white;
  border-color: #1e40af;
}

/* Responsive */
@media (max-width: 768px) {
  .results-filter {
    flex-direction: column;
    gap: 20px;
    align-items: stretch;
  }
  
  .result-item {
    flex-direction: column;
    align-items: stretch;
    gap: 20px;
  }
  
  .detail-button {
    margin-left: 0;
    align-self: flex-start;
  }
  
  .pagination {
    flex-direction: column;
    gap: 15px;
  }
  
  .result-header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .result-meta {
    flex-direction: column;
    gap: 10px;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 15px;
  }
  
  .search-query-info h1 {
    font-size: 1.8rem;
  }
  
  .result-title {
    font-size: 1.1rem;
  }
  
  .filter-options {
    justify-content: center;
  }
}
</style>