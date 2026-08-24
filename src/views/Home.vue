<template>
  <div class="home">
    <!-- Hero Section menggunakan komponen HeroSection -->
    <div class="fullscreen-hero">
      <div class="hero-background">
        <div class="bg-pattern"></div>
      </div>
      
      <div class="hero-container">
      <!-- Main Content -->
        <div class="hero-content-wrapper">
          <!-- Left Side: Title & Description -->
          <div class="hero-text-section">
            <h1 class="main-title">
              PETA PELUANG INVESTASI
              <span class="highlight">SULAWESI SELATAN</span>
            </h1>
            
            <p class="hero-description">
              Platform digital resmi untuk menampilkan informasi peluang investasi di seluruh 
              wilayah Sulawesi Selatan secara visual dan interaktif. Data resmi dari 
              DPM/TSP Provinsi Sulawesi Selatan.
            </p>
            
            <!-- Quick Stats -->
            <div class="stats-grid">
              <div class="stat-card">
                <div class="stat-number">24</div>
                <div class="stat-label">Kabupaten/Kota</div>
              </div>
              <div class="stat-card">
                <div class="stat-number">150+</div>
                <div class="stat-label">Peluang Investasi</div>
              </div>
              <div class="stat-card">
                <div class="stat-number">8</div>
                <div class="stat-label">Sektor Prioritas</div>
              </div>
            </div>
          </div>

          <!-- Right Side: Search & Features -->
          <div class="hero-action-section">
            <!-- Search Box -->
            <div class="search-card">
              <h3 class="search-title">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="M21 21l-4.35-4.35"/>
                </svg>
                Cari Peluang Investasi
              </h3>
              
              <div class="search-input-group">
                <input
                  type="text"
                  v-model="searchQuery"
                  @keyup.enter="performSearch"
                  placeholder="Masukkan kata kunci (contoh: pertanian, makassar, industri)"
                  class="main-search-input"
                >
                <button @click="performSearch" class="search-action-btn">
                  Cari
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
              
              <!-- Quick Filters -->
              <div class="quick-filters">
                <span class="filter-label">Cari cepat:</span>
                <div class="filter-tags">
                  <button @click="quickSearch('Pertanian')" class="filter-tag">Pertanian</button>
                  <button @click="quickSearch('Perikanan')" class="filter-tag">Perikanan</button>
                  <button @click="quickSearch('Pariwisata')" class="filter-tag">Pariwisata</button>
                  <button @click="quickSearch('Industri')" class="filter-tag">Industri</button>
                </div>
              </div>
            </div>

            <!-- Quick Access Cards -->
            <div class="access-grid">
              <router-link to="/peta" class="access-card map-card" @click="closeMobileMenu">
                <div class="access-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div class="access-content">
                  <h4>Peta Interaktif</h4>
                  <p>Jelajahi peluang di peta</p>
                </div>
              </router-link>
              
              <router-link to="/sektor" class="access-card sectors-card" @click="closeMobileMenu">
                <div class="access-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>
                  </svg>
                </div>
                <div class="access-content">
                  <h4>Sektor Prioritas</h4>
                  <p>Lihat per sektor</p>
                </div>
              </router-link>
              
              <router-link to="/data" class="access-card data-card" @click="closeMobileMenu">
                <div class="access-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>
                    <path d="M22 12A10 10 0 0 0 12 2v10z"/>
                  </svg>
                </div>
                <div class="access-content">
                  <h4>Data & Statistik</h4>
                  <p>Analisis lengkap</p>
                </div>
              </router-link>
              
              <router-link to="/download" class="access-card download-card" @click="closeMobileMenu">
                <div class="access-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                  </svg>
                </div>
                <div class="access-content">
                  <h4>Download Data</h4>
                  <p>Data terstruktur</p>
                </div>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- SECTION 1: SEKTOR UNGGULAN DAERAH -->
    <div class="sectors-section">
      <div class="sector-background">
        <div class="bg-patternsector"></div>
      </div>
      <div class="container">
        <!-- Header Section -->
        <div class="sectors-header">
          <h2 class="section-title">
            Sektor <span class="highlight">Unggulan</span> Daerah
          </h2>
          <p class="section-subtitle">
            Temukan potensi investasi berdasarkan sektor prioritas di Sulawesi Selatan
          </p>
          <router-link to="/sektor" class="view-all-btn">
            Lihat Semua Sektor
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </router-link>
        </div>

        <!-- Sectors Grid -->
        <div class="sectors-grid">
          <!-- Agriculture -->
          <div class="sector-card agriculture" @click="navigateToSektor('Pertanian')">
            <div class="sector-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.51-2H9a3 3 0 0 1 0-6h7.5a3 3 0 0 1 .87 5.87A4 4 0 0 1 18 13.87"/>
                <path d="M9 13.87a4 4 0 0 0 6 0"/>
                <path d="M12 16v5"/>
                <path d="M5 21h14"/>
              </svg>
            </div>
            <div class="sector-content">
              <h3>Pertanian</h3>
              <p>Komoditas unggulan: Kakao, Kelapa, Padi, Jagung</p>
              <div class="sector-stats">
                <span>{{ getSektorCount('Pertanian') }}+ Peluang</span>
                <span>{{ getSektorLocations('Pertanian') }} Kabupaten</span>
              </div>
            </div>
            <div class="sector-link">
              Jelajahi
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>

          <!-- Fisheries -->
          <div class="sector-card fisheries" @click="navigateToSektor('Perikanan')">
            <div class="sector-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                <path d="M12 7v10"/>
                <path d="M7 12h10"/>
              </svg>
            </div>
            <div class="sector-content">
              <h3>Perikanan</h3>
              <p>Budi daya & tangkap: Udang, Bandeng, Rumput Laut</p>
              <div class="sector-stats">
                <span>{{ getSektorCount('Perikanan') }}+ Peluang</span>
                <span>{{ getSektorLocations('Perikanan') }} Kabupaten</span>
              </div>
            </div>
            <div class="sector-link">
              Jelajahi
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>

          <!-- Tourism -->
          <div class="sector-card tourism" @click="navigateToSektor('Pariwisata')">
            <div class="sector-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div class="sector-content">
              <h3>Pariwisata</h3>
              <p>Destinasi wisata alam, budaya, dan bahari</p>
              <div class="sector-stats">
                <span>{{ getSektorCount('Pariwisata') }}+ Peluang</span>
                <span>{{ getSektorLocations('Pariwisata') }} Kabupaten</span>
              </div>
            </div>
            <div class="sector-link">
              Jelajahi
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>

          <!-- Industry -->
          <div class="sector-card industry" @click="navigateToSektor('Industri')">
            <div class="sector-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
              </svg>
            </div>
            <div class="sector-content">
              <h3>Industri</h3>
              <p>Pengolahan hasil pertanian & perikanan</p>
              <div class="sector-stats">
                <span>{{ getSektorCount('Industri') }}+ Peluang</span>
                <span>{{ getSektorLocations('Industri') }} Kawasan</span>
              </div>
            </div>
            <div class="sector-link">
              Jelajahi
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- SECTION 2: PROYEK UNGGULAN -->
    <div class="projects-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">
            Proyek <span class="highlight">Unggulan</span>
          </h2>
          <p class="section-subtitle">
            Peluang investasi dengan potensi tinggi dan dukungan pemerintah daerah
          </p>
          <router-link to="/projects" class="view-all-btn">
            Lihat Semua Proyek
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </router-link>
        </div>
        
        <div class="projects-grid">
          <div
            v-for="project in featuredProjects"
            :key="project.id"
            class="project-card"
            @click="navigateToProject(project.id)"
          >
            <div class="project-content">
              <div class="project-header">
                <h3>{{ project.nama }}</h3>
                <span class="project-type">{{ project.jenis }}</span>
              </div>
              
              <div class="project-meta">
                <div class="project-location">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  {{ project.lokasi }}
                </div>
                <div class="project-value">{{ project.nilai }}</div>
              </div>
              
              <p class="project-description">{{ truncateDescription(project.deskripsi) }}</p>
              
              <div class="project-tags">
                <span class="tag">Investasi</span>
                <span class="tag">{{ project.sektor }}</span>
              </div>
            </div>
            
            <div class="project-link" @click="navigateToProject(project.id)">
              Lihat Detail Proyek
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- SECTION 3: PETA INTERAKTIF PREVIEW -->
    <div class="map-preview-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">
            Jelajahi <span class="highlight">Peta Interaktif</span> Investasi
          </h2>
          <p class="section-subtitle">
            Temukan lokasi strategis dan peluang investasi di seluruh Sulawesi Selatan
          </p>
        </div>
        
        <div class="map-wrapper">
          <PetaLeaflet
            :markers="filteredMarkers"
            :active-filters="activeFilters"
          ref="petaComponent"
          />
        </div>
        
        <div class="map-features-grid">
          <div class="map-feature">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <h3>Navigasi Peta</h3>
            <p>Zoom dan pan untuk jelajahi wilayah Sulawesi Selatan</p>
          </div>
          
          <div class="map-feature">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <h3>Filter Sektor</h3>
            <p>Temukan berdasarkan 8 sektor prioritas investasi</p>
          </div>
          
          <div class="map-feature">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 20h9"/>
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
              </svg>
            </div>
            <h3>Detail Informasi</h3>
            <p>Akses data lengkap setiap peluang investasi</p>
          </div>
        </div>
        
        <div class="section-action">
          <router-link to="/peta" class="primary-button">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            Buka Peta Interaktif
          </router-link>
        </div>
      </div>
    </div>

    <!-- SECTION 4: STATISTIK -->
    <div class="stats-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">
            Statistik <span class="highlight">Investasi</span>
          </h2>
          <p class="section-subtitle">
            Data lengkap dan terbaru peluang investasi di Sulawesi Selatan
          </p>
        </div>
        
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div class="stat-value">{{ totalKabupatenKota }}</div>
            <div class="stat-label">Kabupaten/Kota</div>
          </div>
          
          <div class="stat-item">
            <div class="stat-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="7" width="20" height="15" rx="2"/>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
              </svg>
            </div>
            <div class="stat-value">{{ sektorData.length }}</div>
            <div class="stat-label">Sektor Prioritas</div>
          </div>
          
          <div class="stat-item">
            <div class="stat-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <div class="stat-value">{{ formatTotalInvestment() }}</div>
            <div class="stat-label">Total Investasi</div>
          </div>
          
          <div class="stat-item">
            <div class="stat-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <div class="stat-value">{{ totalKota }}</div>
            <div class="stat-label">Kota</div>
          </div>
          
          <div class="stat-item">
            <div class="stat-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <div class="stat-value">{{ totalKabupaten }}</div>
            <div class="stat-label">Kabupaten</div>
          </div>
          
          <div class="stat-item">
            <div class="stat-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
              </svg>
            </div>
            <div class="stat-value">{{ totalProyek }}</div>
            <div class="stat-label">Proyek Investasi</div>
          </div>
        </div>
      </div>
    </div>

    <!-- SECTION 5: ALUR INVESTASI -->
    <div class="flow-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">
            Alur <span class="highlight">Investasi</span> Mudah
          </h2>
          <p class="section-subtitle">
            Proses investasi yang terstruktur dan didukung penuh oleh pemerintah daerah
          </p>
        </div>
        
        <div class="flow-steps">
          <div class="flow-step">
            <div class="step-number">1</div>
            <div class="step-content">
              <h3>Identifikasi Peluang</h3>
              <p>Jelajahi peta dan temukan peluang investasi sesuai minat Anda</p>
            </div>
          </div>
          
          <div class="flow-step">
            <div class="step-number">2</div>
            <div class="step-content">
              <h3>Konsultasi Awal</h3>
              <p>Konsultasi gratis dengan tim DPM/TSP untuk analisis kelayakan</p>
            </div>
          </div>
          
          <div class="flow-step">
            <div class="step-number">3</div>
            <div class="step-content">
              <h3>Pengurusan Perizinan</h3>
              <p>Pendampingan proses perizinan melalui sistem satu pintu</p>
            </div>
          </div>
          
          <div class="flow-step">
            <div class="step-number">4</div>
            <div class="step-content">
              <h3>Implementasi Proyek</h3>
              <p>Pelaksanaan proyek dengan dukungan penuh pemerintah daerah</p>
            </div>
          </div>
        </div>
        
        <div class="section-action">
          <router-link to="/kontak" class="primary-button">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
            Konsultasi Gratis
          </router-link>
        </div>
      </div>
    </div>

    <!-- SECTION 6: CTA FINAL -->
    <div class="cta-section">
      <div class="cta-background">
        <div class="cta-pattern"></div>
      </div>
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">Siap Berinvestasi di Sulawesi Selatan?</h2>
          <p class="cta-description">
            Mulai jelajahi peluang investasi atau hubungi tim kami untuk konsultasi lebih lanjut.
            Dapatkan dukungan penuh dari pemerintah daerah dalam setiap tahap investasi Anda.
          </p>
          
          <div class="cta-buttons">
            <router-link to="/peta" class="primary-button">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              Jelajahi Peta Investasi
            </router-link>
            
            <router-link to="/kontak" class="secondary-button">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
              </svg>
              Hubungi Tim Kami
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import PetaLeaflet from '@/components/PetaLeaflet.vue'
import { useRouter, useRoute } from 'vue-router'
import { dataSulsel, sektorData, getStats } from '@/data/sulselData.js'
import { projectDetails, getProjectCards } from '@/data/projectDetails.js'

