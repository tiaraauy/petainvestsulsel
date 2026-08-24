<template>
  <div ref="mapContainer" class="map-container"></div>
</template>

<script>
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

export default {
  name: 'PetaLeaflet',
  
  props: {
    markers: {
      type: Array,
      default: () => []
    },
    activeFilters: {
      type: Array,
      default: () => []
    }
  },
  
  data() {
    return {
      map: null,
      leafletMarkers: [],
      legendControl: null,
      showLegend: false,
      defaultCenter: [-4.0421, 119.8523],
      defaultZoom: 8,
      viewHistory: [],
      highlightCircle: null,
      isSingleLocationMode: false,
      backButtonControl: null
    }
  },
  
  mounted() {
    console.log('🗺️ Peta mounted dengan', this.markers.length, 'marker')
    this.initMap()
    this.addMarkers()
    this.setupEventListeners()

    setTimeout(() => {
      this.checkUrlForSingleLocation()
    }, 500)
  },

  beforeUnmount() {
    this.removeEventListeners()
    if (this.map) {
      this.map.remove()
    }
  },
  
  watch: {
    markers() {
      console.log('🔄 Update markers:', this.markers.length)
      this.clearMarkers()
      this.addMarkers()
    },
    activeFilters() {
      this.updateMarkersVisibility()
    }
  },
  
  methods: {
    // 1. INISIALISASI PETA
    initMap() {
      if (this.map) {
        this.map.remove()
      }
      
      this.map = L.map(this.$refs.mapContainer, {
        center: this.defaultCenter,
        zoom: this.defaultZoom,
        zoomControl: true,
        attributionControl: true
      })
      
      // Tambah tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
      }).addTo(this.map)
      
      // Tambah history untuk view pertama
      this.addToHistory(this.defaultCenter, this.defaultZoom)
      
      // Setup map event untuk history
      this.map.on('moveend', this.onMapMoveEnd)
      
      console.log('✅ Peta siap')
    },
    
    // 2. METHOD UNTUK CEK URL PARAMETERS
    checkUrlForSingleLocation() {
      const urlParams = new URLSearchParams(window.location.search)
      const singleMode = urlParams.get('single')
      const lat = parseFloat(urlParams.get('lat'))
      const lng = parseFloat(urlParams.get('lng'))
      const id = parseInt(urlParams.get('id'))
      
      if (singleMode === 'true' && lat && lng && id && this.map) {
        console.log('📍 Mode single location dari URL')
        
        // Cari location dari data markers
        const location = this.markers.find(m => m.id === id)
        if (location) {
          // Trigger single location mode
          setTimeout(() => {
            const event = new CustomEvent('focus-single-location', {
              detail: {
                lat: lat,
                lng: lng,
                zoom: 15,
                location: location,
                singleLocationMode: true
              }
            })
            window.dispatchEvent(event)
          }, 1000)
        }
      }
    },
    
    // 3. EVENT LISTENERS UNTUK KOMUNIKASI DENGAN PARENT
    setupEventListeners() {
      window.addEventListener('focus-location', this.handleFocusLocation)
      window.addEventListener('reset-map-view', this.handleResetView)
      window.addEventListener('toggle-legend', this.handleToggleLegend)
      window.addEventListener('focus-single-location', this.handleFocusSingleLocation)
      window.addEventListener('show-single-marker', this.handleShowSingleMarker)
    },
    
    removeEventListeners() {
      window.removeEventListener('focus-location', this.handleFocusLocation)
      window.removeEventListener('reset-map-view', this.handleResetView)
      window.removeEventListener('toggle-legend', this.handleToggleLegend)
      window.removeEventListener('focus-single-location', this.handleFocusSingleLocation)
      window.removeEventListener('show-single-marker', this.handleShowSingleMarker)

      if (this.map) {
        this.map.off('moveend', this.onMapMoveEnd)
      }
    },
    
    // 3. HANDLER UNTUK EVENT DARI PARENT
    handleFocusLocation(event) {
      const { lat, lng, zoom = 13 } = event.detail
      if (this.map && lat && lng) {
        console.log('📍 Fokus ke lokasi:', lat, lng)
        this.addToHistory(this.map.getCenter(), this.map.getZoom())
        this.map.setView([lat, lng], zoom, { animate: true, duration: 1 })
        this.highlightMarker(lat, lng)
      }
    },
    
    handleResetView() {
      console.log('🔄 Reset view ke default')
      if (this.map) {
        this.addToHistory(this.map.getCenter(), this.map.getZoom())
        this.map.setView(this.defaultCenter, this.defaultZoom, { animate: true, duration: 1 })
      }
    },
    
    handleToggleLegend(event) {
      const { show, sektorList } = event.detail
      console.log('📊 Toggle legend:', show ? 'show' : 'hide')
      this.showLegend = show
      if (show) {
        this.showLegendPanel(sektorList)
      } else {
        this.hideLegendPanel()
      }
    },

    // Handler untuk fokus ke satu lokasi saja
    handleFocusSingleLocation(event) {
      const { lat, lng, zoom = 15, location, singleLocationMode } = event.detail
      if (this.map && lat && lng) {
        console.log('📍 Fokus ke satu lokasi:', location?.nama || 'Unknown')
        
        // Jika singleLocationMode aktif, hapus semua marker dan tambah hanya satu
        if (singleLocationMode) {
          this.showOnlyOneMarker(location, lat, lng)
        }
        
        // Fokus ke lokasi
        this.addToHistory(this.map.getCenter(), this.map.getZoom())
        this.map.setView([lat, lng], zoom, {
          animate: true,
          duration: 1.5,
          easeLinearity: 0.25
        })
        
        // Highlight marker
        setTimeout(() => {
          this.highlightMarker(lat, lng, true)
        }, 500)
      }
    },

    // Handler untuk show single marker
    handleShowSingleMarker(event) {
      const { location } = event.detail
      if (location) {
        this.showOnlyOneMarker(location, location.lat, location.lng)
      }
    },
    
    // Buat marker khusus untuk single location
    createSpecialSingleMarker(location, lat, lng) {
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
      
      const color = colors[location.sektor] || '#3b82f6'
      
      // Marker khusus yang lebih besar
      const singleLocationIcon = L.divIcon({
        html: `
          <div style="position: relative; width: 48px; height: 66px; cursor: pointer;">
            <!-- Outer glow -->
            <div style="
              position: absolute;
              width: 72px;
              height: 72px;
              background: ${color}40;
              border-radius: 50%;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              animation: pulse 2s infinite;
            "></div>
            
            <!-- Main marker -->
            <svg width="48" height="66" viewBox="0 0 48 66" style="
              position: absolute;
              top: 0;
              left: 0;
              filter: drop-shadow(0 4px 12px rgba(0,0,0,0.4));
            ">
              <path d="M24,4
                      C33.5,4 42,12.5 42,24 
                      C42,37.5 24,60 24,60 
                      C24,60 6,37.5 6,24 
                      C6,12.5 14.5,4 24,4 Z" 
                    fill="${color}" 
                    stroke="white" 
                    stroke-width="3"/>
              
              <circle cx="24" cy="27" r="8" fill="white" opacity="0.9"/>
              
              <g transform="translate(24, 27)" style="pointer-events: none;">
                ${this.getSectorSVG(location.sektor)}
              </g>
            </svg>
            
            <!-- Badge untuk menunjukkan ini adalah fokus -->
            <div style="
              position: absolute;
              top: -5px;
              right: -5px;
              width: 24px;
              height: 24px;
              background: #ef4444;
              color: white;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 12px;
              font-weight: bold;
              border: 2px solid white;
            ">!</div>
          </div>
        `,
        iconSize: [48, 66],
        iconAnchor: [24, 66],
        popupAnchor: [0, -60],
        className: 'single-location-marker'
      })
      
      const marker = L.marker([lat, lng], {
        icon: singleLocationIcon,
        title: location.nama,
        zIndexOffset: 1000,
        riseOnHover: true
      })
      
      marker.locationData = location
      
      // Popup yang lebih informatif untuk single location
      const popupContent = `
        <div style="min-width: 320px; font-family: 'Segoe UI', system-ui, sans-serif;">
          <div style="background: ${color}; color: white; padding: 20px; border-radius: 10px 10px 0 0;">
            <div style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">${location.nama}</div>
            <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px;">
              <span style="background: rgba(255,255,255,0.25); padding: 6px 12px; border-radius: 20px; font-size: 12px;">
                📍 ${location.jenis}
              </span>
              <span style="background: rgba(255,255,255,0.25); padding: 6px 12px; border-radius: 20px; font-size: 12px;">
                🏢 ${location.sektor}
              </span>
            </div>
          </div>
          
          <div style="padding: 20px;">
            <div style="margin-bottom: 20px; padding-bottom: 15px; border-bottom: 2px solid #f3f4f6;">
              <div style="font-size: 12px; color: #6b7280; margin-bottom: 8px;">💰 Nilai Investasi</div>
              <div style="font-size: 22px; font-weight: 800; color: #059669;">${location.nilai}</div>
            </div>
            
            ${location.deskripsi ? `
              <div style="margin-bottom: 20px;">
                <div style="font-size: 14px; font-weight: 600; color: #374151; margin-bottom: 8px;">📋 Deskripsi</div>
                <div style="font-size: 14px; color: #4b5563; line-height: 1.6;">${location.deskripsi}</div>
              </div>
            ` : ''}
            
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
              <div style="font-size: 12px; color: #6b7280; margin-bottom: 5px;">📍 Koordinat</div>
              <div style="font-size: 14px; color: #374151; font-family: monospace;">
                ${lat.toFixed(6)}, ${lng.toFixed(6)}
              </div>
            </div>
            
            <div style="display: flex; gap: 10px;">
              <a href="/detail/${location.id}" 
                style="flex: 1; display: block; text-decoration: none;">
                <button style="width: 100%; padding: 10px; background: #f3f4f6; border: 1px solid #d1d5db; border-radius: 8px; color: #374151; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s;">
                  Detail Lengkap
                </button>
              </a>
              <button onclick="window.history.back()" style="flex: 1; padding: 10px; background: #ef4444; border: none; border-radius: 8px; color: white; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s;">
                Kembali
              </button>
            </div>
          </div>
        </div>
      `
      
      marker.bindPopup(popupContent, {
        minWidth: 320,
        maxWidth: 380,
        closeButton: true,
        autoClose: false,
        closeOnClick: false,
        className: 'single-location-popup',
        autoPanPadding: [30, 30]
      })
      
      return marker
    },

    // Tambah circle untuk highlight area
    addHighlightCircle(lat, lng) {
      // Hapus circle sebelumnya jika ada
      if (this.highlightCircle) {
        this.map.removeLayer(this.highlightCircle)
      }
      
      // Buat circle baru
      this.highlightCircle = L.circle([lat, lng], {
        color: '#3b82f6',
        fillColor: '#3b82f6',
        fillOpacity: 0.1,
        radius: 500 // 500 meter radius
      }).addTo(this.map)
      
      // Animasi circle
      setTimeout(() => {
        if (this.highlightCircle) {
          this.highlightCircle.setRadius(1000)
        }
      }, 1000)
      
      setTimeout(() => {
        if (this.highlightCircle) {
          this.highlightCircle.setRadius(500)
        }
      }, 2000)
    },
    
    // Method untuk menambahkan tombol "Kembali ke Semua Lokasi"
    addBackToAllButton() {
      if (this.backButtonControl) {
        this.backButtonControl.remove()
      }
      
      this.backButtonControl = L.control({ position: 'topleft' })
      
      this.backButtonControl.onAdd = () => {
        const div = L.DomUtil.create('div', 'leaflet-control')
        div.innerHTML = `
          <button style="
            background: white;
            border: 1px solid #d1d5db;
            border-radius: 8px;
            padding: 10px 16px;
            font-size: 14px;
            font-weight: 500;
            color: #374151;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            transition: all 0.3s;
          ">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
            Lihat Semua Lokasi
          </button>
        `
        
        L.DomEvent.on(div.querySelector('button'), 'click', () => {
          this.backToAllLocations()
        })
        
        L.DomEvent.disableClickPropagation(div)
        
        return div
      }
      
      this.backButtonControl.addTo(this.map)
    },

    // Method untuk menampilkan hanya satu marker
    showOnlyOneMarker(location, lat, lng) {
      console.log('🗺️ Menampilkan satu marker saja:', location.nama)
      
      this.isSingleLocationMode = true
      
      // Hapus semua marker yang ada
      this.clearMarkers()
      
      // Buat marker khusus untuk single location
      const singleMarker = this.createSpecialSingleMarker(location, lat, lng)
      singleMarker.addTo(this.map)
      this.leafletMarkers.push(singleMarker)
      
      // Tambah tombol kembali
      this.addBackToAllButton()
      
      // Buka popup otomatis
      setTimeout(() => {
        singleMarker.openPopup()
      }, 1000)
      
      // Tambah circle untuk highlight
      this.addHighlightCircle(lat, lng)
    },

    // Method untuk kembali ke mode semua lokasi
    backToAllLocations() {
      console.log('🔄 Kembali ke semua lokasi')
      
      this.isSingleLocationMode = false
      
      // Hapus circle highlight
      if (this.highlightCircle) {
        this.map.removeLayer(this.highlightCircle)
        this.highlightCircle = null
      }
      
      // Hapus back button
      if (this.backButtonControl) {
        this.backButtonControl.remove()
        this.backButtonControl = null
      }
      
      // Hapus semua marker dan tambah kembali semua marker
      this.clearMarkers()
      this.addMarkers()
    },

    // 4. BUAT MARKER - FIXED POPUP ANCHOR
    createMarker(location) {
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
      
      const color = colors[location.sektor] || '#6b7280'
      
      // **FIX: Gunakan iconAnchor dan popupAnchor yang tepat**
      const customIcon = L.divIcon({
        html: `
          <div style="
            position: relative;
            width: 32px;
            height: 44px;
            cursor: pointer;
            pointer-events: all;
          ">
            <svg width="32" height="44" viewBox="0 0 32 44" style="
              position: absolute;
              top: 0;
              left: 0;
              filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
              pointer-events: none;
            ">
              <path d="M16,4 
                      C22.5,4 28,9.5 28,16 
                      C28,25 16,40 16,40 
                      C16,40 4,25 4,16 
                      C4,9.5 9.5,4 16,4 Z" 
                    fill="${color}" 
                    stroke="white" 
                    stroke-width="2.5"/>
              
              <g transform="translate(16, 18)" style="pointer-events: none;">
                ${this.getSectorSVG(location.sektor)}
              </g>
              
              <circle cx="16" cy="18" r="2" fill="white" opacity="0.9"/>
            </svg>
          </div>
        `,
        iconSize: [32, 44],
        iconAnchor: [16, 44],    // Anchor di titik bawah tengah teardrop
        popupAnchor: [0, -40],   // **FIX: Sesuaikan agar popup tidak terpisah**
        className: 'custom-teardrop-marker'
      })
      
      const marker = L.marker(
        [parseFloat(location.lat), parseFloat(location.lng)], 
        {
          icon: customIcon,
          title: location.nama,
          zIndexOffset: 100,
          bubblingMouseEvents: true,
          interactive: true,
          keyboard: true
        }
      )
      
      marker.locationData = location
      
      const popupContent = `
        <div style="min-width: 280px; max-width: 320px; font-family: 'Segoe UI', system-ui, sans-serif;">
          <div style="background: ${color}; color: white; padding: 15px; border-radius: 8px 8px 0 0;">
            <div style="font-size: 16px; font-weight: 600; margin-bottom: 8px;">${location.nama}</div>
            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
              <span style="background: rgba(255,255,255,0.2); padding: 4px 10px; border-radius: 12px; font-size: 11px;">
                ${location.jenis}
              </span>
              <span style="background: rgba(255,255,255,0.2); padding: 4px 10px; border-radius: 12px; font-size: 11px;">
                ${location.sektor}
              </span>
            </div>
          </div>
          
          <div style="padding: 15px;">
            <div style="margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #e5e7eb;">
              <div style="font-size: 11px; color: #6b7280; margin-bottom: 5px;">Nilai Investasi</div>
              <div style="font-size: 18px; font-weight: 700; color: #059669;">${location.nilai}</div>
            </div>
            
            ${location.deskripsi ? `
              <div style="margin-bottom: 15px;">
                <div style="font-size: 11px; color: #6b7280; margin-bottom: 5px;">Deskripsi</div>
                <div style="font-size: 13px; color: #374151; line-height: 1.5;">${location.deskripsi}</div>
              </div>
            ` : ''}
            
            <div style="display: flex; gap: 10px; margin-top: 15px;">
              <a href="/detail/${location.id}"
                style="flex: 1; display: block; text-decoration: none;">
                <button style="width: 100%; padding: 8px 12px; background: #f3f4f6; border: 1px solid #d1d5db; border-radius: 6px; color: #374151; font-size: 12px; cursor: pointer;">
                  Detail
                </button>
              </a>
              <button id="locate-btn" style="flex: 1; padding: 8px 12px; background: ${color}; border: none; border-radius: 6px; color: white; font-size: 12px; cursor: pointer;">
                Fokus Peta
              </button>
            </div>
          </div>
        </div>
      `
      
      // **FIX: Gunakan popup dengan autoPanPadding yang lebih baik**
      marker.bindPopup(popupContent, {
        minWidth: 280,
        maxWidth: 320,
        closeButton: true,
        autoClose: false,
        closeOnClick: false,
        className: 'custom-popup',
        autoPanPadding: [20, 20], // **FIX: Tambah padding agar popup tidak keluar layar**
        autoPanPaddingTopLeft: [20, 20],
        autoPanPaddingBottomRight: [20, 20]
      })
      
      marker.on('click', (e) => {
        marker.openPopup()
      })
      
      marker.on('popupopen', () => {
        setTimeout(() => {
          const popupElement = marker.getPopup().getElement()
          if (popupElement) {
            const locateBtn = popupElement.querySelector('#locate-btn')
            
            if (locateBtn) {
              locateBtn.addEventListener('click', (e) => {
                e.stopPropagation()
                this.focusOnLocation(location)
              })
            }
          }
        }, 100)
      })
      
      // Hover effects
      marker.on('mouseover', () => {
        const icon = marker.getElement()
        if (icon) {
          const svg = icon.querySelector('svg')
          if (svg) {
            svg.style.filter = 'drop-shadow(0 4px 8px rgba(0,0,0,0.4))'
            svg.style.transform = 'translateY(-4px) scale(1.1)'
          }
        }
      })
      
      marker.on('mouseout', () => {
        const icon = marker.getElement()
        if (icon) {
          const svg = icon.querySelector('svg')
          if (svg) {
            svg.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
            svg.style.transform = 'translateY(0) scale(1)'
          }
        }
      })
      
      return marker
    },
    
    // 5. TAMBAH SEMUA MARKER
    addMarkers() {
      if (!this.map) return
      
      this.clearMarkers()
      
      this.markers.forEach(location => {
        try {
          const marker = this.createMarker(location)
          marker.addTo(this.map)
          this.leafletMarkers.push(marker)
        } catch (error) {
          console.error('Error membuat marker:', error)
        }
      })
      
      console.log(`✅ ${this.leafletMarkers.length} marker ditambahkan`)
      
      if (this.leafletMarkers.length > 0) {
        setTimeout(() => {
          const bounds = L.latLngBounds(this.leafletMarkers.map(m => m.getLatLng()))
          this.map.fitBounds(bounds, { 
            padding: [50, 50],
            maxZoom: 10
          })
        }, 100)
      }
    },
    
    // 6. UPDATE VISIBILITAS MARKER BERDASARKAN FILTER
    updateMarkersVisibility() {
      this.leafletMarkers.forEach(marker => {
        const location = marker.locationData
        if (location && this.activeFilters.length > 0) {
          const isVisible = this.activeFilters.includes(location.sektor)
          if (isVisible) {
            this.map.addLayer(marker)
          } else {
            this.map.removeLayer(marker)
          }
        }
      })
    },
    
    // 7. HAPUS SEMUA MARKER
    clearMarkers() {
      this.leafletMarkers.forEach(marker => {
        if (marker && marker.remove) {
          marker.remove()
        }
      })
      this.leafletMarkers = []
    },
    
    // 8. HIGHLIGHT MARKER TERTENTU
    highlightMarker(lat, lng, isSingle = false) {
      this.leafletMarkers.forEach(marker => {
        const icon = marker.getElement()
        if (icon) {
          const svg = icon.querySelector('svg')
          if (svg) {
            svg.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
            svg.style.transform = 'translateY(0) scale(1)'
          }
        }
      })
      
      const targetMarker = this.leafletMarkers.find(marker => {
        const pos = marker.getLatLng()
        return Math.abs(pos.lat - lat) < 0.001 && Math.abs(pos.lng - lng) < 0.001
      })
      
      if (targetMarker) {
        const icon = targetMarker.getElement()
        if (icon) {
          const svg = icon.querySelector('svg')
          if (svg) {
            svg.style.filter = 'drop-shadow(0 6px 16px rgba(59, 130, 246, 0.5))'
            svg.style.transform = 'translateY(-8px) scale(1.2)'
            svg.style.zIndex = '1000'
          }
        }
        
        targetMarker.openPopup()
        
        if (!isSingle){
          setTimeout(() => {
            if (icon) {
              const svg = icon.querySelector('svg')
              if (svg) {
                svg.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
                svg.style.transform = 'translateY(0) scale(1)'
              }
            }
          }, 3000)
        }
      }
    },
    
    // 9. LEGEND PANEL
    showLegendPanel(sektorList) {
      if (this.legendControl) {
        this.hideLegendPanel()
      }
      
      const legendContent = `
        <div style="background: white; padding: 15px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); font-family: 'Segoe UI', system-ui, sans-serif; min-width: 200px;">
          <div style="font-size: 14px; font-weight: 600; color: #1f2937; margin-bottom: 15px;">Legenda Sektor</div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            ${sektorList ? sektorList.map(sektor => {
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
              const color = colors[sektor.name] || '#6b7280'
              return `
                <div style="display: flex; align-items: center; gap: 10px;">
                  <div style="width: 16px; height: 16px; background: ${color}; border-radius: 50%;"></div>
                  <div style="flex: 1;">
                    <div style="font-size: 12px; color: #374151;">${sektor.name}</div>
                    <div style="font-size: 11px; color: #6b7280;">${sektor.count || 0} data</div>
                  </div>
                </div>
              `
            }).join('') : ''}
          </div>
        </div>
      `
      
      this.legendControl = L.control({ position: 'bottomright' })
      
      this.legendControl.onAdd = () => {
        const div = L.DomUtil.create('div', 'leaflet-control')
        div.innerHTML = legendContent
        div.style.padding = '0'
        div.style.margin = '10px'
        
        L.DomEvent.disableClickPropagation(div)
        L.DomEvent.disableScrollPropagation(div)
        
        return div
      }
      
      this.legendControl.addTo(this.map)
    },
    
    hideLegendPanel() {
      if (this.legendControl) {
        this.legendControl.remove()
        this.legendControl = null
      }
    },
    
    // 10. VIEW HISTORY MANAGEMENT
    onMapMoveEnd() {
      if (this.map) {
        const center = this.map.getCenter()
        const zoom = this.map.getZoom()
        this.addToHistory(center, zoom)
      }
    },
    
    addToHistory(center, zoom) {
      this.viewHistory.push({
        center: [center.lat, center.lng],
        zoom: zoom,
        timestamp: new Date().toISOString()
      })
      
      if (this.viewHistory.length > 10) {
        this.viewHistory = this.viewHistory.slice(-10)
      }
    },
    
    goBackInHistory() {
      if (this.viewHistory.length > 1) {
        this.viewHistory.pop()
        const previousView = this.viewHistory[this.viewHistory.length - 1]
        if (previousView && this.map) {
          this.map.setView(previousView.center, previousView.zoom, { animate: true, duration: 1 })
        }
      }
    },
    
    // 11. FUNGSI TOMBOL DETAIL DAN FOCUS
    openLocationDetail(location) {
      // Navigasi ke halaman detail menggunakan URL langsung
      window.location.href = `/detail/${location.id}`
    },
    
    focusOnLocation(location) {
      const event = new CustomEvent('focus-location-card', {
        detail: { locationId: location.id }
      })
      window.dispatchEvent(event)
        
      if (this.map) {
        this.addToHistory(this.map.getCenter(), this.map.getZoom())
        this.map.setView([location.lat, location.lng], 13, { animate: true, duration: 1 })
        this.highlightMarker(location.lat, location.lng)
      }
    },

    // 12. SVG ICONS UNTUK SEKTOR
    getSectorSVG(sektor) {
      const svgs = {
        'Pertanian': `
          <g transform="scale(0.6)">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" 
                  stroke="white" 
                  stroke-width="2.5" 
                  fill="none"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>
          </g>
        `,
        'Perkebunan': `
          <g transform="scale(0.6)">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" 
                  stroke="white" 
                  stroke-width="2.5" 
                  fill="none"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>
          </g>
        `,
        'Perikanan': `
          <g transform="scale(0.6)">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" 
                  stroke="white" 
                  stroke-width="2.5" 
                  fill="none"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>
          </g>
        `,
        'Peternakan': `
          <g transform="scale(0.6)">
            <path d="M14.5 17.5L3 6V3h3l11.5 11.5" 
                  stroke="white" 
                  stroke-width="2.5" 
                  fill="none"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>
            <path d="M13 19l-2-2" 
                  stroke="white" 
                  stroke-width="2.5" 
                  fill="none"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>
          </g>
        `,
        'Pertambangan': `
          <g transform="scale(0.6)">
            <path d="M6 3v12" 
                  stroke="white" 
                  stroke-width="2.5" 
                  fill="none"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>
            <path d="M18 9v6" 
                  stroke="white" 
                  stroke-width="2.5" 
                  fill="none"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>
            <path d="M6 15l12-6" 
                  stroke="white" 
                  stroke-width="2.5" 
                  fill="none"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>
          </g>
        `,
        'Industri': `
          <g transform="scale(0.6)">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" 
                  stroke="white" 
                  stroke-width="2.5" 
                  fill="none"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>
            <polyline points="9 22 9 12 15 12 15 22" 
                    stroke="white" 
                    stroke-width="2.5" 
                    fill="none"
                    stroke-linecap="round"
                    stroke-linejoin="round"/>
          </g>
        `,
        'Perdagangan': `
          <g transform="scale(0.6)">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" 
                  stroke="white" 
                  stroke-width="2.5" 
                  fill="none"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>
          </g>
        `,
        'Pariwisata': `
          <g transform="scale(0.6)">
            <circle cx="12" cy="12" r="10" 
                    stroke="white" 
                    stroke-width="2.5" 
                    fill="none"
                    stroke-linecap="round"
                    stroke-linejoin="round"/>
            <polyline points="12 6 12 12 16 14" 
                    stroke="white" 
                    stroke-width="2.5" 
                    fill="none"
                    stroke-linecap="round"
                    stroke-linejoin="round"/>
          </g>
        `
      }
      
      return svgs[sektor] || `
        <g transform="scale(0.6)">
          <circle cx="12" cy="12" r="10" 
                  stroke="white" 
                  stroke-width="2.5" 
                  fill="none"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>
          <circle cx="12" cy="12" r="4" 
                  stroke="white" 
                  stroke-width="2.5" 
                  fill="none"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>
        </g>
      `
    }
  }
}
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
  min-height: 400px;
  border-radius: 8px;
  overflow: hidden;
}
</style>

