<template>
    <div class="sektor-page">
        <!-- Hero Section -->
        <div class="hero-section">
        <div class="hero-background">
            <div class="bg-pattern"></div>
        </div>
        
        <div class="hero-container">
            <div class="breadcrumb">
            <router-link to="/" class="breadcrumb-link">Beranda</router-link>
            <span class="breadcrumb-separator">›</span>
            <router-link to="/proyek" class="breadcrumb-link">Proyek Investasi</router-link>
            <span class="breadcrumb-separator">›</span>
            <span class="breadcrumb-current">Sektor Unggulan</span>
            </div>
            
            <div class="hero-content">
            <div class="hero-text">
                <h1 class="hero-title">
                Sektor <span class="highlight">Unggulan</span> Investasi
                <span class="subtitle">Sulawesi Selatan</span>
                </h1>
                <p class="hero-description">
                Temukan peluang investasi berdasarkan 8 sektor prioritas di Sulawesi Selatan. 
                Setiap sektor menawarkan potensi dan keunggulan tersendiri untuk pengembangan bisnis.
                </p>
            
                <div class="hero-stats-simple">
                    <div class="hero-stat-simple">
                        <div class="stat-number">{{ totalProyek }}+</div>
                        <div class="stat-label">Proyek Investasi</div>
                    </div>
                    <div class="hero-stat-simple">
                        <div class="stat-number">{{ sektorList.length }}</div>
                        <div class="stat-label">Sektor Unggulan</div>
                    </div>
                </div>
            </div>
            
            <div class="hero-illustration">
                <div class="illustration-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>
                </svg>
                </div>
                <p class="illustration-text">
                Data resmi dari DPM/TSP Provinsi Sulawesi Selatan
                </p>
            </div>
            </div>
        </div>
        </div>

        <!-- Main Content -->
        <div class="main-content">
        <!-- Sektor Grid -->
        <div class="container">
            <div class="section-header">
            <h2 class="section-title">
                8 Sektor <span class="highlight">Prioritas</span> Investasi
            </h2>
            <p class="section-subtitle">
                Berdasarkan data dari 24 kabupaten/kota di Sulawesi Selatan
            </p>
            </div>

            <div class="sektor-grid">
            <!-- Pertanian -->
            <div class="sektor-card" @click="navigateToSektor('Pertanian')">
                <div class="sektor-header">
                <div class="sektor-icon" style="background: rgba(34, 197, 94, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.51-2H9a3 3 0 0 1 0-6h7.5a3 3 0 0 1 .87 5.87A4 4 0 0 1 18 13.87"/>
                    <path d="M9 13.87a4 4 0 0 0 6 0"/>
                    <path d="M12 16v5"/>
                    <path d="M5 21h14"/>
                    </svg>
                </div>
                <div class="sektor-badge">{{ getSektorCount('Pertanian') }} Proyek</div>
                </div>
                
                <div class="sektor-body">
                <h3 class="sektor-title">Pertanian</h3>
                <p class="sektor-desc">
                    Lumbung padi, jagung, bawang merah, dan hortikultura dengan sistem irigasi teknis dan agroindustri modern.
                </p>
                
                <div class="sektor-features">
                    <span class="feature-tag">Padi & Jagung</span>
                    <span class="feature-tag">Bawang Merah</span>
                    <span class="feature-tag">Hortikultura</span>
                </div>
                </div>
                
                <div class="sektor-footer">
                <div class="sektor-location">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                    </svg>
                    {{ getSektorExamples('Pertanian').join(', ') }}
                </div>
                <button class="sektor-button" @click.stop="navigateToSektor('Pertanian')">
                    Lihat {{ getSektorCount('Pertanian') }} Proyek
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </button>
                </div>
            </div>

            <!-- Perkebunan -->
            <div class="sektor-card" @click="navigateToSektor('Perkebunan')">
                <div class="sektor-header">
                <div class="sektor-icon" style="background: rgba(245, 158, 11, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 22V8"/>
                    <path d="M5 12H2a10 10 0 0 0 20 0h-3"/>
                    <circle cx="12" cy="5" r="3"/>
                    </svg>
                </div>
                <div class="sektor-badge">{{ getSektorCount('Perkebunan') }} Proyek</div>
                </div>
                
                <div class="sektor-body">
                <h3 class="sektor-title">Perkebunan</h3>
                <p class="sektor-desc">
                    Kelapa sawit, kakao, kelapa, tebu, dan kopi dengan perkebunan skala besar dan industri hilir terintegrasi.
                </p>
                
                <div class="sektor-features">
                    <span class="feature-tag">Kelapa Sawit</span>
                    <span class="feature-tag">Kakao</span>
                    <span class="feature-tag">Tebu</span>
                </div>
                </div>
                
                <div class="sektor-footer">
                <div class="sektor-location">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                    </svg>
                    {{ getSektorExamples('Perkebunan').join(', ') }}
                </div>
                <button class="sektor-button" @click.stop="navigateToSektor('Perkebunan')">
                    Lihat {{ getSektorCount('Perkebunan') }} Proyek
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </button>
                </div>
            </div>

            <!-- Perikanan -->
            <div class="sektor-card" @click="navigateToSektor('Perikanan')">
                <div class="sektor-header">
                <div class="sektor-icon" style="background: rgba(59, 130, 246, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                    <path d="M2 17l10 5 10-5"/>
                    <path d="M2 12l10 5 10-5"/>
                    </svg>
                </div>
                <div class="sektor-badge">{{ getSektorCount('Perikanan') }} Proyek</div>
                </div>
                
                <div class="sektor-body">
                <h3 class="sektor-title">Perikanan</h3>
                <p class="sektor-desc">
                    Budidaya dan tangkap udang, bandeng, rumput laut, serta pengolahan hasil perikanan dan cold storage modern.
                </p>
                
                <div class="sektor-features">
                    <span class="feature-tag">Udang</span>
                    <span class="feature-tag">Rumput Laut</span>
                    <span class="feature-tag">Garam</span>
                </div>
                </div>
                
                <div class="sektor-footer">
                <div class="sektor-location">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                    </svg>
                    {{ getSektorExamples('Perikanan').join(', ') }}
                </div>
                <button class="sektor-button" @click.stop="navigateToSektor('Perikanan')">
                    Lihat {{ getSektorCount('Perikanan') }} Proyek
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </button>
                </div>
            </div>

            <!-- Peternakan -->
            <div class="sektor-card" @click="navigateToSektor('Peternakan')">
                <div class="sektor-header">
                <div class="sektor-icon" style="background: rgba(168, 85, 247, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 10l9-7 9 7v11H3V10z"/>
                    <path d="M9 21v-6h6v6"/>
                    </svg>
                </div>
                <div class="sektor-badge">{{ getSektorCount('Peternakan') }} Proyek</div>
                </div>
                
                <div class="sektor-body">
                <h3 class="sektor-title">Peternakan</h3>
                <p class="sektor-desc">
                    Peternakan sapi potong dan unggas dengan sistem intensif, rumah potong hewan modern, dan industri pakan ternak.
                </p>
                
                <div class="sektor-features">
                    <span class="feature-tag">Sapi Potong</span>
                    <span class="feature-tag">Unggas</span>
                    <span class="feature-tag">Pakan Ternak</span>
                </div>
                </div>
                
                <div class="sektor-footer">
                <div class="sektor-location">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                    </svg>
                    {{ getSektorExamples('Peternakan').join(', ') }}
                </div>
                <button class="sektor-button" @click.stop="navigateToSektor('Peternakan')">
                    Lihat {{ getSektorCount('Peternakan') }} Proyek
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </button>
                </div>
            </div>

            <!-- Pertambangan -->
            <div class="sektor-card" @click="navigateToSektor('Pertambangan')">
                <div class="sektor-header">
                <div class="sektor-icon" style="background: rgba(251, 146, 60, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <path d="M3 9h18"/>
                    <path d="M9 21V9"/>
                    </svg>
                </div>
                <div class="sektor-badge">{{ getSektorCount('Pertambangan') }} Proyek</div>
                </div>
                
                <div class="sektor-body">
                <h3 class="sektor-title">Pertambangan</h3>
                <p class="sektor-desc">
                    Nikel, marmer, granit, dan bahan galian lainnya dengan smelter modern dan industri pengolahan mineral.
                </p>
                
                <div class="sektor-features">
                    <span class="feature-tag">Nikel</span>
                    <span class="feature-tag">Marmer</span>
                    <span class="feature-tag">Granit</span>
                </div>
                </div>
                
                <div class="sektor-footer">
                <div class="sektor-location">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                    </svg>
                    {{ getSektorExamples('Pertambangan').join(', ') }}
                </div>
                <button class="sektor-button" @click.stop="navigateToSektor('Pertambangan')">
                    Lihat {{ getSektorCount('Pertambangan') }} Proyek
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </button>
                </div>
            </div>

            <!-- Industri -->
            <div class="sektor-card" @click="navigateToSektor('Industri')">
                <div class="sektor-header">
                <div class="sektor-icon" style="background: rgba(139, 92, 246, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                    </svg>
                </div>
                <div class="sektor-badge">{{ getSektorCount('Industri') }} Proyek</div>
                </div>
                
                <div class="sektor-body">
                <h3 class="sektor-title">Industri</h3>
                <p class="sektor-desc">
                    Industri pengolahan, manufaktur, perkapalan, semen, dan kawasan industri terpadu dengan fasilitas lengkap.
                </p>
                
                <div class="sektor-features">
                    <span class="feature-tag">Perkapalan</span>
                    <span class="feature-tag">Semen</span>
                    <span class="feature-tag">Manufaktur</span>
                </div>
                </div>
                
                <div class="sektor-footer">
                <div class="sektor-location">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                    </svg>
                    {{ getSektorExamples('Industri').join(', ') }}
                </div>
                <button class="sektor-button" @click.stop="navigateToSektor('Industri')">
                    Lihat {{ getSektorCount('Industri') }} Proyek
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </button>
                </div>
            </div>

            <!-- Perdagangan -->
            <div class="sektor-card" @click="navigateToSektor('Perdagangan')">
                <div class="sektor-header">
                <div class="sektor-icon" style="background: rgba(14, 165, 233, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="7" width="20" height="15" rx="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                    </svg>
                </div>
                <div class="sektor-badge">{{ getSektorCount('Perdagangan') }} Proyek</div>
                </div>
                
                <div class="sektor-body">
                <h3 class="sektor-title">Perdagangan</h3>
                <p class="sektor-desc">
                    Pusat perdagangan, retail, logistik, pelabuhan, dan bandara dengan infrastruktur modern dan akses strategis.
                </p>
                
                <div class="sektor-features">
                    <span class="feature-tag">Retail</span>
                    <span class="feature-tag">Logistik</span>
                    <span class="feature-tag">Pelabuhan</span>
                </div>
                </div>
                
                <div class="sektor-footer">
                <div class="sektor-location">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                    </svg>
                    {{ getSektorExamples('Perdagangan').join(', ') }}
                </div>
                <button class="sektor-button" @click.stop="navigateToSektor('Perdagangan')">
                    Lihat {{ getSektorCount('Perdagangan') }} Proyek
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </button>
                </div>
            </div>

            <!-- Pariwisata -->
            <div class="sektor-card" @click="navigateToSektor('Pariwisata')">
                <div class="sektor-header">
                <div class="sektor-icon" style="background: rgba(236, 72, 153, 0.1);">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 6v6l4 2"/>
                    </svg>
                </div>
                <div class="sektor-badge">{{ getSektorCount('Pariwisata') }} Proyek</div>
                </div>
                
                <div class="sektor-body">
                <h3 class="sektor-title">Pariwisata</h3>
                <p class="sektor-desc">
                    Wisata budaya Toraja, bahari, alam, dan ekowisata dengan akomodasi modern dan festival budaya internasional.
                </p>
                
                <div class="sektor-features">
                    <span class="feature-tag">Budaya</span>
                    <span class="feature-tag">Bahari</span>
                    <span class="feature-tag">Ekowisata</span>
                </div>
                </div>
                
                <div class="sektor-footer">
                <div class="sektor-location">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                    </svg>
                    {{ getSektorExamples('Pariwisata').join(', ') }}
                </div>
                <button class="sektor-button" @click.stop="navigateToSektor('Pariwisata')">
                    Lihat {{ getSektorCount('Pariwisata') }} Proyek
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </button>
                </div>
            </div>
            </div>

            <!-- Statistik Distribusi -->
            <div class="stats-section">
            <h3 class="stats-title">Distribusi Proyek per Sektor</h3>
            <div class="stats-grid">
                <div class="stat-item" v-for="sektor in sektorList" :key="sektor">
                <div class="stat-label">{{ sektor }}</div>
                <div class="stat-bar">
                    <div
                    class="stat-fill"
                    :style="{
                        width: `${(getSektorCount(sektor) / totalProyek * 100)}%`,
                        background: getSektorColor(sektor)
                    }"
                    ></div>
                </div>
                <div class="stat-value">{{ getSektorCount(sektor) }} proyek</div>
                </div>
            </div>
            </div>
        </div>
        </div>

        <!-- CTA Section -->
        <div class="cta-section">
        <div class="container">
            <div class="cta-content">
            <h2 class="cta-title">Tertarik dengan Potensi Investasi?</h2>
            <p class="cta-description">
                Jelajahi lebih detail setiap proyek investasi atau gunakan peta interaktif 
                untuk menemukan lokasi yang strategis sesuai kebutuhan bisnis Anda.
            </p>
            
            <div class="cta-buttons">
                <router-link to="/peta" class="cta-button primary">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                </svg>
                Jelajahi Peta Interaktif
                </router-link>
                
                <router-link to="/projects" class="cta-button secondary">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <polyline points="10 9 9 9 8 9"/>
                </svg>
                Lihat Semua Proyek
                </router-link>
            </div>
            </div>
        </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { dataSulsel, sektorData } from '@/data/sulselData.js'