const router = useRouter()
const route = useRoute()
const searchQuery = ref('')
const isMobileMenuOpen = ref(false)
const isMobile = ref(false)

// Statistik
const stats = computed(() => getStats())
const totalKabupatenKota = computed(() => stats.value.totalKabupatenKota || 0)
const totalKota = computed(() => stats.value.totalKota || 0)
const totalKabupaten = computed(() => stats.value.totalKabupaten || 0)
const totalProyek = computed(() => {
  return (dataSulsel?.length || 0) + (projectDetails?.length || 0)
})

// Proyek unggulan
const featuredProjects = computed(() => {
  // Pastikan projectDetails ada dan merupakan array
  if (!projectDetails || !Array.isArray(projectDetails)) {
    return []
  }
  
  // Ambil dari projectDetails dulu
  const fromProjects = projectDetails.slice(0, 4).map(project => ({
    id: project.id,
    nama: project.nama,
    sektor: project.sektor,
    jenis: project.jenis,
    nilai: project.nilaiInvestasi,
    deskripsi: project.deskripsi,
    lokasi: project.namaKabupaten, // Gunakan namaKabupaten langsung
    status: project.status,
    projectId: project.projectId
  }))
  
  // Jika kurang dari 4, tambah dari dataSulsel
  if (fromProjects.length < 4 && dataSulsel && Array.isArray(dataSulsel)) {
    const fromSulsel = dataSulsel.slice(0, 4 - fromProjects.length).map(project => ({
      id: project.id || Math.random().toString(36).substr(2, 9),
      nama: project.nama,
      sektor: project.sektor,
      jenis: project.jenis || 'Proyek Investasi',
      nilai: project.nilai || 'Rp 0',
      deskripsi: project.deskripsi || 'Deskripsi tidak tersedia',
      lokasi: getLocationName(project.nama), // Gunakan fungsi getLocationName
      status: project.status || 'Tersedia'
    }))
    return [...fromProjects, ...fromSulsel]
  }
  
  return fromProjects
})

