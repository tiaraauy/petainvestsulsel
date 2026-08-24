<template>
  <div class="about-page">
    <!-- Konten Utama -->
    <main class="about-content">
      <!-- Profil DPMPTSP -->
      <section class="about-section">
        <h2>DPMPTSP Sulawesi Selatan</h2>
        <p>
          <strong>Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu (DPMPTSP)</strong> 
          Provinsi Sulawesi Selatan bertugas memfasilitasi dan mempercepat proses perizinan investasi 
          serta menyediakan informasi peluang investasi di wilayah Sulawesi Selatan.
        </p>
      </section>

      <!-- Tujuan Website -->
      <section class="about-section">
        <h2>Tujuan Website</h2>
        <ul class="purpose-list">
          <li>Memetakan peluang investasi di 24 kabupaten/kota Sulsel</li>
          <li>Menyediakan data investasi yang akurat dan terupdate</li>
          <li>Mempermudah investor menemukan lokasi potensial</li>
          <li>Meningkatkan transparansi informasi investasi</li>
        </ul>
      </section>

      <!-- Data & Sumber -->
      <section class="about-section">
        <h2>Data & Sumber</h2>
        <div class="data-info">
          <p><strong>24 Kabupaten/Kota:</strong> Data lengkap wilayah administrasi</p>
          <p><strong>8 Sektor Unggulan:</strong> Pertanian, Perkebunan, Perikanan, Peternakan, Pertambangan, Industri, Perdagangan, Pariwisata</p>
          <p><strong>Sumber Data:</strong> DPMPTSP Sulsel dan Dinas Terkait</p>
          <p><strong>Update Terakhir:</strong> Oktober 2023</p>
        </div>
      </section>

      <!-- Kontak -->
      <section class="about-section contact-section">
        <h2>Kontak & Informasi</h2>
        <div class="contact-info">
          <div class="contact-item">
            <h3>DPMPTSP Sulawesi Selatan</h3>
            <p>Jl. AP. Pettarani No. 99, Makassar</p>
            <p>Email: dpmptsp@sulselprov.go.id</p>
            <p>Telepon: (0411) 123456</p>
          </div>
        </div>
      </section>

      <!-- Pengembang -->
      <section class="about-section developer-section">
        <h2>Tim Pengembang</h2>
        <div class="developer-info">
          <p>Website ini dikembangkan oleh:</p>
          <p><strong>Mahasiswa Magang DPMPTSP Sulsel</strong></p>
          <p>Sebagai bagian dari program magang mandiri untuk mendukung digitalisasi pelayanan investasi.</p>
        </div>
      </section>
    </main>
  </div>
</template>

<script>
export default {
  name: 'About',
  setup() {
    // Meta untuk SEO (akan kita tambahkan nanti)
    return {}
  }
}
</script>

<style scoped>
.about-page {
  min-height: calc(100vh - 120px);
  background: #f8fafc;
  padding: 30px 20px;
  padding-top: 100px;
}

/* ================= CONTENT ================= */
.about-content {
  max-width: 100%;
  margin: 0 auto;
}

/* Card Section */
.about-section {
  background: rgba(255, 255, 255, 0.95);
  padding: 28px;
  border-radius: 16px;
  margin-bottom: 28px;
  border: 1px solid rgba(96, 165, 250, 0.25);
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
}

/* Section Title */
.about-section h2 {
  color: #1e293b;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 18px;
  position: relative;
  padding-left: 14px;
}

.about-section h2::before {
  content: "";
  position: absolute;
  left: 0;
  top: 4px;
  width: 4px;
  height: 70%;
  background: #60a5fa;
  border-radius: 2px;
}

/* Paragraph */
.about-section p {
  color: #475569;
  line-height: 1.7;
  margin-bottom: 12px;
}

/* ================= LIST ================= */
.purpose-list {
  list-style: none;
  padding: 0;
}

.purpose-list li {
  padding: 10px 0 10px 32px;
  position: relative;
  color: #475569;
  font-weight: 500;
}

.purpose-list li::before {
  content: "✓";
  position: absolute;
  left: 0;
  color: #60a5fa;
  font-weight: bold;
}

/* ================= DATA INFO ================= */
.data-info p {
  padding: 8px 0;
  border-bottom: 1px solid #e2e8f0;
  color: #475569;
}

.data-info p:last-child {
  border-bottom: none;
}

/* ================= CONTACT ================= */
.contact-section {
  background: linear-gradient(135deg, #f8fafc, #ffffff);
  border-left: 5px solid #60a5fa;
}

.contact-item h3 {
  color: #1e293b;
  font-weight: 700;
  margin-bottom: 10px;
}

.contact-item p {
  margin-bottom: 6px;
  color: #475569;
}

/* ================= DEVELOPER ================= */
.developer-section {
  background: linear-gradient(135deg, #f8fafc, #ffffff);
  border: 1px dashed #60a5fa;
}

.developer-info {
  text-align: center;
  padding: 10px 20px;
}

.developer-info p {
  margin-bottom: 10px;
  color: #475569;
}

/* ================= RESPONSIVE ================= */
@media (max-width: 768px) {
  .about-header {
    padding: 35px 20px;
  }

  .page-title {
    font-size: 2rem;
  }

  .about-section {
    padding: 22px;
  }

  .about-section h2 {
    font-size: 1.3rem;
  }
}

@media (max-width: 480px) {
  .page-title {
    font-size: 1.7rem;
  }

  .about-section {
    padding: 18px;
  }
}
</style>