<style>
/* STYLE UNTUK POPUP */
.leaflet-popup-content-wrapper {
  border-radius: 10px !important;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2) !important;
  padding: 0 !important;
  overflow: hidden !important;
}

.leaflet-popup-content {
  margin: 0 !important;
}

.leaflet-popup-close-button {
  color: white !important;
  background: rgba(0,0,0,0.3) !important;
  border-radius: 50% !important;
  width: 24px !important;
  height: 24px !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  right: 8px !important;
  top: 8px !important;
  z-index: 1000 !important;
}

/* **FIX: Tambah CSS untuk popup tip (panah) */
.leaflet-popup-tip-container {
  margin-top: -1px !important;
}

.leaflet-popup-tip {
  box-shadow: 0 4px 15px rgba(0,0,0,0.2) !important;
}

/* FIX UNTUK MARKER */
.custom-teardrop-marker {
  background: transparent !important;
  border: none !important;
}

.leaflet-marker-icon.custom-teardrop-marker {
  background: transparent !important;
  border: none !important;
}

/* MEMASTIKAN MARKER BISA DIKLIK */
.leaflet-marker-icon,
.leaflet-marker-icon div {
  cursor: pointer !important;
}

/* HAPUS SEMUA pointer-events DARI CHILD ELEMENTS */
.custom-teardrop-marker svg,
.custom-teardrop-marker path,
.custom-teardrop-marker g,
.custom-teardrop-marker circle {
  pointer-events: none !important;
}

