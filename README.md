# Daop 6 Rail Map

Peta interaktif berbasis web statis untuk jalur kereta api di wilayah Daop 6 Yogyakarta, dibangun menggunakan Leaflet.js dan tiles OpenStreetMap. Proyek ini memetakan rute Commuter Line, Kereta Bandara, hingga Railbus Perintis.

## Fitur Utama

- **Peta Interaktif Layar Penuh**: Berpusat secara otomatis di wilayah Stasiun Yogyakarta (Tugu) `[-7.7892, 110.3631]` dengan tingkat *zoom* default `10` agar mencakup area Daop 6 dari Kutoarjo hingga Palur.
- **Pewarnaan Rute Vektor**: Jalur kereta digambar dinamis menggunakan polyline berwarna sesuai identitas layanan masing-masing rute.
- **Marker Stasiun & Konten Popup**: Setiap stasiun memiliki penanda lingkaran interaktif. Jika diklik, akan memunculkan informasi detail mengenai nama stasiun, jenis layanan kereta, tarif flat, dan deskripsi operasional rute.
- **Arsitektur Ringan**: Tanpa *framework* (Vanilla JS) dan tanpa *build tools*, memudahkan kustomisasi data koordinat rute.
- **Python Launcher (`main.py`)**: Script pembantu untuk menyalakan lokal server dan otomatis membuka browser dalam sekali klik.

## Struktur Proyek

```text
daop6-rail-map/
  ├── index.html     # Struktur halaman utama dan pemanggilan CDN Leaflet
  ├── style.css      # Styling tampilan peta fullscreen dan popup
  ├── map.js         # Logika rendering peta, polyline jalur, dan circle marker stasiun
  ├── routes.js      # Database statis koordinat latitude, longitude, warna, dan info rute
  ├── main.py        # Python local server & auto-browser opener
  └── README.md      # Dokumentasi proyek