const getStatusClass = (status) => {
  const classes = {
    'Beroperasi': 'status-operational',
    'Dalam Pembangunan': 'status-construction',
    'Dalam Pengembangan': 'status-development',
    'Dalam Perencanaan': 'status-planning',
    'Tersedia': 'status-available'
  }
  return classes[status] || 'status-default'
}

// Responsive functions
const checkScreenSize = () => {
  isMobile.value = window.innerWidth < 768
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Search functions
const performSearch = () => {
  if (!searchQuery.value.trim()) return
  
  router.push({
    path: '/search-results',
    query: { q: searchQuery.value }
  })
  closeMobileMenu()
}

const quickSearch = (keyword) => {
  searchQuery.value = keyword
  performSearch()
}

// Helper functions
const getSektorCount = (sektorName) => {
  const fromSulsel = dataSulsel.filter(item => item.sektor === sektorName).length || 0
  const fromProjects = projectDetails.filter(item => item.sektor === sektorName).length || 0
  return fromSulsel + fromProjects
}

// TAMBAHKAN INI JIKA DIPERLUKAN DI TEMPLATE
const getSektorLocations = (sektorName) => {
  const locations = new Set()
  
  // Dari dataSulsel
  dataSulsel
    .filter(item => item.sektor === sektorName)
    .forEach(item => {
      const nama = item.nama || ''
      const parts = nama.split(' ')
      if (parts.length > 1) {
        locations.add(parts[1])
      } else if (parts[0]) {
        locations.add(parts[0])
      }
    })
  
  // Dari projectDetails
  projectDetails
    .filter(item => item.sektor === sektorName)
    .forEach(item => {
      locations.add(item.namaKabupaten)
    })
  
  return locations.size || 0
}


const getLocationName = (namaProyek) => {
  if (!namaProyek) return ''
  const parts = namaProyek.split(' ')
  return parts.length > 1 ? parts[1] : parts[0]
}

const formatTotalInvestment = () => {
  let total = 0
  
  // Dari dataSulsel
  dataSulsel.forEach(item => {
    const nilai = item.nilai || 'Rp 0'
    const match = nilai.match(/Rp\s*([\d,\.]+)\s*([TM])?/)
    if (match) {
      let angka = parseFloat(match[1].replace(/\./g, '').replace(',', '.'))
      const satuan = match[2]
      if (satuan === 'T') angka *= 1000
      if (!isNaN(angka)) total += angka
    }
  })
  
  // Dari projectDetails
  projectDetails.forEach(item => {
    const nilai = item.nilaiInvestasi || 'Rp 0'
    const match = nilai.match(/Rp\s*([\d,\.]+)\s*([TM])?/)
    if (match) {
      let angka = parseFloat(match[1].replace(/\./g, '').replace(',', '.'))
      const satuan = match[2]
      if (satuan === 'T') angka *= 1000
      if (!isNaN(angka)) total += angka
    }
  })
  
  if (total >= 1000) {
    return `${(total / 1000).toFixed(1)} T`
  }
  return `${total.toFixed(0)} M`
}

const truncateDescription = (desc) => {
  if (!desc) return 'Deskripsi tidak tersedia'
  return desc.length > 120 ? desc.substring(0, 117) + '...' : desc
}

// Navigation functions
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

const navigateToProject = (projectId) => {
  router.push(`/project/${projectId}`)
}

// Lifecycle hooks
onMounted(() => {
  checkScreenSize()
  window.addEventListener('resize', checkScreenSize)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkScreenSize)
})
</script>

