<template>
  <div class="page">

    <!-- 1. HERO SECTION DENGAN FOTO -->
    <section class="hero-section">
      <div class="hero-overlay">
        <div class="hero-content">
          <h1>Investasi Sulawesi Selatan</h1>
          <p class="subtitle">
            Informasi potensi, sektor unggulan, dan peluang investasi di Provinsi Sulawesi Selatan
          </p>
          <div class="scroll-indicator">
            <span>Scroll untuk menjelajahi</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 5v14M5 12l7 7 7-7"/>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. PROFIL DAERAH -->
    <section class="section profile-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Profil Daerah</h2>
          <p class="section-subtitle">Sulawesi Selatan memiliki wilayah dengan luas 46.108,6 km² dan terbagi dalam 24 Kabupaten/Kota. Total jumlah penduduk 9.563.130 jiwa. Jumlah penduduk laki-laki sebanyak 4.751.880 dan penduduk perempuan sebesar 4.811.250 jiwa (2025). Angkatan kerja sebanyak 4.994.690 jiwa. Jumlah angkatan kerja laki-laki sebanyak 3.043.245 dan angkatan kerja perempuan sebanyak 1.951.445 orang (2025) dan UMR wilayah ini tercatat sebesar Rp. 3.920.000 (2026). Dari sisi ekonomi makro, nilai ekspor provinsi sebesar 7.728.026.870 USD. Nilai impor tercatat sebesar 4.285.376.150 USD. Realisasi investasi asing atau PMA sebesar 374,92 Ribu USD (2024). Total investasi dalam negeri provinsi ini sebesar Rp 8,41 Juta (2024).</p>
        </div>
        
        <div class="profile-grid">
          <div class="profile-card">
            <div class="profile-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div class="profile-content">
              <h3>{{ profileStats.kabupatenKota }}</h3>
              <p>Kabupaten/Kota</p>
            </div>
          </div>
          
          <div class="profile-card">
            <div class="profile-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M2 17h20M4 15v4M8 15v4M12 15v4M16 15v4M20 15v4M3 11h18M4 7h16"/>
              </svg>
            </div>
            <div class="profile-content">
              <h3>{{ profileStats.luasWilayah }}</h3>
              <p>Luas Wilayah</p>
            </div>
          </div>
          
          <div class="profile-card">
            <div class="profile-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <div class="profile-content">
              <h3>{{ profileStats.sektorUnggulan }}</h3>
              <p>Sektor Unggulan</p>
            </div>
          </div>
          
          <div class="profile-card">
            <div class="profile-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <div class="profile-content">
              <h3>{{ profileStats.totalProyek }}</h3>
              <p>Proyek Investasi</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. SEKTOR UNGGULAN -->
    <section class="section sectors-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Sektor Unggulan Investasi</h2>
          <p class="section-subtitle">Pilih sektor untuk melihat detail peluang investasi</p>
        </div>

        <div class="sectors-tabs">
          <button
            v-for="sektor in sektorList"
            :key="sektor.id"
            :class="{ active: sektorAktif.id === sektor.id }"
            @click="sektorAktif = sektor"
          >
            <div class="tab-icon">
              <!-- Pertanian -->
              <svg v-if="sektor.id === 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2v20"/>
                <path d="M7 7c2-2 4-2 5-1"/>
                <path d="M17 7c-2-2-4-2-5-1"/>
                <path d="M6 12c2-2 4-2 6-1"/>
                <path d="M18 12c-2-2-4-2-6-1"/>
              </svg>

              <!-- Perkebunan -->
              <svg v-else-if="sektor.id === 2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22V10"/>
                <path d="M5 12c3-6 11-6 14 0"/>
                <path d="M4 9c4-4 12-4 16 0"/>
              </svg>

              <!-- Perikanan -->
              <svg v-else-if="sektor.id === 3"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round">
                <ellipse cx="13" cy="12" rx="6" ry="4"/>
                <path d="M7 12l-4-3v6l4-3z"/>
                <circle cx="15" cy="11" r="0.8"/>
              </svg>

              <!-- Industri -->
              <svg v-else-if="sektor.id === 4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 20h20"/>
                <path d="M4 20V10l4 2V10l4 2V8h4v12"/>
                <path d="M18 8V4"/>
              </svg>

              <!-- Pariwisata -->
              <svg v-else-if="sektor.id === 5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="18" cy="6" r="2"/>
                <path d="M2 20l7-10 4 6 3-4 6 8"/>
              </svg>
            </div>

            <span>{{ sektor.nama }}</span>
          </button>
        </div>

        <div class="sector-detail-card">
          <div class="sector-header">
            <h3>{{ sektorAktif.nama }}</h3>
            <div class="sector-badge">{{ sektorAktif.subSektor.length }} Sub Sektor</div>
          </div>
          <p class="sector-description">{{ sektorAktif.deskripsi }}</p>
          
          <div class="subsectors-grid">
            <div v-for="sub in sektorAktif.subSektor" :key="sub" class="subsector-item">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              <span>{{ sub }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. PELUANG INVESTASI -->
    <section class="section projects-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Peluang Investasi Terpilih</h2>
          <p class="section-subtitle">Proyek-proyek investasi yang sesuai dengan sektor {{ sektorAktif.nama }}</p>
        </div>

        <div class="projects-grid">
          <div
            class="project-card"
            v-for="proyek in proyekTersaring"
            :key="proyek.id"
          >
            <div class="project-badge">{{ proyek.sektor }}</div>
            <div class="project-content">
              <h3>{{ proyek.nama }}</h3>
              <div class="project-meta">
                <div class="project-location">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  {{ proyek.lokasi }}
                </div>
                <div class="project-value">{{ proyek.nilai }}</div>
              </div>
              <p class="project-desc">Peluang investasi strategis dengan potensi pengembangan yang tinggi...</p>
              <button class="btn-outline" @click="goToDetail(proyek.id)">
                Lihat Detail
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. PETA & PERSEBARAN -->
    <section class="section distribution-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Persebaran Investasi</h2>
          <p class="section-subtitle">Distribusi proyek investasi di seluruh wilayah Sulawesi Selatan</p>
        </div>

        <div class="distribution-card">
          <div class="distribution-grid">
            <!-- Kolom 1: Konten dan Statistik -->
            <div class="distribution-content">
              <h3>Cakupan Investasi</h3>
              <p>
                Investasi di Sulawesi Selatan tersebar merata di 24 kabupaten/kota 
                dengan fokus pada pengembangan sektor unggulan masing-masing daerah.
              </p>
              
              <div class="distribution-stats">
                <div class="dist-stat">
                  <div class="dist-number">{{ totalProyek }}</div>
                  <div class="dist-label">Total Proyek</div>
                </div>
                <div class="dist-stat">
                  <div class="dist-number">{{ sektorList.length }}</div>
                  <div class="dist-label">Sektor</div>
                </div>
                <div class="dist-stat">
                  <div class="dist-number">24</div>
                  <div class="dist-label">Wilayah</div>
                </div>
              </div>
            </div>
            
            <!-- Kolom 2: Peta -->
            <div class="distribution-visual">
              <div class="map-container">
                <div class="map-header">
                  <span class="map-title">Peta Interaktif</span>
                  <span class="map-badge">{{ filteredMarkers.length }} Lokasi</span>
                </div>
                <div class="map-wrapper">
                  <PetaLeaflet
                    :markers="filteredMarkers"
                    :active-filters="activeFilters"
                    ref="petaComponent"
                    :height="'300px'"
                    :zoom-control="false"
                    :scroll-wheel-zoom="false"
                  />
                </div>
                <div class="map-footer">
                  <div class="map-legend">
                    <div class="legend-item">
                      <span class="legend-color agriculture"></span>
                      <span>Pertanian & Perkebunan</span>
                    </div>
                    <div class="legend-item">
                      <span class="legend-color fishery"></span>
                      <span>Perikanan</span>
                    </div>
                    <div class="legend-item">
                      <span class="legend-color industry"></span>
                      <span>Industri</span>
                    </div>
                  </div>
                  <button class="btn-text" @click="openFullMap">
                    Buka Peta Penuh
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. KAWASAN & INFRASTRUKTUR -->
    <section class="section infrastructure-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Kawasan & Infrastruktur</h2>
          <p class="section-subtitle">Fasilitas pendukung investasi di Sulawesi Selatan</p>
        </div>

        <div class="infrastructure-grid">
          <div class="infra-card" v-for="k in kawasan" :key="k.nama">
            <div class="infra-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <path d="M3 9h18"/>
                <path d="M9 21V9"/>
              </svg>
            </div>
            <div class="infra-content">
              <h3>{{ k.nama }}</h3>
              <div class="infra-meta">
                <span class="infra-type">{{ k.jenis }}</span>
                <span class="infra-location">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  {{ k.lokasi }}
                </span>
              </div>
              <p class="infra-desc">Kawasan strategis dengan fasilitas lengkap untuk mendukung investasi {{ k.jenis.toLowerCase() }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. CTA -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>Tertarik Berinvestasi di Sulawesi Selatan?</h2>
          <p>Hubungi tim kami untuk konsultasi dan informasi lebih lanjut mengenai peluang investasi yang sesuai dengan kebutuhan Anda.</p>
          
          <div class="cta-buttons">
            <button class="btn-primary">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
              </svg>
              Hubungi Kami
            </button>
            <button class="btn-outline-white">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
              Ajukan Minat Investasi
            </button>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { dataSulsel, sektorData } from '@/data/sulselData.js'
import PetaLeaflet from '@/components/PetaLeaflet.vue'

const router = useRouter()

// Sinkronkan dengan data dari sulselData.js
const sektorList = [
  {
    id: 1,
    nama: 'Pertanian',
    deskripsi: 'Sektor pertanian menjadi tulang punggung ekonomi daerah dengan dukungan lahan subur dan sistem irigasi modern. Potensi investasi meliputi pengembangan teknologi pertanian dan industri pengolahan hasil pertanian.',
    subSektor: ['Padi & Palawija', 'Hortikultura', 'Agroindustri', 'Pertanian Organik']
  },
  {
    id: 2,
    nama: 'Perkebunan',
    deskripsi: 'Sektor perkebunan dengan komoditas unggulan seperti kelapa sawit, kakao, kelapa, dan tebu. Peluang investasi pada pengolahan hasil perkebunan dan industri hilir.',
    subSektor: ['Kelapa Sawit', 'Kakao', 'Kelapa', 'Tebu', 'Kopi']
  },
  {
    id: 3,
    nama: 'Perikanan',
    deskripsi: 'Didukung potensi kelautan dan perikanan yang besar dengan garis pantai terpanjang di Indonesia. Peluang investasi mencakup budidaya modern, cold storage, dan pengolahan hasil perikanan.',
    subSektor: ['Perikanan Tangkap', 'Budidaya Laut', 'Rumput Laut', 'Pengolahan Ikan', 'Garam']
  },
  {
    id: 4,
    nama: 'Industri',
    deskripsi: 'Industri pengolahan berkembang pesat didukung infrastruktur lengkap dan kebijakan investasi yang mendukung. Fokus pada industri berbasis sumber daya lokal dan manufaktur berteknologi.',
    subSektor: ['Pengolahan Pangan', 'Manufaktur', 'Industri Kreatif', 'Logistik', 'Perkapalan']
  },
  {
    id: 5,
    nama: 'Pariwisata',
    deskripsi: 'Destinasi wisata unggulan dengan daya tarik internasional seperti Toraja dan wisata bahari. Potensi pengembangan wisata berkelanjutan dan fasilitas pendukung pariwisata.',
    subSektor: ['Wisata Alam', 'Wisata Bahari', 'Wisata Budaya', 'Ekowisata', 'Agrowisata']
  }
]

const sektorAktif = ref(sektorList[0])

// Fungsi untuk menghitung statistik dari dataSulsel
const getStats = () => {
  return {
    totalKabupatenKota: dataSulsel.length,
    sektorDistribusi: sektorData.reduce((acc, sektor) => {
      acc[sektor] = dataSulsel.filter(item => item.sektor === sektor).length
      return acc
    }, {})
  }
}

// Proyek investasi diambil dari dataSulsel (maksimal 6 untuk ditampilkan)
const proyekList = computed(() => {
  return dataSulsel.map(item => ({
    id: item.id,
    nama: item.nama,
    sektor: item.sektor,
    lokasi: item.nama, // Nama kabupaten/kota
    nilai: item.nilai,
    deskripsi: item.deskripsi.substring(0, 150) + '...',
    lat: item.lat,
    lng: item.lng,
    website: item.website,
    kontak: item.kontak
  })).slice(0, 6) // Ambil 6 data pertama
})

const proyekTersaring = computed(() => {
  // Filter berdasarkan sektor aktif
  const filtered = dataSulsel
    .filter(item => item.sektor === sektorAktif.value.nama)
    .map(item => ({
      id: item.id,
      nama: item.nama,
      sektor: item.sektor,
      lokasi: item.nama,
      nilai: item.nilai,
      deskripsi: item.deskripsi.substring(0, 120) + '...'
    }))
  
  // Jika tidak ada data untuk sektor aktif, ambil 3 data pertama
  return filtered.length > 0 ? filtered.slice(0, 3) : proyekList.value.slice(0, 3)
})

const totalProyek = computed(() => dataSulsel.length)

// Statistik untuk Profile Section (diambil dari dataSulsel)
const profileStats = computed(() => {
  const stats = getStats()
  return {
    kabupatenKota: dataSulsel.length,
    luasWilayah: '46.108 km²', // Tetap sama karena ini data geografis
    sektorUnggulan: sektorData.length,
    totalProyek: dataSulsel.length
  }
})

// Fungsi untuk navigasi ke halaman detail
const goToDetail = (id) => {
  router.push({
    name: 'DetailProyek',
    params: { id: id }
  })
}

const filteredMarkers = computed(() => {
  return dataSulsel.map(item => ({
    ...item,
    color: getSektorColor(item.sektor)
  }))
})

const activeFilters = computed(() => ({
  sektor: sektorAktif.value.nama
}))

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

// Fungsi untuk fokus pada semua marker
const focusOnAllMarkers = () => {
  // Kirim event ke komponen PetaLeaflet untuk zoom ke semua marker
  const event = new CustomEvent('fit-to-markers')
  window.dispatchEvent(event)
}

// Fungsi untuk filter berdasarkan sektor aktif
const filterByActiveSector = () => {
  // Filter data untuk sektor aktif
  const filtered = dataSulsel.filter(item => item.sektor === sektorAktif.value.nama)
  
  // Kirim event ke peta untuk fokus pada marker yang difilter
  const event = new CustomEvent('filter-markers', {
    detail: {
      markers: filtered,
      sektor: sektorAktif.value.nama
    }
  })
  window.dispatchEvent(event)
}

// Fungsi untuk membuka peta penuh
const openFullMap = () => {
  // Navigasi ke halaman peta penuh
  router.push('/peta')
}

// Data kawasan & infrastruktur
const kawasan = [
  {
    nama: 'Kawasan Industri Makassar (KIMA)',
    jenis: 'Kawasan Industri',
    lokasi: 'Makassar'
  },
  {
    nama: 'Kawasan Ekonomi Khusus (KEK) Bantaeng',
    jenis: 'KEK',
    lokasi: 'Bantaeng'
  },
  {
    nama: 'Pelabuhan Makassar',
    jenis: 'Infrastruktur',
    lokasi: 'Makassar'
  },
  {
    nama: 'Bandara Internasional Sultan Hasanuddin',
    jenis: 'Infrastruktur',
    lokasi: 'Maros'
  }
]
</script>

<style scoped>
/* ========== GLOBAL STYLES ========== */
.page {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  background: #ffffff;
  color: #1a1a1a;
  line-height: 1.6;
  padding-top: 70px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

.section {
  padding: 80px 0;
}

.section-header {
  text-align: center;
  margin-bottom: 48px;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 16px;
  position: relative;
  display: inline-block;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, #1e40af, #3b82f6);
  border-radius: 2px;
}

.section-subtitle {
  font-size: 1.125rem;
  color: #64748b;
  max-width: 1100px;
  margin: 0 auto;
  text-align: justify;
}

/* ========== HERO SECTION ========== */
.hero-section {
  position: relative;
  height: 80vh;
  min-height: 600px;
  max-height: 800px;
  background: linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.2)),
              url('@/assets/profil.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
}

.hero-content {
  max-width: 800px;
  padding: 0 24px;
}

.breadcrumb {
  font-size: 0.875rem;
  color: #cbd5e1;
  margin-bottom: 16px;
  letter-spacing: 0.5px;
}

.hero-section h1 {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 20px;
  line-height: 1.2;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.hero-section .subtitle {
  font-size: 1.25rem;
  color: #e5e7eb;
  margin-bottom: 48px;
  line-height: 1.6;
}

.scroll-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-top: 40px;
  animation: bounce 2s infinite;
}

.scroll-indicator span {
  font-size: 0.875rem;
  color: #cbd5e1;
}

.scroll-indicator svg {
  width: 24px;
  height: 24px;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
}

/* ========== PROFILE SECTION ========== */
.profile-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  margin-top: 40px;
}

.profile-card {
  background: linear-gradient(135deg, #f8fafc, #f1f5f9);
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 32px;
  text-align: center;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.profile-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
  border-color: #1e40af;
}

.profile-icon {
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, #22c55e20, #3b82f620);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.profile-icon svg {
  width: 32px;
  height: 32px;
  color: #1e40af;
}

.profile-content h3 {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1e3a8a;
  margin-bottom: 8px;
}

.profile-content p {
  color: #64748b;
  font-size: 1rem;
  font-weight: 500;
}

/* ========== SECTORS SECTION ========== */
.sectors-tabs {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 40px;
  flex-wrap: wrap;
}

.sectors-tabs button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 24px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  color: #64748b;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 140px;
}

.sectors-tabs button:hover {
  border-color: #3052c2;
  color: #1e40af;
  transform: translateY(-2px);
}

.sectors-tabs button.active {
  background: linear-gradient(135deg, #1e40af, #1e40af);
  border-color: #1e40af;
  color: white;
  box-shadow: 0 10px 20px rgba(106, 119, 237, 0.2);
}

.tab-icon {
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tab-icon svg {
  width: 24px;
  height: 24px;
}

.sectors-tabs button.active .tab-icon svg {
  color: white;
}

.sector-detail-card {
  background: linear-gradient(135deg, #ffffff, #f8fafc);
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05);
}

.sector-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.sector-header h3 {
  font-size: 1.875rem;
  font-weight: 700;
  color: #1a1a1a;
}

.sector-badge {
  background: linear-gradient(135deg, #1e40af, #3b82f6);
  color: white;
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
}

.sector-description {
  font-size: 1.125rem;
  color: #475569;
  line-height: 1.7;
  margin-bottom: 32px;
}

.subsectors-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.subsector-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: #f1f5f9;
  border-radius: 12px;
  transition: all 0.2s ease;
}

.subsector-item:hover {
  background: #e2e8f0;
  transform: translateX(4px);
}

.subsector-item svg {
  width: 20px;
  height: 20px;
  color: #1e40af;
}

.subsector-item span {
  color: #475569;
  font-weight: 500;
}

/* ========== PROJECTS SECTION ========== */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 24px;
}

.project-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  overflow: hidden;
  transition: all 0.3s ease;
  position: relative;
}

.project-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.1);
}

