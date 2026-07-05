const RAIL_ROUTES = [
  {
    name: "KRL Commuter Line Yogyakarta - Palur",
    color: "#d62828", // Merah
    type: "KRL Commuter",
    fare: "Rp 8.000",
    info: "Beroperasi setiap hari menghubungkan Jogja, Klaten, hingga Solo/Palur.",
    stations: [
      "Yogyakarta", "Lempuyangan", "Maguwo", "Brambanan", "Srowot", 
      "Klaten", "Ceper", "Delanggu", "Gawok", "Purwosari", 
      "Solo Balapan", "Solo Jebres", "Palur"
    ],
    coordinates: [
      [-7.7892, 110.3631], [-7.7901, 110.3751], [-7.7831, 110.4319], 
      [-7.7551, 110.4913], [-7.7512, 110.5367], [-7.7121, 110.6033], 
      [-7.6714, 110.6675], [-7.6251, 110.7071], [-7.5938, 110.7483], 
      [-7.5365, 110.7989], [-7.5512, 110.8214], [-7.5647, 110.8385], 
      [-7.5623, 110.8656]
    ]
  },
  {
    name: "KA Bandara YIA Express",
    color: "#0f766e", // Tosca
    type: "Kereta Bandara Express",
    fare: "Rp 50.000",
    info: "Kereta cepat khusus langsung menuju Bandara YIA tanpa banyak berhenti.",
    stations: ["Yogyakarta", "Wates", "Bandara Internasional Yogyakarta (YIA)"],
    coordinates: [
      [-7.7892, 110.3631],
      [-7.8592, 110.1611],
      [-7.8711, 110.0531]
    ]
  },
  {
    name: "Commuter Line Prameks",
    color: "#1d4ed8", // Biru
    type: "Lokal Prameks",
    fare: "Rp 8.000",
    info: "Menghubungkan Yogyakarta menuju Kutoarjo (Purworejo).",
    stations: ["Yogyakarta", "Wates", "Wojo", "Jenar", "Kutoarjo"],
    coordinates: [
      [-7.7892, 110.3631],
      [-7.8592, 110.1611],
      [-7.8778, 110.0932],
      [-7.7845, 109.9723],
      [-7.7169, 109.9142]
    ]
  },
  {
    name: "Batara Kresna (Railbus Solo - Wonogiri)",
    color: "#7b2cbf", // Ganti ke UNGU (Purple)
    type: "Railbus Perintis",
    fare: "Rp 4.000",
    info: "Railbus unik yang berjalan membelah jalan utama Slamet Riyadi Solo menuju Wonogiri.",
    stations: ["Purwosari", "Solo Kota", "Sukoharjo", "Pasarnguter", "Wonogiri"],
    coordinates: [
      [-7.5365, 110.7989],
      [-7.5812, 110.8354],
      [-7.6833, 110.8412],
      [-7.7612, 110.8521],
      [-7.8087, 110.9254]
    ]
  }
];