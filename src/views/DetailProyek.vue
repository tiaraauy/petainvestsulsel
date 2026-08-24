<template>
  <div class="detail-page">
    <!-- Header -->
    <div class="detail-header">
      <div class="header-content">
        <router-link to="/" class="back-button">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Kembali ke Beranda
        </router-link>
        
        <div class="header-info">
          <h1>{{ proyekData.nama }}</h1>
          <div class="header-tags">
            <span class="tag jenis" :class="proyekData.jenis?.toLowerCase()">
              {{ proyekData.jenis }}
            </span>
            <span class="tag sektor" :style="{ backgroundColor: getSektorColor(proyekData.sektor) }">
              {{ proyekData.sektor }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="detail-content">
      <div class="container">
        <div class="detail-grid">
          <!-- Left Column - Main Info -->
          <div class="left-column">
            <!-- Overview Card -->
            <div class="info-card">
              <div class="card-header">
                <h2>Informasi Umum</h2>
              </div>
              <div class="card-body">
                <div class="info-grid">
                  <div class="info-item">
                    <div class="info-label">Nilai Investasi</div>
                    <div class="info-value highlight">{{ proyekData.nilai || 'Rp -' }}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Status</div>
                    <div class="info-value">
                      <span class="status-badge aktif">Aktif</span>
                    </div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Koordinat</div>
                    <div class="info-value">
                      {{ proyekData.lat?.toFixed(4) || '-' }}, {{ proyekData.lng?.toFixed(4) || '-' }}
                    </div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Kontak Resmi</div>
                    <div class="info-value">{{ proyekData.kontak || '-' }}</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Description Card -->
            <div class="info-card">
              <div class="card-header">
                <h2>Deskripsi Lengkap</h2>
              </div>
              <div class="card-body">
                <div class="description-content">
                  <p>{{ proyekData.deskripsi || 'Tidak ada deskripsi tersedia.' }}</p>
                  
                  <div class="highlight-section">
                    <h3>Potensi Investasi:</h3>
                    <ul>
                      <li v-if="proyekData.sektor === 'Pertanian'">Lahan subur dengan irigasi memadai</li>
                      <li v-if="proyekData.sektor === 'Perkebunan'">Komoditas unggulan berkualitas ekspor</li>
                      <li v-if="proyekData.sektor === 'Perikanan'">Akses langsung ke perairan lepas</li>
                      <li v-if="proyekData.sektor === 'Industri'">Infrastruktur pendukung lengkap</li>
                      <li>Dukungan pemerintah daerah</li>
                      <li>Tenaga kerja terampil tersedia</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <!-- Projects Card -->
            <div class="info-card" v-if="proyekData.proyek">
              <div class="card-header">
                <h2>Proyek Unggulan</h2>
              </div>
              <div class="card-body">
                <div class="projects-list">
                  <div 
                    v-for="(project, index) in proyekData.proyek?.split(',')" 
                    :key="index"
                    class="project-item"
                  >
                    <div class="project-number">{{ index + 1 }}</div>
                    <div class="project-details">
                      <h4>{{ project.trim() }}</h4>
                      <div class="project-status">
                        <span class="status-tag planning">Dalam Perencanaan</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column - Map & Links -->
          <div class="right-column">
            <!-- Map Card -->
            <div class="map-card">
              <div class="card-header">
                <h2>Lokasi di Peta</h2>
                <div class="map-buttons">
                  <button class="view-map-btn primary" @click="openInMap">
                    Buka di Peta
                  </button>
                  <button class="view-map-btn secondary" @click="openInGoogleMaps">
                    Google Maps
                  </button>
                </div>
              </div>
              <div class="card-body">
                <div class="mini-map">
                  <!-- Placeholder untuk mini map -->
                  <div class="map-placeholder">
                    <div class="map-coordinates">
                      <div class="coordinate">
                        <span>Latitude:</span>
                        <strong>{{ proyekData.lat?.toFixed(6) || '-' }}</strong>
                      </div>
                      <div class="coordinate">
                        <span>Longitude:</span>
                        <strong>{{ proyekData.lng?.toFixed(6) || '-' }}</strong>
                      </div>
                    </div>
                    <div class="map-preview">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                      <p>Posisi: {{ proyekData.nama }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Links Card -->
            <div class="links-card">
              <div class="card-header">
                <h2>🔗 Tautan & Kontak</h2>
              </div>
              <div class="card-body">
                <div class="links-list">
                  <a
                    v-if="proyekData.website"
                    :href="proyekData.website"
                    target="_blank"
                    class="link-item"
                  >
                    <div class="link-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="2" y1="12" x2="22" y2="12"/>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                      </svg>
                    </div>
                    <div class="link-content">
                      <h4>Situs Web Resmi</h4>
                      <p>{{ proyekData.website }}</p>
                    </div>
                  </a>

                  <div class="link-item">
                    <div class="link-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                    </div>
                    <div class="link-content">
                      <h4>Kontak Telepon</h4>
                      <p>+62 812-3456-7890</p>
                    </div>
                  </div>

                  <div class="link-item">
                    <div class="link-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                    </div>
                    <div class="link-content">
                      <h4>Email</h4>
                      <p>investasi@{{ proyekData.nama?.toLowerCase().replace(/\s+/g, '') }}.go.id</p>
                    </div>
                  </div>

                  <button class="download-btn" @click="downloadProspectus">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="7 10 12 15 17 10"/>
                      <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                    Download Profil Investasi
                  </button>
                </div>
              </div>
            </div>

            <!-- Related Data -->
            <div class="related-card" v-if="relatedData.length > 0">
              <div class="card-header">
                <h2>Data Terkait</h2>
              </div>
              <div class="card-body">
                <div class="related-list">
                  <div
                    v-for="item in relatedData" 
                    :key="item.id"
                    class="related-item"
                    @click="viewRelated(item.id)"
                  >
                    <div class="related-badge" :style="{ backgroundColor: getSektorColor(item.sektor) }">
                      {{ item.sektor.charAt(0) }}
                    </div>
                    <div class="related-content">
                      <h4>{{ item.nama }}</h4>
                      <p>{{ item.jenis }} • {{ item.nilai }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { dataSulsel } from '@/data/sulselData.js'

const route = useRoute()
const router = useRouter()
const proyekId = route.params.id ? parseInt(route.params.id) : null

// Data proyek
const proyekData = ref({})

// Warna untuk sektor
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

// Data terkait (dari sektor yang sama)
const relatedData = computed(() => {
  if (!proyekData.value.sektor) return []
  
  return dataSulsel
    .filter(item => 
      item.id !== proyekData.value.id && 
      item.sektor === proyekData.value.sektor
    )
    .slice(0, 3) // Ambil maksimal 3
})

// Load data proyek
onMounted(() => {
  if (proyekId) {
    const found = dataSulsel.find(item => item.id === proyekId)
    if (found) {
      proyekData.value = found
      document.title = `${found.nama} - Detail Investasi Sulsel`
    } else {
      // Jika tidak ditemukan, redirect ke home
      router.push('/')
    }
  } else if (route.query.id) {
    const queryId = parseInt(route.query.id)
    const found = dataSulsel.find(item => item.id === queryId)
    if (found) {
      proyekData.value = found
      document.title = `${found.nama} - Detail Investasi Sulsel`
    }
  }
})

// Fungsi untuk membuka di peta dengan fokus pada satu lokasi saja
const openInMap = () => {
  if (proyekData.value.lat && proyekData.value.lng) {
    // Kirim event ke PetaLeaflet untuk fokus pada satu lokasi
    const focusEvent = new CustomEvent('focus-single-location', {
      detail: {
        lat: proyekData.value.lat,
        lng: proyekData.value.lng,
        zoom: 15, // Zoom yang lebih dekat
        location: proyekData.value,
        singleLocationMode: true // Mode satu lokasi
      }
    })
    window.dispatchEvent(focusEvent)
    
    // Navigasi ke halaman peta
    router.push({
      path: '/peta',
      query: {
        lat: proyekData.value.lat,
        lng: proyekData.value.lng,
        zoom: 15,
        single: 'true', // Parameter untuk mode single
        id: proyekData.value.id,
        focus: proyekData.value.nama
      }
    })
  } else {
    alert('Koordinat lokasi tidak tersedia')
  }
}

// Fungsi alternatif untuk membuka di Google Maps
const openInGoogleMaps = () => {
  if (proyekData.value.lat && proyekData.value.lng) {
    const url = `https://www.google.com/maps?q=${proyekData.value.lat},${proyekData.value.lng}`
    window.open(url, '_blank')
  }
}

// Fungsi untuk melihat data terkait
const viewRelated = (id) => {
  router.push({
    name: 'DetailProyek',
    params: { id: id }
  })
}

// Fungsi untuk download profil
const downloadProspectus = () => {
  const content = `
    PROFIL INVESTASI
    ================
    
    Nama: ${proyekData.value.nama}
    Jenis: ${proyekData.value.jenis}
    Sektor: ${proyekData.value.sektor}
    Nilai Investasi: ${proyekData.value.nilai}
    
    Deskripsi:
    ${proyekData.value.deskripsi}
    
    Proyek Unggulan:
    ${proyekData.value.proyek || '-'}
    
    Kontak:
    ${proyekData.value.kontak || '-'}
    ${proyekData.value.website || '-'}
    
    Koordinat:
    ${proyekData.value.lat || '-'}, ${proyekData.value.lng || '-'}
    
    ---
    Generated from Peta Investasi Sulawesi Selatan
    ${new Date().toLocaleDateString('id-ID')}
  `
  
  const blob = new Blob([content], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `profil-investasi-${proyekData.value.nama?.toLowerCase().replace(/\s+/g, '-')}.txt`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
</script>

<style scoped>
.detail-page {
  padding-top: 80px;
  min-height: 100vh;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}

/* Header */
.detail-header {
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  color: white;
  padding: 24px 0;
  position: relative;
  overflow: hidden;
  margin-top: -2px;
}

.detail-header::before {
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
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #cbd5e1;
  text-decoration: none;
  font-size: 0.9rem;
  margin-bottom: 16px;
  padding: 8px 12px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.1);
  transition: all 0.3s;
  width: fit-content;
}

.back-button:hover {
  color: #60a5fa;
  background: rgba(255, 255, 255, 0.15);
  transform: translateX(-4px);
}

.back-button svg {
  width: 18px;
  height: 18px;
}

.header-info h1 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 12px;
  color: white;
  line-height: 1.2;
}

.header-tags {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.tag {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  color: white;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.tag.jenis {
  background: rgba(99, 102, 241, 0.9);
}

.tag.jenis.kota {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.tag.jenis.kabupaten {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.tag.sektor {
  background: var(--sektor-color, #6b7280);
}

/* Main Content */
.detail-content {
  padding: 30px 0;
  background: #f8fafc;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Grid Layout */
.detail-grid {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 24px;
}

/* Cards Styling */
.info-card,
.map-card,
.links-card,
.related-card {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  margin-bottom: 20px;
  overflow: hidden;
}

.card-header {
  padding: 16px 20px;
  border-bottom: 1px solid #e2e8f0;
  background: #f8fafc;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h2 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1e293b;
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-body {
  padding: 20px;
}

/* Info Grid */
.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info-label {
  color: #64748b;
  font-size: 0.85rem;
  font-weight: 500;
}

.info-value {
  color: #1e293b;
  font-size: 1rem;
  font-weight: 600;
}

.info-value.highlight {
  color: #059669;
  font-size: 1.1rem;
}

.status-badge {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.status-badge.aktif {
  background: #d1fae5;
  color: #065f46;
}

/* Description */
.description-content {
  line-height: 1.6;
  color: #475569;
}

.description-content h3 {
  color: #1e293b;
  margin: 16px 0 8px;
  font-size: 1rem;
}

.highlight-section ul {
  list-style: none;
  padding-left: 0;
  margin: 12px 0;
}

.highlight-section li {
  padding: 6px 0;
  padding-left: 24px;
  position: relative;
  color: #475569;
}

.highlight-section li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #10b981;
  font-weight: bold;
}

/* Projects List */
.projects-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.project-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  transition: all 0.3s;
}

.project-item:hover {
  border-color: #cbd5e1;
  transform: translateX(4px);
}

.project-number {
  width: 28px;
  height: 28px;
  background: #3b82f6;
  color: white;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.9rem;
  flex-shrink: 0;
}

.project-details {
  flex: 1;
  min-width: 0;
}

.project-details h4 {
  color: #1e293b;
  font-size: 0.95rem;
  font-weight: 600;
  margin-bottom: 4px;
}

.status-tag {
  padding: 3px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
}

.status-tag.planning {
  background: #fef3c7;
  color: #92400e;
}

/* Map Card */
.map-buttons {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.view-map-btn {
  padding: 10px 16px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.25s ease;

  display: flex;
  align-items: center;
  justify-content: center;

  min-width: 160px;   /* biar sejajar */
  text-align: center;
}

.view-map-btn:hover {
  background: #2563eb;
  transform: translateY(-1px);
}

.mini-map {
  height: 180px;
  background: #f1f5f9;
  border-radius: 8px;
  overflow: hidden;
}

.map-placeholder {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #64748b;
  text-align: center;
  padding: 20px;
}

.map-coordinates {
  display: flex;
  gap: 20px;
  margin-bottom: 16px;
  background: white;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.coordinate {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.coordinate span {
  font-size: 0.8rem;
  color: #64748b;
}

.coordinate strong {
  color: #1e293b;
  font-size: 0.9rem;
}

.map-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.map-preview svg {
  width: 48px;
  height: 48px;
  color: #94a3b8;
}

.map-preview p {
  font-size: 0.9rem;
  color: #64748b;
}

/* Links Card */
.links-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.link-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  text-decoration: none;
  color: inherit;
  transition: all 0.3s;
}

.link-item:hover {
  border-color: #3b82f6;
  transform: translateX(4px);
}

.link-icon {
  width: 40px;
  height: 40px;
  background: #e0f2fe;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.link-icon svg {
  width: 20px;
  height: 20px;
  color: #0ea5e9;
}

.link-content {
  flex: 1;
  min-width: 0;
}

.link-content h4 {
  color: #1e293b;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 2px;
}

.link-content p {
  color: #64748b;
  font-size: 0.85rem;
  word-break: break-all;
}

.download-btn {
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 8px;
  transition: all 0.3s;
}

.download-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
}

.download-btn svg {
  width: 18px;
  height: 18px;
}

/* Related Card */
.related-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.related-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  cursor: pointer;
  transition: all 0.3s;
}

.related-item:hover {
  border-color: #cbd5e1;
  transform: translateX(4px);
}

.related-badge {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 1rem;
  flex-shrink: 0;
}

.related-content {
  flex: 1;
  min-width: 0;
}

.related-content h4 {
  color: #1e293b;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 2px;
}

.related-content p {
  color: #64748b;
  font-size: 0.8rem;
}

/* Responsive */
@media (max-width: 992px) {
  .detail-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .right-column {
    order: -1;
  }
}

@media (max-width: 768px) {
  .detail-header {
    padding: 20px 0;
  }
  
  .header-info h1 {
    font-size: 1.6rem;
  }
  
  .info-grid {
    grid-template-columns: 1fr;
  }
  
  .card-header {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
  
  .view-map-btn {
    align-self: flex-start;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 16px;
  }
  
  .header-info h1 {
    font-size: 1.4rem;
  }
  
  .tag {
    font-size: 0.75rem;
    padding: 4px 10px;
  }
  
  .map-coordinates {
    flex-direction: column;
    gap: 12px;
  }
}
</style>