.project-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  background: linear-gradient(135deg, #1e40af, #3b82f6);
  color: white;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  z-index: 1;
}

.project-content {
  padding: 32px;
}

.project-content h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 16px;
  line-height: 1.4;
}

.project-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e2e8f0;
}

.project-location {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #64748b;
  font-size: 0.875rem;
}

.project-location svg {
  width: 16px;
  height: 16px;
}

.project-value {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1e40af;
}

.project-desc {
  color: #64748b;
  line-height: 1.6;
  margin-bottom: 24px;
}

/* ========== DISTRIBUTION SECTION ========== */
.distribution-card {
  background: linear-gradient(135deg, #f8fafc, #ffffff);
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 48px;
}

.distribution-grid {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 48px;
  align-items: start;
}

.distribution-content h3 {
  font-size: 1.875rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 16px;
}

.distribution-content p {
  color: #475569;
  line-height: 1.7;
  margin-bottom: 32px;
  font-size: 1.05rem;
}

.distribution-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 32px;
}

.dist-stat {
  text-align: center;
  padding: 16px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.dist-stat:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
  border-color: #1e40af;
}

.dist-number {
  font-size: 2rem;
  font-weight: 800;
  color: #1e3a8a;
  margin-bottom: 4px;
}

.dist-label {
  font-size: 0.875rem;
  color: #64748b;
  font-weight: 500;
}

