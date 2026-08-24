<template>
  <div class="project-detail">
    
    <!-- Loading State -->
    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>Memuat detail proyek...</p>
    </div>
    
    <!-- Error State -->
    <div v-else-if="error" class="error">
      <h3>Terjadi Kesalahan</h3>
      <p>{{ error }}</p>
      <button @click="loadProject" class="btn primary">Coba Lagi</button>
    </div>
    
    <!-- Success State -->
    <div v-else-if="project">
      
      <!-- Header Section -->
      <div class="hero">
        <h1>{{ project.nama }}</h1>
        <div class="subtitle">{{ project.namaKabupaten }}</div>
        <div class="tags">
          <span class="tag sector">{{ project.sektor }}</span>
          <span class="tag status">{{ project.status }}</span>
          <span class="tag investment">{{ project.nilaiInvestasi }}</span>
        </div>
      </div>

      <!-- Content Section -->
      <div class="content">
        
        <!-- Left Column -->
        <div class="left-column">
          
          <!-- Deskripsi -->
          <div class="card">
            <h3>Deskripsi Proyek</h3>
            <p>{{ project.deskripsi }}</p>
            
            <div v-if="project.tujuan" class="section">
              <h4>Tujuan</h4>
              <p>{{ project.tujuan }}</p>
            </div>
            
            <div v-if="project.manfaat && project.manfaat.length > 0" class="section">
              <h4>Manfaat</h4>
              <ul>
                <li v-for="(manfaat, index) in project.manfaat" :key="index">
                  {{ manfaat }}
                </li>
              </ul>
            </div>
          </div>
          
          <!-- Fasilitas -->
          <div v-if="project.fasilitas && project.fasilitas.length > 0" class="card">
            <h3>Fasilitas</h3>
            <ul>
              <li v-for="(fasilitas, index) in project.fasilitas" :key="index">
                {{ fasilitas }}
              </li>
            </ul>
          </div>
          
          <!-- Izin yang Dibutuhkan -->
          <div v-if="project.izinYangDibutuhkan && project.izinYangDibutuhkan.length > 0" class="card">
            <h3>Izin yang Dibutuhkan</h3>
            <ul>
              <li v-for="(izin, index) in project.izinYangDibutuhkan" :key="index">
                {{ izin }}
              </li>
            </ul>
          </div>
          
        </div>
        
        <!-- Right Column -->
        <div class="right-column">
          
          <!-- Info Ringkas -->
          <div class="card">
            <h3>Informasi Proyek</h3>
            <div class="info-grid">
              <div class="info-item">
                <span class="label">Lokasi:</span>
                <span class="value">{{ project.lokasi }}</span>
              </div>
              <div class="info-item">
                <span class="label">Periode:</span>
                <span class="value">{{ project.waktuPelaksanaan }}</span>
              </div>
              <div class="info-item">
                <span class="label">Luas Area:</span>
                <span class="value">{{ project.luasArea }}</span>
              </div>
              <div class="info-item">
                <span class="label">Jenis Proyek:</span>
                <span class="value">{{ project.jenis }}</span>
              </div>
              <div class="info-item">
                <span class="label">Sub Sektor:</span>
                <span class="value">{{ project.subSektor }}</span>
              </div>
              <div class="info-item">
                <span class="label">Nilai USD:</span>
                <span class="value">{{ project.nilaiUSD }}</span>
              </div>
            </div>
          </div>
          
          <!-- Info Investasi -->
          <div class="card">
            <h3>Info Investasi</h3>
            <div class="info-grid">
              <div class="info-item">
                <span class="label">Peluang Investasi:</span>
                <span class="value">{{ project.peluangInvestasi || 'Tersedia' }}</span>
              </div>
              <div class="info-item">
                <span class="label">ROI:</span>
                <span class="value">{{ project.returnOnInvestment || 'N/A' }}</span>
              </div>
              <div class="info-item">
                <span class="label">Payback Period:</span>
                <span class="value">{{ project.paybackPeriod || 'N/A' }}</span>
              </div>
              <div class="info-item">
                <span class="label">Tingkat Risiko:</span>
                <span class="value">{{ project.risiko || 'Sedang' }}</span>
              </div>
            </div>
          </div>
          
          <!-- Kontak -->
          <div class="card">
            <h3>Kontak</h3>
            <div class="info-grid">
              <div class="info-item">
                <span class="label">Instansi:</span>
                <span class="value">{{ project.instansiPenanggungJawab }}</span>
              </div>
              <div v-if="project.kontakPerson" class="info-item">
                <span class="label">Kontak Person:</span>
                <span class="value">{{ project.kontakPerson }}</span>
              </div>
              <div v-if="project.telepon" class="info-item">
                <span class="label">Telepon:</span>
                <span class="value">{{ project.telepon }}</span>
              </div>
              <div v-if="project.email" class="info-item">
                <span class="label">Email:</span>
                <span class="value">
                  <a :href="`mailto:${project.email}`">{{ project.email }}</a>
                </span>
              </div>
              <div v-if="project.website" class="info-item">
                <span class="label">Website:</span>
                <span class="value">
                  <a :href="project.website" target="_blank">{{ project.website }}</a>
                </span>
              </div>
            </div>
          </div>
          
          <!-- Aksi -->
          <div class="card actions">
            <button class="btn primary" @click="showContactModal = true">
              Hubungi
            </button>
            <button class="btn secondary" @click="viewOnMap">
              Lihat Peta
            </button>
            <button class="btn outline" @click="shareProject">
              Bagikan
            </button>
          </div>
          
        </div>
      </div>
      
      <!-- Modal Kontak -->
      <div v-if="showContactModal" class="modal-overlay" @click.self="showContactModal = false">
        <div class="modal-content">
          <h3>Hubungi Penanggung Jawab</h3>
          <div class="contact-info">
            <p><strong>Proyek:</strong> {{ project.nama }}</p>
            <p><strong>Instansi:</strong> {{ project.instansiPenanggungJawab }}</p>
            <p v-if="project.kontakPerson"><strong>Kontak Person:</strong> {{ project.kontakPerson }}</p>
            <p v-if="project.telepon"><strong>Telepon:</strong> {{ project.telepon }}</p>
            <p v-if="project.email"><strong>Email:</strong> {{ project.email }}</p>
          </div>
          <button class="btn close" @click="showContactModal = false">Tutup</button>
        </div>
      </div>

    </div>
    
    <!-- Not Found State -->
    <div v-else class="not-found">
      <h3>Proyek Tidak Ditemukan</h3>
      <p>Proyek yang Anda cari tidak tersedia atau telah dihapus.</p>
      <router-link to="/" class="btn primary">Kembali ke Beranda</router-link>
    </div>
    
  </div>
