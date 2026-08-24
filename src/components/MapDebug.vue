<template>
  <div class="debug-container">
    <h3>Debug Peta Leaflet</h3>
    
    <div class="debug-info">
      <p><strong>Status Leaflet:</strong> {{ leafletStatus }}</p>
      <p><strong>Map Container:</strong> {{ containerInfo }}</p>
      <p><strong>Window Size:</strong> {{ windowSize }}</p>
    </div>
    
    <!-- Test 1: Simple div dengan border -->
    <div class="test-map" ref="testDiv" style="border: 3px solid red; height: 300px;">
      TEST DIV - Jika merah muncul, container OK
    </div>
    
    <!-- Test 2: Leaflet map sederhana -->
    <div class="real-map" ref="mapDiv" style="height: 400px; background: #f0f0f0;">
      <p style="text-align: center; padding: 50px;">PETA AKAN MUNCUL DI SINI</p>
    </div>
    
    <button @click="initMap" class="test-button">
      🚀 Coba Inisialisasi Peta
    </button>
    
    <div v-if="mapError" class="error-message">
      ❌ ERROR: {{ mapError }}
    </div>
    
    <div v-if="mapSuccess" class="success-message">
      ✅ Peta berhasil diinisialisasi!
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'

export default {
  name: 'MapDebug',
  
  setup() {
    const leafletStatus = ref('Belum di-check')
    const containerInfo = ref('Belum di-check')
    const windowSize = ref('')
    const mapError = ref('')
    const mapSuccess = ref(false)
    const testDiv = ref(null)
    const mapDiv = ref(null)
    
    // Cek ukuran window
    const updateWindowSize = () => {
      windowSize.value = `${window.innerWidth} x ${window.innerHeight}`
    }
    
    // Cek container
    const checkContainer = () => {
      if (mapDiv.value) {
        const rect = mapDiv.value.getBoundingClientRect()
        containerInfo.value = `Width: ${rect.width}px, Height: ${rect.height}px, Visible: ${rect.width > 0}`
      }
    }
    
    // Coba inisialisasi peta
    const initMap = async () => {
      try {
        mapError.value = ''
        mapSuccess.value = false
        
        console.log('🔄 Memulai inisialisasi peta...')
        
        // 1. Cek apakah Leaflet bisa di-import
        console.log('1. Mengimport Leaflet...')
        const L = await import('leaflet').then(m => m.default)
        leafletStatus.value = 'Leaflet loaded: v' + L.version
        
        // Import CSS
        await import('leaflet/dist/leaflet.css')
        console.log('2. CSS Leaflet diimport')
        
        // 2. Cek container
        if (!mapDiv.value) {
          throw new Error('Map container not found')
        }
        
        checkContainer()
        console.log('3. Container checked:', containerInfo.value)
        
        // 3. Buat peta
        console.log('4. Membuat peta...')
        const map = L.map(mapDiv.value).setView([-4.0421, 119.8523], 8)
        
        // 4. Tambahkan tile layer
        console.log('5. Menambahkan tile layer...')
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap',
          maxZoom: 18
        }).addTo(map)
        
        // 5. Tambahkan marker test
        console.log('6. Menambahkan marker test...')
        L.marker([-4.0421, 119.8523])
          .addTo(map)
          .bindPopup('Test Marker - Makassar')
          .openPopup()
        
        mapSuccess.value = true
        console.log('🎉 Peta berhasil dibuat!')
        
      } catch (error) {
        mapError.value = error.message
        console.error('❌ Error membuat peta:', error)
      }
    }
    
    onMounted(() => {
      updateWindowSize()
      checkContainer()
      window.addEventListener('resize', updateWindowSize)
      
      // Auto-init setelah 1 detik
      setTimeout(initMap, 1000)
    })
    
    return {
      leafletStatus,
      containerInfo,
      windowSize,
      mapError,
      mapSuccess,
      testDiv,
      mapDiv,
      initMap
    }
  }
}
</script>

<style scoped>
.debug-container {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  margin: 20px 0;
}

.debug-info {
  background: #f8fafc;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-family: monospace;
}

.debug-info p {
  margin: 8px 0;
}

.test-button {
  display: block;
  margin: 20px auto;
  padding: 12px 24px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.3s;
}

.test-button:hover {
  background: #2563eb;
}

.error-message {
  background: #fee2e2;
  color: #dc2626;
  padding: 15px;
  border-radius: 8px;
  margin-top: 20px;
  border-left: 4px solid #dc2626;
}

.success-message {
  background: #d1fae5;
  color: #059669;
  padding: 15px;
  border-radius: 8px;
  margin-top: 20px;
  border-left: 4px solid #059669;
}
</style>