/* ZOOM CONTROLS */
.leaflet-control-zoom {
  border: none !important;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15) !important;
  border-radius: 8px !important;
  overflow: hidden !important;
}

.leaflet-control-zoom a {
  border: none !important;
  border-radius: 0 !important;
  width: 36px !important;
  height: 36px !important;
  line-height: 36px !important;
  color: #374151 !important;
  background: white !important;
}

.leaflet-control-zoom a:hover {
  background: #f3f4f6 !important;
}

/* ANIMASI PULSE UNTUK SINGLE LOCATION */
@keyframes pulse {
  0% {
    transform: translate(-50%, -50%) scale(0.8);
    opacity: 0.8;
  }
  50% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.4;
  }
  100% {
    transform: translate(-50%, -50%) scale(0.8);
    opacity: 0.8;
  }
}

/* STYLE UNTUK SINGLE LOCATION POPUP */
.single-location-popup .leaflet-popup-content-wrapper {
  border-radius: 12px !important;
  box-shadow: 0 6px 20px rgba(0,0,0,0.25) !important;
  overflow: hidden !important;
}

/* STYLE UNTUK MAP BUTTONS DI DETAIL PAGE */
.map-buttons {
  display: flex;
  gap: 10px;
}

.view-map-btn {
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: all 0.3s;
  border: none;
}

.view-map-btn.primary {
  background: #3b82f6;
  color: white;
}

.view-map-btn.primary:hover {
  background: #2563eb;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.view-map-btn.secondary {
  background: white;
  color: #374151;
  border: 1px solid #d1d5db;
}

.view-map-btn.secondary:hover {
  background: #f9fafb;
  border-color: #9ca3af;
  transform: translateY(-2px);
}

.view-map-btn svg {
  width: 18px;
  height: 18px;
}
</style>