<style scoped>
.home {
  width: 100%;
  overflow-x: hidden;
}

/* Fullscreen Hero */
.fullscreen-hero {
  background: linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.7)),
              url('@/assets/sulsel-overview.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  color: white;
  position: relative;
  overflow: visible;
  padding-top: -30px;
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
  height: 100%;
  padding: 0 40px 50px;
  padding-top: 100px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 2;
}

/* Mobile Menu Button */
.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  padding: 8px;
  z-index: 1000;
}

.mobile-menu-btn svg {
  width: 28px;
  height: 28px;
}

/* Navigation Menu */
.nav-menu {
  display: flex;
  gap: 40px;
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

/* Main Content Layout */
.hero-content-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  flex: 1;
  padding: 50px 0;
  align-items: center;
}

/* Left Side */
.hero-text-section {
  max-width: 600px;
}

.main-title {
  font-size: 3.2rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 25px;
}

.main-title .highlight {
  color: #60a5fa;
  display: block;
}

.hero-description {
  font-size: 1.1rem;
  line-height: 1.7;
  color: #cbd5e1;
  margin-bottom: 40px;
  max-width: 500px;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-top: 40px;
}

.stat-card {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(96, 165, 250, 0.3);
  border-radius: 12px;
  padding: 20px;
  backdrop-filter: blur(10px);
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: #60a5fa;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 0.9rem;
  color: #cbd5e1;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Right Side */
.hero-action-section {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

/* Search Card */
.search-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
}

.search-title {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #60a5fa;
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 25px;
}

.search-title svg {
  width: 24px;
  height: 24px;
  stroke-width: 2.5;
}

.search-input-group {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
}

.main-search-input {
  flex: 1;
  padding: 18px 25px;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 1rem;
  color: #1e293b;
  background: white;
  transition: all 0.3s;
}

.main-search-input:focus {
  outline: none;
  border-color: #60a5fa;
  box-shadow: 0 0 0 4px rgba(96, 165, 250, 0.1);
}

.main-search-input::placeholder {
  color: #94a3b8;
}

.search-action-btn {
  background: #60a5fa;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 0 35px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background-color 0.3s;
}

.search-action-btn:hover {
  background: #1e3a8a;
}

.search-action-btn svg {
  width: 20px;
  height: 20px;
}

/* Quick Filters */
.quick-filters {
  display: flex;
  align-items: center;
  gap: 15px;
}

.filter-label {
  color: #64748b;
  font-size: 0.9rem;
  font-weight: 500;
  white-space: nowrap;
}

.filter-tags {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.filter-tag {
  background: #f1f5f9;
  color: #475569;
  border: none;
  border-radius: 20px;
  padding: 8px 16px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.3s;
}

.filter-tag:hover {
  background: #e2e8f0;
  color: #1e40af;
}

/* Access Grid */
.access-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.access-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 25px;
  text-decoration: none;
  color: inherit;
  display: flex;
  align-items: center;
  gap: 15px;
  transition: all 0.3s;
  border: 1px solid transparent;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
}

.access-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
  border-color: #e2e8f0;
}