</template>

<script>
export default {
  name: 'ProjectDetail',
  
  data() {
    return {
      project: null,
      loading: true,
      error: null,
      showContactModal: false
    }
  },
  
  mounted() {
    this.loadProject()
  },
  
  watch: {
    '$route.params.id': {
      handler() {
        this.loadProject()
      }
    }
  },
  
  methods: {
    async loadProject() {
      this.loading = true
      this.error = null
      this.project = null
      
      const id = this.$route.params.id
      console.log('Mencari proyek dengan ID:', id)
      
      try {
        // Import data
        const { projectDetails } = await import('@/data/projectDetails')
        console.log('Data loaded:', projectDetails)
        
        // Cari proyek
        let found = null
        
        // Coba cari dengan ID numerik
        if (!isNaN(Number(id))) {
          found = projectDetails.find(p => p.id === Number(id))
        }
        
        // Jika tidak ketemu, cari dengan projectId
        if (!found) {
          found = projectDetails.find(p => p.projectId === id)
        }
        
        // Jika masih tidak ketemu, coba dengan loose comparison
        if (!found) {
          found = projectDetails.find(p => p.id == id || p.projectId == id)
        }
        
        if (found) {
          console.log('Proyek ditemukan:', found.nama)
          this.project = found
        } else {
          console.log('Proyek tidak ditemukan dengan ID:', id)
        }
        
      } catch (err) {
        console.error('Error loading project:', err)
        this.error = 'Gagal memuat data proyek. Silakan coba lagi.'
      }
      
      this.loading = false
    },
    
    viewOnMap() {
      if (this.project.lat && this.project.lng) {
        const url = `https://www.google.com/maps?q=${this.project.lat},${this.project.lng}`
        window.open(url, '_blank')
      } else {
        alert('Koordinat lokasi tidak tersedia.')
      }
    },
    
    shareProject() {
      if (navigator.share) {
        navigator.share({
          title: this.project.nama,
          text: `Lihat proyek investasi: ${this.project.nama}`,
          url: window.location.href
        })
      } else {
        navigator.clipboard.writeText(window.location.href)
        alert('Link proyek telah disalin ke clipboard')
      }
    }
  }
}
</script>