const router = useRouter()

// Data dari sulselData.js
const markerData = ref(dataSulsel)

// Computed properties
const sektorList = computed(() => {
  // Gunakan sektorData yang sudah didefinisikan
  return sektorData
})

const totalProyek = computed(() => {
  return markerData.value.length
})

const uniqueKabupaten = computed(() => {
  const kabupatens = markerData.value.map(item => item.nama)
  return [...new Set(kabupatens.filter(Boolean))].length
})

const totalNilaiInvestasi = computed(() => {
  // Hitung total nilai investasi dalam triliun
  let total = 0
  markerData.value.forEach(item => {
    const nilai = item.nilai || 'Rp 0'
    const angka = parseFloat(nilai.replace(/[^0-9.]/g, ''))
    const multiplier = nilai.includes('T') ? 1000 : nilai.includes('M') ? 1 : 0
    total += (angka * multiplier)
  })
  return `${(total / 1000).toFixed(1)} T`
})

// Methods
const getSektorCount = (sektorName) => {
  return markerData.value.filter(item => item.sektor === sektorName).length
}

const getSektorExamples = (sektorName) => {
  const examples = markerData.value
    .filter(item => item.sektor === sektorName)
    .slice(0, 2)
    .map(item => item.nama.replace('Kabupaten ', '').replace('Kota ', ''))
  return examples.length > 0 ? examples : ['Beragam Lokasi']
}