.access-icon {
  width: 50px;
  height: 50px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.access-icon svg {
  width: 24px;
  height: 24px;
}

/* Color variations for cards */
.map-card .access-icon {
  background: rgba(59, 130, 246, 0.1);
}

.map-card .access-icon svg {
  color: #3b82f6;
}

.sectors-card .access-icon {
  background: rgba(16, 185, 129, 0.1);
}

.sectors-card .access-icon svg {
  color: #10b981;
}

.data-card .access-icon {
  background: rgba(139, 92, 246, 0.1);
}

.data-card .access-icon svg {
  color: #8b5cf6;
}

.download-card .access-icon {
  background: rgba(245, 158, 11, 0.1);
}

.download-card .access-icon svg {
  color: #f59e0b;
}

.access-content h4 {
  color: #1e293b;
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 5px;
}

.access-content p {
  color: #64748b;
  font-size: 0.9rem;
}

/* Container */
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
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
  position: relative;
}

.section-subtitle {
  font-size: 1.1rem;
  color: #64748b;
  max-width: 600px;
  margin: 0 auto 30px;
  line-height: 1.6;
}

/* Buttons */
.view-all-btn,
.primary-button,
.secondary-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-decoration: none;
  font-weight: 600;
  padding: 12px 30px;
  border-radius: 10px;
  transition: all 0.3s;
  cursor: pointer;
  border: 2px solid transparent;
}

.view-all-btn,
.primary-button {
  background: #60a5fa;
  color: white;
}

.view-all-btn:hover,
.primary-button:hover {
  background: #1e40af;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(96, 165, 250, 0.3);
}

.secondary-button {
  background: white;
  color: #60a5fa;
  border-color: #60a5fa;
}

.secondary-button:hover {
  background: #f8fafc;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(96, 165, 250, 0.2);
}

.view-all-btn svg,
.primary-button svg,
.secondary-button svg {
  width: 20px;
  height: 20px;
}

.section-action {
  text-align: center;
  margin-top: 50px;
}

/* ========== SECTION 1: SEKTOR UNGGULAN DAERAH ========== */
.sectors-section {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 90%);
  padding: 100px 0;
  position: relative;
  margin-top: -1px;
}

.sector-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
}