<style scoped>
.project-detail {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  min-height: 80vh;
  padding-top : 80px;
}

/* Loading Styles */
.loading {
  text-align: center;
  padding: 60px 20px;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3b82f6;
  border-radius: 50%;
  margin: 0 auto 20px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading p {
  color: #666;
  font-size: 16px;
}

/* Error Styles */
.error, .not-found {
  text-align: center;
  padding: 60px 20px;
  background: #fef2f2;
  border-radius: 12px;
  margin: 20px 0;
}

.error h3, .not-found h3 {
  color: #dc2626;
  margin-bottom: 10px;
}

.error p, .not-found p {
  color: #666;
  margin-bottom: 20px;
}

/* Hero Styles */
.hero {
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  color: white;
  padding: 40px;
  border-radius: 12px;
  margin-bottom: 30px;
}

.hero h1 {
  margin: 0 0 10px 0;
  font-size: 2.5rem;
}

.subtitle {
  font-size: 1.2rem;
  opacity: 0.9;
  margin-bottom: 20px;
}

.tags {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.tag {
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: 500;
  font-size: 14px;
}

.tag.sector {
  background: #3b82f6;
}

.tag.status {
  background: #10b981;
}

.tag.investment {
  background: #8b5cf6;
}

/* Content Layout */
.content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 30px;
  margin-top: 20px;
}

@media (max-width: 768px) {
  .content {
    grid-template-columns: 1fr;
  }
}

/* Card Styles */
.card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
  border: 1px solid #e5e7eb;
}

.card h3 {
  margin: 0 0 20px 0;
  font-size: 1.5rem;
  color: #1f2937;
}

.card h4 {
  margin: 20px 0 10px 0;
  font-size: 1.2rem;
  color: #374151;
}

.section {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
}

/* List Styles */
ul {
  padding-left: 20px;
  margin: 10px 0;
}

li {
  margin: 8px 0;
  color: #4b5563;
}

/* Info Grid */
.info-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.label {
  font-weight: 500;
  color: #666;
}

.value {
  text-align: right;
  font-weight: 500;
  color: #1f2937;
}

/* Action Buttons */
.actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn {
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  font-weight: 500;
  cursor: pointer;
  flex: 1;
  min-width: 120px;
  transition: all 0.3s;
  font-size: 14px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
}

.btn.primary {
  background: #3b82f6;
  color: white;
}

.btn.primary:hover {
  background: #2563eb;
  transform: translateY(-2px);
}

.btn.secondary {
  background: #10b981;
  color: white;
}

.btn.secondary:hover {
  background: #059669;
  transform: translateY(-2px);
}

.btn.outline {
  background: transparent;
  border: 2px solid #3b82f6;
  color: #3b82f6;
}

.btn.outline:hover {
  background: #f0f9ff;
  transform: translateY(-2px);
}

.btn.close {
  background: #6b7280;
  color: white;
  margin-top: 20px;
  width: 100%;
}

.btn.close:hover {
  background: #4b5563;
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  background: white;
  padding: 30px;
  border-radius: 12px;
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
}

.contact-info {
  background: #f8fafc;
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
}

.contact-info p {
  margin: 8px 0;
  color: #4b5563;
}

/* Link Styles */
a {
  color: #3b82f6;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>