const getSektorColor = (sektor) => {
  const colors = {
    'Pertanian': '#22c55e',
    'Perkebunan': '#f59e0b',
    'Perikanan': '#3b82f6',
    'Peternakan': '#a855f7',
    'Pertambangan': '#fb923c',
    'Industri': '#8b5cf6',
    'Perdagangan': '#0ea5e9',
    'Pariwisata': '#ec4899'
  }
  return colors[sektor] || '#60a5fa'
}

const navigateToSektor = (sektor) => {
  console.log('Navigating to sector:', sektor)
  router.push({
    path: '/search-results',
    query: { 
      q: sektor.toLowerCase(),           // Kata kunci
      filter: sektor.toLowerCase().replace(/\s+/g, '_'), // Untuk filter spesifik
      type: 'sector'                      // Tipe pencarian
    }
  })
}

// Lifecycle
onMounted(() => {
  console.log('Data sektor loaded:', sektorList.value)
})
</script>

<style scoped>
.sektor-page {
  background: #f8fafc;
}

/* ========== HERO SECTION ========== */
.hero-section {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: white;
  position: relative;
  overflow: hidden;
  padding: 60px 0;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.bg-pattern {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image:
    radial-gradient(circle at 20% 80%, rgba(30, 64, 175, 0.15) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%);
  opacity: 0.5;
}

.hero-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
  position: relative;
  z-index: 2;
}