.bg-patternsector {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image:
    radial-gradient(circle at 80% 20%, rgba(96, 165, 250, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.15) 0%, transparent 50%);
  opacity: 0.5;
}

.sectors-header {
  text-align: center;
  margin-bottom: 60px;
  position: relative;
  z-index: 1;
}

.sectors-section .section-title,
.sectors-section .section-subtitle {
  color: white;
}

.sectors-section .section-subtitle {
  color: #cbd5e1;
}

.sectors-section .view-all-btn {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.sectors-section .view-all-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* Sectors Grid - 4 CARD BERJEJER SETARA */
.sectors-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 25px;
  margin-top: 50px;
  position: relative;
  z-index: 1;
}

/* Sector Card */
.sector-card {
  background: #f8fafc;
  border-radius: 16px;
  padding: 35px;
  position: relative;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  height: 100%;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  cursor: pointer;
}

.sector-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  border-color: #60a5fa;
}

/* Sector Icon */
.sector-icon {
  width: 70px;
  height: 70px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 25px;
  flex-shrink: 0;
}

.sector-icon svg {
  width: 36px;
  height: 36px;
  stroke-width: 2;
}

/* Agriculture */
.agriculture .sector-icon {
  background: rgba(34, 197, 94, 0.1);
}

.agriculture .sector-icon svg {
  color: #22c55e;
}

/* Fisheries */
.fisheries .sector-icon {
  background: rgba(59, 130, 246, 0.1);
}

.fisheries .sector-icon svg {
  color: #3b82f6;
}

/* Tourism */
.tourism .sector-icon {
  background: rgba(245, 158, 11, 0.1);
}

.tourism .sector-icon svg {
  color: #f59e0b;
}

/* Industry */
.industry .sector-icon {
  background: rgba(139, 92, 246, 0.1);
}

.industry .sector-icon svg {
  color: #8b5cf6;
}

/* Sector Content */
.sector-content {
  flex-grow: 1;
  margin-bottom: 20px;
}

.sector-content h3 {
  font-size: 1.6rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 12px;
}

.sector-content p {
  color: #64748b;
  line-height: 1.6;
  margin-bottom: 20px;
  font-size: 1rem;
  min-height: 48px;
}

/* Sector Stats */
.sector-stats {
  display: flex;
  gap: 12px;
  margin-bottom: 25px;
  flex-wrap: wrap;
}

.sector-stats span {
  background: rgba(96, 165, 250, 0.1);
  color: #1e40af;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  white-space: nowrap;
}

/* Sector Link */
.sector-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #60a5fa;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s;
  margin-top: auto;
}

.sector-card:hover .sector-link {
  color: #1e40af;
  gap: 12px;
}

.sector-link svg {
  width: 18px;
  height: 18px;
  transition: transform 0.3s;
}

.sector-card:hover .sector-link svg {
  transform: translateX(5px);
}

/* ========== SECTION 2: PROYEK UNGGULAN ========== */
.projects-section {
  background: white;
  padding: 100px 0;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;
}

.project-card {
  background: #f8fafc;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  position: relative;
  cursor: pointer;
}

.project-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.1);
}

.project-content {
  padding: 35px;
  flex-grow: 1;
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  gap: 15px;
}

.project-header h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.3;
  flex: 1;
  margin: 0;
}

.project-type {
  background: #1e40af;
  color: white;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
}

.project-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 15px;
}

.project-location {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #64748b;
  font-size: 1rem;
  font-weight: 500;
}