.distribution-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.btn-secondary {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  border: none;
  padding: 14px 20px;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
}

.btn-secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(59, 130, 246, 0.2);
}

.btn-secondary svg {
  width: 18px;
  height: 18px;
}

.btn-outline {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: transparent;
  color: #1e3a8a;
  border: 2px solid #1e3a8a;
  padding: 14px 20px;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
}

.btn-outline:hover {
  background: #1e3a8a;
  color: white;
  transform: translateY(-2px);
}

.btn-outline svg {
  width: 18px;
  height: 18px;
}

/* Map Container Styles */
.map-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  background: white;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
}

.map-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

.map-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1a1a1a;
}

.map-badge {
  background: linear-gradient(135deg, #1e40af, #2141e1);
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
}

.map-wrapper {
  flex: 1;
  min-height: 300px;
  position: relative;
}

.map-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
}

.map-legend {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  color: #64748b;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: inline-block;
}

.legend-color.agriculture {
  background: linear-gradient(135deg, #10b981, #059669);
}

.legend-color.fishery {
  background: linear-gradient(135deg, #0ea5e9, #0284c7);
}

.legend-color.industry {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.btn-text {
  display: flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: none;
  color: #3b82f6;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.btn-text:hover {
  background: rgba(59, 130, 246, 0.1);
  color: #1d4ed8;
}

.btn-text svg {
  width: 14px;
  height: 14px;
}

/* Responsive Styles */
@media (max-width: 1024px) {
  .distribution-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  
  .distribution-stats {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .distribution-card {
    padding: 32px 24px;
  }
  
  .distribution-stats {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
  
  .dist-stat {
    padding: 12px;
  }
  
  .dist-number {
    font-size: 1.75rem;
  }
  
  .map-legend {
    flex-direction: column;
    gap: 8px;
  }
  
  .map-footer {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
  }
}

@media (max-width: 480px) {
  .distribution-grid {
    gap: 24px;
  }
  
  .distribution-content h3 {
    font-size: 1.5rem;
  }
  
  .distribution-stats {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .dist-number {
    font-size: 1.5rem;
  }
  
  .distribution-actions {
    gap: 10px;
  }
  
  .btn-secondary,
  .btn-outline {
    padding: 12px 16px;
    font-size: 0.9rem;
  }
}

/* ========== INFRASTRUCTURE SECTION ========== */
.infrastructure-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.infra-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 32px;
  transition: all 0.3s ease;
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.infra-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
  border-color: #1e40af;
}

.infra-icon {
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, #22c55e20, #3b82f620);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.infra-icon svg {
  width: 24px;
  height: 24px;
  color: #1e40af;
}

.infra-content {
  flex: 1;
}

.infra-content h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 12px;
}

.infra-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.infra-type {
  background: #f1f5f9;
  color: #475569;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
}

.infra-location {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #64748b;
  font-size: 0.875rem;
}

.infra-location svg {
  width: 14px;
  height: 14px;
}

.infra-desc {
  color: #64748b;
  line-height: 1.6;
  font-size: 0.875rem;
}

/* ========== CTA SECTION ========== */
.cta-section {
  background: linear-gradient(135deg, #1e3a8a, #0f172a);
  color: white;
  padding: 100px 0;
  text-align: center;
}

.cta-content {
  max-width: 600px;
  margin: 0 auto;
}

.cta-content h2 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 20px;
  line-height: 1.2;
}

.cta-content p {
  color: #cbd5e1;
  font-size: 1.125rem;
  line-height: 1.7;
  margin-bottom: 40px;
}

.cta-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

/* ========== BUTTONS ========== */
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: linear-gradient(135deg, #1e40af, #1e3a8a);
  color: white;
  border: none;
  padding: 16px 32px;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(34, 197, 94, 0.3);
}

.btn-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: transparent;
  color: #1e3a8a;
  border: 1px solid #1e3a8a;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-outline:hover {
  background: #1e3a8a;
  color: white;
}

.btn-outline svg {
  width: 16px;
  height: 16px;
}

.btn-outline-white {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: transparent;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 16px 32px;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-outline-white:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: white;
}

.btn-outline-white svg {
  width: 18px;
  height: 18px;
}

/* ========== RESPONSIVE STYLES ========== */
@media (max-width: 1024px) {
  .hero-section h1 {
    font-size: 3rem;
  }
  
  .distribution-card {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  
  .distribution-visual {
    height: 250px;
  }
}

@media (max-width: 768px) {
  .section {
    padding: 60px 0;
  }
  
  .hero-section {
    height: 70vh;
    min-height: 500px;
  }
  
  .hero-section h1 {
    font-size: 2.5rem;
  }
  
  .hero-section .subtitle {
    font-size: 1.125rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .profile-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .sectors-tabs {
    gap: 12px;
  }
  
  .sectors-tabs button {
    min-width: 120px;
    padding: 20px;
  }
  
  .projects-grid {
    grid-template-columns: 1fr;
  }
  
  .infrastructure-grid {
    grid-template-columns: 1fr;
  }
  
  .cta-content h2 {
    font-size: 2rem;
  }
  
  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .btn-primary,
  .btn-outline-white {
    width: 100%;
    max-width: 300px;
  }
}

@media (max-width: 480px) {
  .hero-section h1 {
    font-size: 2rem;
  }
  
  .section-title {
    font-size: 1.75rem;
  }
  
  .profile-grid {
    grid-template-columns: 1fr;
  }
  
  .sectors-tabs {
    flex-direction: column;
    align-items: stretch;
  }
  
  .sectors-tabs button {
    min-width: auto;
  }
  
  .sector-detail-card {
    padding: 24px;
  }
  
  .distribution-stats {
    grid-template-columns: 1fr;
  }
  
  .distribution-card {
    padding: 32px 24px;
  }
}
</style>