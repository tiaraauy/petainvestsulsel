<template>
  <div class="projects-page">
    <div class="header">
      <h1>Daftar Proyek Investasi Sulawesi Selatan</h1>
      <p>Telusuri peluang investasi di seluruh wilayah Sulawesi Selatan</p>
    </div>

    <!-- Filter Section -->
    <div class="filters">
      <div class="search-box">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari proyek..."
          class="search-input"
        >
      </div>
      
      <div class="filter-buttons">
        <button
          v-for="sector in sectors"
          :key="sector"
          :class="{ active: selectedSector === sector }"
          @click="toggleSector(sector)"
          class="filter-btn"
        >
          {{ sector }}
        </button>
      </div>
    </div>

    <!-- Stats -->
    <div class="stats">
      <div class="stat-card">
        <div class="stat-number">{{ filteredProjects.length }}</div>
        <div class="stat-label">Total Proyek</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">{{ sectors.length }}</div>
        <div class="stat-label">Sektor</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">{{ uniqueKabupaten.length }}</div>
        <div class="stat-label">Kabupaten/Kota</div>
      </div>
    </div>

    <!-- Projects Grid -->
    <div class="projects-grid">
      <div
        v-for="project in filteredProjects"
        :key="project.id"
        class="project-card"
        @click="goToProject(project.id)"
      >
        <div class="project-image">
          <img
            :src="project.gambar?.[0] || '/src/assets/projects/default.jpg'" 
            :alt="project.nama"
            @error="handleImageError"
          >
          <span class="project-status" :class="getStatusClass(project.status)">
            {{ project.status }}
          </span>
        </div>
        
        <div class="project-content">
          <h3>{{ project.nama }}</h3>
          <div class="project-location">
            <i class="fas fa-map-marker-alt"></i>
            {{ project.namaKabupaten }}
          </div>
          <div class="project-sector">
            {{ project.sektor }}
          </div>
          <div class="project-investment">
            <i class="fas fa-money-bill-wave"></i>
            {{ project.nilaiInvestasi }}
          </div>
          <p class="project-description">
            {{ project.deskripsi.substring(0, 100) }}...
          </p>
        </div>
      </div>
    </div>

    <!-- No Results -->
    <div v-if="filteredProjects.length === 0" class="no-results">
      <i class="fas fa-search"></i>
      <h3>Tidak ada proyek yang ditemukan</h3>
      <p>Coba gunakan kata kunci lain atau hapus filter</p>
    </div>
  </div>
</template>

<script>
import { projectDetails } from '@/data/projectDetails';

export default {
  name: 'Projects',
  data() {
    return {
      projects: [],
      searchQuery: '',
      selectedSector: null
    }
  },
  computed: {
    sectors() {
      const sectors = new Set(this.projects.map(p => p.sektor));
      return Array.from(sectors);
    },
    uniqueKabupaten() {
      const kabupaten = new Set(this.projects.map(p => p.namaKabupaten));
      return Array.from(kabupaten);
    },
    filteredProjects() {
      let filtered = this.projects;
      
      // Filter by search query
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase();
        filtered = filtered.filter(project => 
          project.nama.toLowerCase().includes(query) ||
          project.deskripsi.toLowerCase().includes(query) ||
          project.namaKabupaten.toLowerCase().includes(query) ||
          project.sektor.toLowerCase().includes(query)
        );
      }
      
      // Filter by sector
      if (this.selectedSector) {
        filtered = filtered.filter(project => 
          project.sektor === this.selectedSector
        );
      }
      
      return filtered;
    }
  },
  mounted() {
    this.projects = projectDetails;
  },
  methods: {
    toggleSector(sector) {
      if (this.selectedSector === sector) {
        this.selectedSector = null;
      } else {
        this.selectedSector = sector;
      }
    },
    getStatusClass(status) {
      const statusMap = {
        'Dalam Perencanaan': 'planning',
        'Dalam Pembangunan': 'building',
        'Beroperasi': 'operational',
        'Dalam Pengembangan': 'development'
      };
      return statusMap[status] || 'default';
    },
    goToProject(id) {
      this.$router.push(`/project/${id}`);
    },
    handleImageError(event) {
      event.target.src = '/src/assets/projects/default.jpg';
    }
  }
}
</script>

<style scoped>
.projects-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  padding-top: 120px;
}

.header {
  text-align: center;
  margin-bottom: 40px;
}

.header h1 {
  font-size: 2.5rem;
  color: #1f2937;
  margin-bottom: 10px;
}

.header p {
  color: #6b7280;
  font-size: 1.1rem;
}

/* Filters */
.filters {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
  margin-bottom: 30px;
}

.search-box {
  margin-bottom: 20px;
}

.search-input {
  width: 100%;
  padding: 12px 20px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 16px;
  transition: all 0.3s;
}

.search-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.filter-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 8px 16px;
  background: #f3f4f6;
  border: none;
  border-radius: 20px;
  color: #6b7280;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.filter-btn:hover {
  background: #e5e7eb;
}

.filter-btn.active {
  background: #3b82f6;
  color: white;
}

/* Stats */
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.stat-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
}

.stat-number {
  font-size: 2rem;
  font-weight: 700;
  color: #3b82f6;
  margin-bottom: 5px;
}

.stat-label {
  color: #6b7280;
  font-size: 14px;
}

/* Projects Grid */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  margin-bottom: 40px;
}

.project-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid #e5e7eb;
}

.project-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.project-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.project-status {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: white;
}

.project-status.planning {
  background: #f59e0b;
}

.project-status.building {
  background: #3b82f6;
}

.project-status.operational {
  background: #2b46e0;
}

.project-status.development {
  background: #8b5cf6;
}

.project-content {
  padding: 20px;
}

.project-content h3 {
  margin: 0 0 10px 0;
  font-size: 1.25rem;
  color: #1f2937;
  line-height: 1.4;
}

.project-location {
  color: #6b7280;
  font-size: 14px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 5px;
}

.project-sector {
  display: inline-block;
  padding: 4px 8px;
  background: #f0f9ff;
  color: #3b82f6;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 10px;
}

.project-investment {
  font-weight: 700;
  color: #1e3a8a;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 5px;
}

.project-description {
  color: #4b5563;
  font-size: 14px;
  line-height: 1.6;
  margin: 10px 0 0 0;
}

/* No Results */
.no-results {
  text-align: center;
  padding: 60px 20px;
  background: #f9fafb;
  border-radius: 12px;
  margin: 40px 0;
}

.no-results i {
  font-size: 48px;
  color: #d1d5db;
  margin-bottom: 20px;
}

.no-results h3 {
  color: #6b7280;
  margin-bottom: 10px;
}

.no-results p {
  color: #9ca3af;
}
</style>