.project-location svg {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.project-value {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1e40af;
  white-space: nowrap;
}

.project-description {
  color: #64748b;
  line-height: 1.6;
  margin-bottom: 20px;
  font-size: 1rem;
  min-height: 60px;
}

.project-tags {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.project-tags .tag {
  background: rgba(96, 165, 250, 0.1);
  color: #1e40af;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
}

.project-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 20px;
  background: linear-gradient(to right, #f8fafc, #f1f5f9);
  color: #1e40af;
  font-weight: 600;
  border-top: 1px solid #e2e8f0;
  transition: all 0.3s ease;
  margin-top: auto;
}

.project-card:hover .project-link {
  background: #1e40af;
  color: white;
}

.project-link svg {
  width: 20px;
  height: 20px;
  transition: transform 0.3s ease;
}

.project-card:hover .project-link svg {
  transform: translateX(5px);
}

/* ========== SECTION 3: PETA INTERAKTIF PREVIEW ========== */
.map-preview-section {
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  padding: 100px 0;
}

.map-visual-container {
  margin: 50px 0;
  position: relative;
}

.map-placeholder {
  position: relative;
  background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%);
  border-radius: 20px;
  height: 400px;
  overflow: hidden;
  border: 2px solid #94a3b8;
}

.sulsel-outline {
  position: absolute;
  width: 100%;
  height: 100%;
  background: linear-gradient(45deg, #f1f5f9 25%, #e2e8f0 25%, #e2e8f0 50%, #f1f5f9 50%, #f1f5f9 75%, #e2e8f0 75%);
  background-size: 40px 40px;
  opacity: 0.3;
}

.map-point {
  position: absolute;
  width: 12px;
  height: 12px;
  background: #60a5fa;
  border-radius: 50%;
  border: 3px solid white;
  box-shadow: 0 2px 8px rgba(96, 165, 250, 0.4);
  animation: pulse 2s infinite;
  cursor: pointer;
  transition: all 0.3s ease;
}

.map-point:hover {
  transform: scale(1.3);
  box-shadow: 0 4px 16px rgba(96, 165, 250, 0.6);
}

.map-point::after {
  content: attr(data-name);
  position: absolute;
  top: -35px;
  left: 50%;
  transform: translateX(-50%) translateY(10px);
  background: white;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #1e293b;
  white-space: nowrap;
  opacity: 0;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.map-point:hover::after {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.map-stats-overlay {
  position: absolute;
  bottom: 20px;
  left: 20px;
  display: flex;
  gap: 20px;
}

.stat-overlay {
  background: rgba(255, 255, 255, 0.95);
  padding: 20px 30px;
  border-radius: 12px;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.overlay-number {
  font-size: 2.2rem;
  font-weight: 800;
  color: #60a5fa;
  line-height: 1;
}

.overlay-label {
  font-size: 1rem;
  color: #64748b;
  margin-top: 5px;
}

.map-features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin: 50px 0;
}

.map-feature {
  text-align: center;
  padding: 30px;
  background: white;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
}

.map-feature:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  border-color: #60a5fa;
}

.feature-icon {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, rgba(96, 165, 250, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.feature-icon svg {
  width: 32px;
  height: 32px;
  color: #60a5fa;
}

.map-feature h3 {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 10px;
}

.map-feature p {
  color: #64748b;
  line-height: 1.6;
  font-size: 1rem;
}

/* ========== SECTION 4: STATISTIK ========== */
.stats-section {
  background: white;
  padding: 100px 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.stat-item {
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-radius: 16px;
  padding: 40px;
  text-align: center;
  border: 1px solid #e2e8f0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.stat-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #60a5fa, #3b82f6);
  transform: scaleX(0);
  transition: transform 0.4s ease;
}

.stat-item:hover::before {
  transform: scaleX(1);
}

.stat-item:hover {
  transform: translateY(-8px);
  border-color: #60a5fa;
  box-shadow: 0 20px 40px rgba(96, 165, 250, 0.15);
}

.stat-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, rgba(96, 165, 250, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  transition: all 0.3s ease;
}

.stat-item:hover .stat-icon {
  transform: rotate(10deg) scale(1.1);
}

.stat-icon svg {
  width: 36px;
  height: 36px;
  color: #1e40af;
}

.stat-value {
  font-size: 2.8rem;
  font-weight: 800;
  color: #1e40af;
  margin-bottom: 10px;
  line-height: 1;
}

.stat-label {
  font-size: 1.1rem;
  color: #64748b;
  line-height: 1.4;
  font-weight: 500;
}

/* ========== SECTION 5: ALUR INVESTASI ========== */
.flow-section {
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  padding: 100px 0;
}

.flow-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  margin-top: 60px;
}

.flow-steps::before {
  content: '';
  position: absolute;
  top: 40px;
  left: 40px;
  right: 40px;
  height: 3px;
  background: linear-gradient(90deg, 
    #60a5fa 0%, 
    rgba(96, 165, 250, 0.8) 25%,
    rgba(96, 165, 250, 0.6) 50%,
    rgba(96, 165, 250, 0.4) 75%,
    transparent 100%
  );
  z-index: 1;
}

.flow-step {
  background: #ffffff;
  border-radius: 16px;
  padding: 30px;
  text-align: center;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
}

.flow-step:last-child {
  margin-bottom: 0;
}

.step-number {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: 800;
  flex-shrink: 0;
  position: relative;
  z-index: 3;
  box-shadow: 0 10px 25px rgba(96, 165, 250, 0.3);
}

.step-content {
  flex-grow: 1;
  padding-top: 15px;
}

.step-content h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 10px;
}

.step-content p {
  color: #64748b;
  line-height: 1.6;
  font-size: 1.1rem;
  max-width: 500px;
}

.flow-step:hover {
  transform: translateY(-6px);
  box-shadow: 0 15px 40px rgba(0,0,0,0.08);
}

.step-number {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #60a5fa;
  color: white;
  font-size: 1.4rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

/* ========== SECTION 6: CTA FINAL ========== */
.cta-section {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  padding: 120px 0;
  color: white;
  position: relative;
  overflow: hidden;
}

.cta-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.cta-pattern {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.05) 0%, transparent 50%);
  opacity: 0.3;
}

.cta-content {
  text-align: center;
  position: relative;
  z-index: 2;
}

.cta-title {
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 20px;
  color: white;
  line-height: 1.2;
}

.cta-description {
  font-size: 1.3rem;
  color: #e5e7eb;
  margin-bottom: 40px;
  line-height: 1.7;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
}

.cta-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.cta-section .primary-button {
  background: white;
  color: #1e40af;
  font-weight: 700;
}

.cta-section .primary-button:hover {
  background: #f8fafc;
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(255, 255, 255, 0.2);
}

.cta-section .secondary-button {
  background: transparent;
  color: white;
  border-color: rgba(255, 255, 255, 0.3);
}

.cta-section .secondary-button:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: white;
}

/* ========== ANIMATIONS ========== */
@keyframes pulse {
  0%, 100% { 
    transform: scale(1);
    box-shadow: 0 2px 8px rgba(96, 165, 250, 0.4);
  }
  50% { 
    transform: scale(1.1);
    box-shadow: 0 4px 16px rgba(96, 165, 250, 0.6);
  }
}

/* ========== RESPONSIVE STYLES ========== */

/* Tablet Landscape */
@media (max-width: 1024px) {
  /* Hero */
  .hero-content-wrapper {
    grid-template-columns: 1fr;
    gap: 50px;
    padding: 30px 0;
  }

  .hero-text-section {
    max-width: 100%;
    text-align: center;
  }

  .hero-description {
    margin-left: auto;
    margin-right: auto;
  }

  .stats-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  /* Access grid */
  .access-grid {
    grid-template-columns: 1fr 1fr;
  }

  /* Sektor */
  .sectors-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  /* Proyek */
  .projects-grid {
    grid-template-columns: 1fr;
  }
}


/* Tablet Portrait */
@media (max-width: 992px) {
  /* Container */
  .container,
  .hero-container {
    padding-left: 30px;
    padding-right: 30px;
  }

  /* HERO */
  .hero-content-wrapper {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .hero-text-section {
    max-width: 100%;
    text-align: center;
  }

  .hero-description {
    margin-left: auto;
    margin-right: auto;
  }

  /* STATS */
  .stats-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }

  .stat-number {
    font-size: 2.4rem;
  }

  /* SEARCH */
  .search-card {
    padding: 30px;
  }

  .search-input-group {
    gap: 12px;
  }

  /* QUICK ACCESS */
  .access-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  /* SEKTOR UNGGULAN */
  .sectors-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }

  .sector-card {
    padding: 28px;
  }

  /* PROYEK */
  .projects-grid {
    grid-template-columns: 1fr;
  }

  /* SECTION TITLE */
  .section-title {
    font-size: 2.3rem;
  }

  .section-subtitle {
    font-size: 1.05rem;
  }

  .flow-steps {
    display: flex;
    flex-direction: column;
    gap: 32px;
  }

  .flow-steps::before,
  .flow-steps::after,
  .flow-step::before,
  .flow-step::after {
    display: none !important;
    content: none !important;
  }

  .flow-step {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding: 24px;
  }

  .step-number {
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    font-size: 1.2rem;
    margin: 0;
  }

  .step-content {
    text-align: left;
  }

  .flow-step h3 {
    font-size: 1.15rem;
    margin-bottom: 6px;
  }

  .flow-step p {
    font-size: 0.95rem;
    line-height: 1.6;
  }
}


/* Mobile */
@media (max-width: 768px) {
  /* Container padding */
  .container,
  .hero-container {
    padding-left: 20px;
    padding-right: 20px;
  }

  /* Hero */
  .hero-container {
    padding-top: 90px;
  }

  .main-title {
    font-size: 2.2rem;
    line-height: 1.25;
  }

  .hero-description {
    font-size: 1rem;
  }

  /* Stats hero */
  .stats-grid {
    grid-template-columns: 1fr 1fr;
    gap: 15px;
  }

  .stat-number {
    font-size: 2rem;
  }

  /* Search */
  .search-input-group {
    flex-direction: column;
  }

  .search-action-btn {
    width: 100%;
    justify-content: center;
    padding: 14px;
  }

  /* Quick filter */
  .quick-filters {
    flex-direction: column;
    align-items: flex-start;
  }

  /* Access cards */
  .access-grid {
    grid-template-columns: 1fr;
  }

  /* Sektor */
  .sectors-grid {
    grid-template-columns: 1fr;
  }

  .sector-card {
    padding: 25px;
  }

  /* Section titles */
  .section-title {
    font-size: 2rem;
  }

  .section-subtitle {
    font-size: 1rem;
  }
}


/* Small Mobile */
@media (max-width: 480px) {
  .main-title {
    font-size: 1.9rem;
  }

  .stat-card {
    padding: 15px;
  }

  .stat-number {
    font-size: 1.8rem;
  }

  .search-card {
    padding: 20px;
  }

  .access-card {
    padding: 20px;
  }

  .project-content {
    padding: 25px;
  }

  .project-header h3 {
    font-size: 1.2rem;
  }
}

</style>