/* Breadcrumb */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 30px;
  font-size: 0.9rem;
  color: #cbd5e1;
}

.breadcrumb-link {
  color: #cbd5e1;
  text-decoration: none;
  transition: color 0.3s;
}

.breadcrumb-link:hover {
  color: #60a5fa;
}

.breadcrumb-separator {
  color: #64748b;
}

.breadcrumb-current {
  color: #60a5fa;
  font-weight: 500;
}

/* Hero Content */
.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.hero-text {
  max-width: 700px;
}

.hero-title {
  font-size: 3rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 20px;
  color: white;
}

.hero-title .highlight {
  color: #60a5fa;
}

.hero-title .subtitle {
  display: block;
  font-size: 2.2rem;
  margin-top: 5px;
}

.hero-description {
  font-size: 1.1rem;
  line-height: 1.7;
  color: #cbd5e1;
  margin-bottom: 40px;
  max-width: 600px;
}

/* Hero Stats */
/* CSS untuk hero stats sederhana */
.hero-stats-simple {
  display: flex;
  gap: 40px;
  margin-top: 30px;
}

.hero-stat-simple {
  text-align: left;
}

.hero-stat-simple .stat-number {
  font-size: 2.5rem;
  font-weight: 800;
  color: #60a5fa;
  margin-bottom: 5px;
  line-height: 1;
}

.hero-stat-simple .stat-label {
  font-size: 0.9rem;
  color: #cbd5e1;
  text-transform: uppercase;
  letter-spacing: 1px;
  opacity: 0.9;
}

@media (max-width: 768px) {
  .hero-stats-simple {
    gap: 30px;
  }
  
  .hero-stat-simple .stat-number {
    font-size: 2rem;
  }
}

/* Hero Illustration */
.hero-illustration {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
}

.illustration-icon {
  width: 100px;
  height: 100px;
  border-radius: 20px;
  background: rgba(96, 165, 250, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
}

.illustration-icon svg {
  width: 48px;
  height: 48px;
  color: #60a5fa;
}

.illustration-text {
  color: #cbd5e1;
  text-align: center;
  font-size: 0.9rem;
  max-width: 200px;
}

/* ========== MAIN CONTENT ========== */
.main-content {
  padding: 80px 40px;
  background: white;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

/* Section Header */
.section-header {
  text-align: center;
  margin-bottom: 60px;
}

.section-title {
  font-size: 2.8rem;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 15px;
}

.section-title .highlight {
  color: #60a5fa;
}

.section-subtitle {
  font-size: 1.1rem;
  color: #64748b;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

/* Sektor Grid */
.sektor-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 25px;
  margin-bottom: 80px;
}

/* Sektor Card */
.sektor-card {
  background: #f8fafc;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.sektor-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  border-color: #60a5fa;
}

/* Card Header */
.sektor-header {
  padding: 25px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.sektor-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sektor-icon svg {
  width: 32px;
  height: 32px;
  stroke-width: 2;
}

.sektor-badge {
  background: rgba(96, 165, 250, 0.1);
  color: #1e40af;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
}

/* Card Body */
.sektor-body {
  padding: 0 25px;
  flex-grow: 1;
  margin-bottom: 20px;
}

.sektor-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 12px;
}

.sektor-desc {
  color: #64748b;
  line-height: 1.6;
  margin-bottom: 20px;
  font-size: 0.95rem;
  min-height: 72px;
}

/* Features */
.sektor-features {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.feature-tag {
  background: rgba(96, 165, 250, 0.1);
  color: #1e40af;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 500;
  white-space: nowrap;
}

/* Card Footer */
.sektor-footer {
  padding: 25px;
  border-top: 1px solid #e2e8f0;
  margin-top: auto;
}

.sektor-location {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #64748b;
  font-size: 0.85rem;
  margin-bottom: 15px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sektor-location svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.sektor-button {
  width: 100%;
  padding: 14px;
  background: #60a5fa;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s;
}

.sektor-button:hover {
  background: #1e40af;
}

.sektor-button svg {
  width: 20px;
  height: 20px;
}

/* ========== STATISTICS SECTION ========== */
.stats-section {
  margin-top: 80px;
  padding: 40px;
  background: #f8fafc;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
}

.stats-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 30px;
  text-align: center;
}

.stats-grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.stat-item {
  display: grid;
  grid-template-columns: 150px 1fr 100px;
  align-items: center;
  gap: 20px;
}

.stat-label {
  font-weight: 600;
  color: #1e293b;
  font-size: 1rem;
  text-align: right;
}

.stat-bar {
  height: 20px;
  background: #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
}

.stat-fill {
  height: 100%;
  border-radius: 10px;
  transition: width 1s ease-in-out;
}

.stat-value {
  font-weight: 600;
  color: #64748b;
  font-size: 0.95rem;
}

/* ========== CTA SECTION ========== */
.cta-section {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  padding: 80px 40px;
  color: white;
}

.cta-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.cta-title {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 20px;
  color: white;
}

.cta-description {
  font-size: 1.1rem;
  color: #cbd5e1;
  margin-bottom: 40px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.7;
}

.cta-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.cta-button {
  padding: 16px 32px;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  transition: all 0.3s;
  border: 2px solid transparent;
}

.cta-button.primary {
  background: #60a5fa;
  color: white;
}

.cta-button.primary:hover {
  background: #1e40af;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(96, 165, 250, 0.3);
}

.cta-button.secondary {
  background: transparent;
  color: white;
  border-color: rgba(255, 255, 255, 0.3);
}

.cta-button.secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: #60a5fa;
  transform: translateY(-2px);
}

.cta-button svg {
  width: 20px;
  height: 20px;
}

/* ========== RESPONSIVE ========== */

/* Tablet Landscape */
@media (max-width: 1200px) {
  .sektor-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .hero-stats {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-title .subtitle {
    font-size: 1.8rem;
  }
  
  .section-title {
    font-size: 2.4rem;
  }
}

/* Tablet Portrait */
@media (max-width: 992px) {
  .hero-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .hero-illustration {
    order: -1;
    max-width: 400px;
    margin: 0 auto;
  }
  
  .sektor-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .stat-item {
    grid-template-columns: 120px 1fr 80px;
    gap: 15px;
  }
  
  .hero-container,
  .main-content,
  .cta-section {
    padding-left: 30px;
    padding-right: 30px;
  }
  
  .hero-title {
    font-size: 2.2rem;
  }
  
  .hero-title .subtitle {
    font-size: 1.6rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
}

/* Mobile */
@media (max-width: 768px) {
  .hero-section {
    padding: 40px 0;
  }
  
  .main-content {
    padding: 50px 20px;
  }
  
  .cta-section {
    padding: 50px 20px;
  }
  
  .hero-container,
  .main-content,
  .cta-section {
    padding-left: 20px;
    padding-right: 20px;
  }
  
  .sektor-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .sektor-card {
    max-width: 400px;
    margin: 0 auto;
  }
  
  .stats-section {
    padding: 30px 20px;
  }
  
  .stat-item {
    grid-template-columns: 1fr;
    gap: 10px;
    text-align: center;
  }
  
  .stat-label {
    text-align: center;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-title .subtitle {
    font-size: 1.4rem;
  }
  
  .section-title {
    font-size: 1.8rem;
  }
  
  .cta-title {
    font-size: 2rem;
  }
  
  .cta-buttons {
    flex-direction: column;
  }
  
  .cta-button {
    width: 100%;
    justify-content: center;
  }
}

/* Small Mobile */
@media (max-width: 480px) {
  .hero-title {
    font-size: 1.8rem;
  }
  
  .hero-title .subtitle {
    font-size: 1.2rem;
  }
  
  .section-title {
    font-size: 1.6rem;
  }
  
  .hero-description,
  .section-subtitle,
  .cta-description {
    font-size: 1rem;
  }
  
  .sektor-header {
    padding: 20px;
  }
  
  .sektor-body {
    padding: 0 20px;
  }
  
  .sektor-footer {
    padding: 20px;
  }
  
  .sektor-icon {
    width: 50px;
    height: 50px;
  }
  
  .sektor-icon svg {
    width: 24px;
    height: 24px;
  }
  
  .sektor-title {
    font-size: 1.3rem;
  }
  
  .sektor-desc {
    min-height: auto;
  }
  
  .stats-title {
    font-size: 1.5rem;
  }
}
</style>