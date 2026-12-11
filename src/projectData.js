export const projects = [
  {
    "id": "lte",
    "category": "Komunikasi Seluler",
    "title": "Perencanaan BTS 4G LTE",
    "kind": "Praktikum",
    "description": "Merancang dan menyimulasikan cakupan jaringan LTE di Semarang menggunakan Atoll.",
    "method": [
      "Mengatur proyeksi peta dan mengimpor data clutter, elevasi, serta vektor.",
      "Menentukan tiga site, antena 1800 MHz, E-UTRA Band 3 dengan bandwidth 10 MHz dan model COST-Hata.",
      "Mengatur parameter sel dan menghitung prediksi cakupan, interferensi serta throughput downlink."
    ],
    "result": "Hasil simulasi memperlihatkan perubahan RSRP terhadap jarak. Pada contoh sektor Site0_1, RSRP tercatat −56,33 dBm pada 73 m dan −77,97 dBm pada 668 m. Ini merupakan hasil simulasi praktikum, bukan pengukuran lapangan.",
    "skills": [
      "Atoll",
      "LTE Band 3",
      "COST-Hata",
      "RSRP",
      "Google Earth"
    ],
    "source": "Laporan BTS Planning 4G, hlm. 2–12 dan 24–25.",
    "photos": [
      {
        "src": "/dokumentasi/proyek/lte-cakupan.webp",
        "caption": "Prediksi cakupan pada Atoll"
      },
      {
        "src": "/dokumentasi/proyek/lte-earth.webp",
        "caption": "Hasil ekspor simulasi ke Google Earth"
      }
    ],
    "metrics": [
      [
        "3",
        "Site simulasi"
      ],
      [
        "10 MHz",
        "Bandwidth"
      ]
    ],
    "report": {
      "title": "Laporan Praktikum BTS Planning 4G",
      "url": "/dokumentasi/laporan/bts-planning-4g.pdf",
      "pages": 25,
      "type": "Laporan PDF"
    }
  },
  {
    "id": "tems",
    "category": "Komunikasi Seluler",
    "title": "Analisis Drive Test Jaringan 2G",
    "kind": "Proyek kelompok",
    "description": "Menganalisis dua logfile drive test jaringan GSM di Bekasi dengan TEMS untuk mengevaluasi performa layanan suara.",
    "method": [
      "Membuka logfile pengujian Short Voice Call.",
      "Memeriksa peta rute, RxLev, RxQual, daya pancar perangkat, serta kejadian panggilan.",
      "Membandingkan statistik kedua logfile dan mengidentifikasi kendala cakupan serta kualitas sinyal."
    ],
    "result": "Dalam laporan kelompok, rerata RxLev Full logfile pertama adalah −99,01 dBm dan logfile kedua −92,86 dBm. Laporan mengidentifikasi kendala kualitas sinyal dan kejadian panggilan gagal. Data ini berasal dari analisis logfile, bukan klaim melakukan drive test sendiri.",
    "skills": [
      "TEMS",
      "GSM",
      "RxLev",
      "RxQual",
      "Short Voice Call"
    ],
    "source": "Laporan TEMS 2G, hlm. 3–19.",
    "photos": [
      {
        "src": "/dokumentasi/proyek/tems-rute.webp",
        "caption": "Visualisasi logfile pertama di TEMS"
      },
      {
        "src": "/dokumentasi/proyek/tems-rxlev.webp",
        "caption": "Statistik RxLev Full"
      }
    ],
    "metrics": [
      [
        "−99,01 dBm",
        "RxLev Full log 1"
      ],
      [
        "−92,86 dBm",
        "RxLev Full log 2"
      ]
    ],
    "report": {
      "title": "Laporan Analisis Drive Test 2G",
      "url": "/dokumentasi/laporan/analisis-drive-test-2g.pdf",
      "pages": 20,
      "type": "Laporan PDF"
    }
  },
  {
    "id": "antenna",
    "category": "Antena dan Propagasi",
    "title": "Desain dan Implementasi Antena Mikrostrip 2,4 GHz",
    "kind": "Proyek kelompok",
    "description": "Perancangan antena rectangular patch dari simulasi hingga fabrikasi dan evaluasi prototipe.",
    "method": [
      "Menghitung dimensi antena dan memodelkan patch pada CST Studio Suite.",
      "Merealisasikan desain pada PCB, memasang konektor, dan menguji menggunakan Lite VNA.",
      "Menguji RSSI dengan router dan inSSIDer pada beberapa jarak."
    ],
    "result": "Pengukuran VNA menunjukkan VSWR sekitar 3,8 pada target 2,4 GHz dan nilai terbaik 1,1 pada sekitar 1,8 GHz. Hasil ini menunjukkan pergeseran resonansi setelah fabrikasi; desain belum memenuhi target sebagaimana diharapkan. Pengujian RSSI juga menunjukkan penurunan dari −55 dBm pada 10 m menjadi −81 dBm pada 26 m.",
    "skills": [
      "CST Studio Suite",
      "PCB",
      "Lite VNA",
      "VSWR",
      "inSSIDer"
    ],
    "source": "Laporan Desain dan Implementasi Antena Mikrostrip Rectangular Patch 2.4 GHz, hlm. 103–124 dan 140–151.",
    "photos": [
      {
        "src": "/dokumentasi/proyek/antena-fisik.webp",
        "caption": "Prototipe antena hasil fabrikasi"
      },
      {
        "src": "/dokumentasi/proyek/antena-solder.webp",
        "caption": "Pemasangan konektor"
      },
      {
        "src": "/dokumentasi/proyek/antena-vswr.webp",
        "caption": "Dokumentasi pengukuran Lite VNA"
      }
    ],
    "metrics": [
      [
        "2,4 GHz",
        "Frekuensi target"
      ],
      [
        "3,8",
        "VSWR pada target"
      ],
      [
        "1,1",
        "VSWR terbaik (1,8 GHz)"
      ]
    ],
    "report": {
      "title": "Laporan Tugas Besar Antena Mikrostrip",
      "url": "/dokumentasi/laporan/antena-mikrostrip-24ghz.pdf",
      "pages": 153,
      "type": "Laporan PDF"
    }
  },
  {
    "id": "lumina",
    "category": "Embedded System dan IoT",
    "title": "LuminaGuard – Sistem Pencahayaan dan Keamanan Ruangan",
    "kind": "Proyek kelompok",
    "description": "Prototipe sistem otomatisasi lampu, pendeteksian karbon monoksida, dan monitoring kondisi ruangan melalui web.",
    "method": [
      "Mengintegrasikan ESP32, sensor PIR, MQ-7, relay, buzzer dan kipas.",
      "Merancang rangkaian dan PCB menggunakan EasyEDA.",
      "Mengembangkan antarmuka dashboard untuk menampilkan kondisi sensor dan perangkat."
    ],
    "result": "Dokumentasi presentasi menunjukkan prototipe perangkat dan dashboard monitoring. Proyek ini merupakan prototipe akademik; tidak diklaim sebagai perangkat keselamatan tersertifikasi.",
    "skills": [
      "ESP32",
      "PIR",
      "MQ-7",
      "EasyEDA",
      "IoT",
      "Web Dashboard"
    ],
    "source": "Presentasi LuminaGuard, hlm. 6–19.",
    "photos": [
      {
        "src": "/dokumentasi/proyek/lumina-prototipe.webp",
        "caption": "Prototipe LuminaGuard"
      },
      {
        "src": "/dokumentasi/proyek/lumina-pcb.webp",
        "caption": "Model PCB 3D pada EasyEDA"
      },
      {
        "src": "/dokumentasi/proyek/lumina-dashboard.webp",
        "caption": "Tampilan dashboard monitoring"
      }
    ],
    "report": {
      "title": "Presentasi Proyek LuminaGuard",
      "url": "/dokumentasi/laporan/luminaguard.pdf",
      "pages": 21,
      "type": "Presentasi PDF"
    }
  },
  {
    "id": "redesain",
    "category": "Jaringan Komputer Lanjut",
    "title": "Perancangan Jaringan SMA Negeri 9 Semarang",
    "kind": "Proyek kelompok",
    "description": "Menganalisis permasalahan jaringan sekolah dan menyusun usulan redesain infrastruktur menggunakan Cisco Packet Tracer.",
    "method": [
      "Mengidentifikasi kebutuhan dan kondisi jaringan.",
      "Merancang segmentasi VLAN serta pengalamatan berbasis VLSM.",
      "Menguji konektivitas dalam simulasi dan menyusun usulan pengamanan serta rencana anggaran biaya."
    ],
    "result": "Laporan menghasilkan usulan redesain jaringan dan RAB. Rancangan diuji dalam simulasi; tidak ada klaim bahwa redesain telah diterapkan secara nyata di sekolah.",
    "skills": [
      "Cisco Packet Tracer",
      "VLAN",
      "VLSM",
      "ACL",
      "RAB"
    ],
    "source": "Tugas Besar Jaringan Komputer Lanjut I, bagian perancangan, simulasi dan kesimpulan.",
    "photos": [
      {
        "src": "/dokumentasi/proyek/topologi-sman9.webp",
        "caption": "Usulan redesain topologi jaringan SMA Negeri 9 Semarang (simulasi Cisco Packet Tracer)"
      }
    ],
    "role": "Anggota kelompok penyusun laporan; rincian pembagian tugas belum dicantumkan.",
    "report": {
      "title": "Laporan Tugas Besar Jaringan Komputer Lanjut I",
      "url": "/dokumentasi/laporan/perancangan-jaringan-sman9.pdf",
      "pages": 92,
      "type": "Laporan PDF"
    }
  },
  {
    "id": "socket",
    "category": "Pemrograman Telekomunikasi",
    "title": "Implementasi Aplikasi Chat Berbasis Socket Python",
    "kind": "Proyek kelompok",
    "description": "Membangun aplikasi komunikasi client-server dengan antarmuka grafis untuk pengiriman pesan antarperangkat.",
    "method": [
      "Menggunakan socket TCP pada server dan client.",
      "Mengelola koneksi beberapa client melalui threading.",
      "Membuat antarmuka Tkinter dan menguji komunikasi antarlaptop."
    ],
    "result": "Pengujian tugas besar menunjukkan server dan client pada dua laptop dapat bertukar pesan melalui aplikasi.",
    "skills": [
      "Python",
      "TCP Socket",
      "Threading",
      "Tkinter"
    ],
    "source": "Laporan Implementasi Chat Sederhana Menggunakan Socket Program Python, hlm. 58–66.",
    "photos": [
      {
        "src": "/dokumentasi/proyek/chat-app.webp",
        "caption": "Dokumentasi hasil pengujian aplikasi chat"
      }
    ],
    "report": {
      "title": "Makalah Implementasi Chat Socket Python",
      "url": "/dokumentasi/laporan/aplikasi-chat-socket-python.pdf",
      "pages": 79,
      "type": "Laporan PDF"
    }
  },
  {
    "id": "telnet",
    "category": "Pemrograman Telekomunikasi",
    "title": "Analisis Protokol Telnet",
    "kind": "Presentasi akademik",
    "description": "Mempelajari komunikasi remote berbasis client-server dan risiko protokol Telnet yang tidak menggunakan enkripsi.",
    "method": [
      "Membahas karakteristik Telnet dan port layanan default.",
      "Mempelajari contoh koneksi manual serta penggunaan telnetlib dalam materi presentasi.",
      "Membandingkan keterbatasan keamanan Telnet dengan alternatif SSH."
    ],
    "result": "Presentasi menyimpulkan Telnet lebih sesuai untuk pembelajaran atau sistem lama dan menyarankan SSH untuk administrasi remote yang aman.",
    "skills": [
      "Telnet",
      "SSH",
      "Python",
      "Keamanan Jaringan"
    ],
    "source": "Presentasi Telnet, hlm. 2–7.",
    "photos": [
      {
        "src": "/dokumentasi/proyek/telnet-koneksi.webp",
        "caption": "Dokumentasi pengujian koneksi manual Telnet"
      }
    ],
    "report": {
      "title": "Presentasi Analisis Protokol Telnet",
      "url": "/dokumentasi/laporan/presentasi-telnet.pdf",
      "pages": 8,
      "type": "Presentasi PDF"
    }
  },
  {
    "id": "splicing",
    "category": "Komunikasi Serat Optik",
    "title": "Penyambungan Serat Optik dengan Fusion Splicer",
    "kind": "Praktikum kelompok",
    "description": "Melatih teknik penyambungan serat optik dan mengevaluasi estimasi rugi-rugi sambungan.",
    "method": [
      "Menyiapkan serat dengan stripping, cleaning dan cleaving.",
      "Melaksanakan fusion splicing dengan JOINWIT JW4109.",
      "Memasang protection sleeve dan mengevaluasi hasil sambungan."
    ],
    "result": "Kesimpulan laporan mencatat estimasi redaman sambungan 0,02 dB. Ini adalah nilai hasil splicing yang dilaporkan, bukan hasil pengukuran independen menggunakan OTDR.",
    "skills": [
      "Fusion Splicing",
      "Fiber Cleaver",
      "Fiber Stripper",
      "Protection Sleeve"
    ],
    "source": "Laporan Penyambungan Kabel Serat Optik Menggunakan Splicer, hlm. 3–5.",
    "photos": [
      {
        "src": "/dokumentasi/proyek/splicing-hasil.webp",
        "caption": "Dokumentasi hasil penyambungan"
      },
      {
        "src": "/dokumentasi/proyek/splicing-proses.webp",
        "caption": "Proses penyambungan menggunakan fusion splicer"
      },
      {
        "src": "/dokumentasi/proyek/splicing-layar.webp",
        "caption": "Tampilan estimasi rugi sambungan"
      }
    ],
    "metrics": [
      [
        "0,02 dB",
        "Estimasi redaman sambungan"
      ]
    ],
    "report": {
      "title": "Laporan Penyambungan Serat Optik",
      "url": "/dokumentasi/laporan/penyambungan-serat-optik.pdf",
      "pages": 5,
      "type": "Laporan PDF"
    }
  },
  {
    "id": "patch",
    "category": "Komunikasi Serat Optik",
    "title": "Pembuatan Patch Cord dengan Fast Connector",
    "kind": "Praktikum kelompok",
    "description": "Membuat patch cord serat optik single-mode melalui pemasangan fast connector dan pengujian transmisi cahaya.",
    "method": [
      "Menyiapkan dan membersihkan ujung serat optik.",
      "Memasang fast connector di kedua ujung kabel.",
      "Menguji kontinuitas cahaya serta daya optik menggunakan OLS dan OPM."
    ],
    "result": "Laporan mencatat percobaan awal belum berhasil menyalurkan cahaya; pada percobaan ulang, transmisi cahaya berhasil diamati. Nilai dBm dan dB perlu dibedakan sebelum menarik kesimpulan tentang redaman.",
    "skills": [
      "Fast Connector",
      "Patch Cord",
      "OLS",
      "OPM",
      "Troubleshooting"
    ],
    "source": "Laporan Pembuatan Patch Cord Menggunakan Fast Connector, hlm. 3–9.",
    "photos": [
      {
        "src": "/dokumentasi/proyek/patch-hasil.webp",
        "caption": "Patch cord dengan fast connector"
      },
      {
        "src": "/dokumentasi/proyek/patch-cahaya.webp",
        "caption": "Pengujian transmisi cahaya"
      }
    ],
    "report": {
      "title": "Laporan Pembuatan Patch Cord",
      "url": "/dokumentasi/laporan/pembuatan-patch-cord.pdf",
      "pages": 9,
      "type": "Laporan PDF"
    }
  },
  {
    "id": "redaman",
    "category": "Komunikasi Serat Optik",
    "title": "Pengukuran Redaman Kabel Serat Optik",
    "kind": "Praktikum kelompok",
    "description": "Mempelajari karakteristik daya optik dan redaman pada link serat optik dengan Optical Light Source (OLS) dan Optical Power Meter (OPM).",
    "method": [
      "Menyiapkan alat dan mengukur daya referensi serta daya keluaran.",
      "Melakukan pengujian pada panjang gelombang 1310 dan 1550 nm.",
      "Mencatat hasil dengan frekuensi modulasi 270, 1000 dan 2000 Hz."
    ],
    "result": "Praktikum menghasilkan catatan pengukuran daya optik dan analisis redaman. Angka redaman tidak ditampilkan karena satuan dBm dan dB pada laporan perlu diverifikasi kembali.",
    "skills": [
      "OLS",
      "OPM",
      "Optical Measurement",
      "Attenuation"
    ],
    "source": "Laporan Pengukuran Redaman Kabel FO – OLS & OPM, hlm. 7–9.",
    "photos": [
      {
        "src": "/dokumentasi/proyek/redaman-opm.webp",
        "caption": "Dokumentasi pengukuran OPM pada dua panjang gelombang"
      }
    ],
    "metrics": [
      [
        "1310 / 1550 nm",
        "Panjang gelombang"
      ],
      [
        "270 / 1000 / 2000 Hz",
        "Frekuensi modulasi"
      ]
    ],
    "report": {
      "title": "Laporan Pengukuran Redaman Serat Optik",
      "url": "/dokumentasi/laporan/pengukuran-redaman-serat-optik.pdf",
      "pages": 9,
      "type": "Laporan PDF"
    }
  },
  {
    "id": "film",
    "category": "Teknik Broadcasting",
    "title": "Produksi Film Pendek — LANGGAM",
    "kind": "Proyek kelompok",
    "description": "Produksi film pendek sebagai proyek kelompok Teknik Broadcasting.",
    "method": [
      "Berpartisipasi sebagai talent di depan kamera.",
      "Bekerja sama dengan tim dalam proses produksi audiovisual."
    ],
    "result": "Hasil karya dipublikasikan melalui YouTube.",
    "skills": [
      "Talent",
      "Film Production",
      "Kerja Sama Tim"
    ],
    "source": "Tautan video dan kontribusi yang dikonfirmasi oleh Rasyad.",
    "photos": [
      {
        "src": "/dokumentasi/proyek/film-langgam.webp",
        "caption": "Thumbnail film pendek LANGGAM"
      }
    ],
    "video": "r1HQpdyif_4",
    "role": "Talent / Aktor dan Tim Produksi"
  },
  {
    "id": "iklan",
    "category": "Teknik Broadcasting",
    "title": "Produksi Video Iklan — Vita Splash",
    "kind": "Proyek kelompok",
    "description": "Produksi video iklan untuk menyampaikan pesan promosi melalui media audiovisual.",
    "method": [
      "Berperan sebagai talent.",
      "Berkolaborasi dengan anggota tim produksi."
    ],
    "result": "Hasil video iklan tersedia melalui YouTube.",
    "skills": [
      "Talent",
      "Visual Communication",
      "Tim Produksi"
    ],
    "source": "Tautan video dan kontribusi yang dikonfirmasi oleh Rasyad.",
    "photos": [
      {
        "src": "/dokumentasi/proyek/iklan-vita-splash.webp",
        "caption": "Thumbnail video iklan Vita Splash"
      }
    ],
    "video": "1RJ6vxBlFkE",
    "role": "Talent / Aktor dan Tim Produksi"
  },
  {
    "id": "talkshow",
    "category": "Teknik Broadcasting",
    "title": "Produksi Program Talk Show — Vibe-Z",
    "kind": "Proyek kelompok",
    "description": "Produksi program talk show sebagai implementasi pembelajaran Teknik Broadcasting.",
    "method": [
      "Berperan sebagai kameramen.",
      "Mendukung pengambilan gambar dan proses produksi bersama tim."
    ],
    "result": "Hasil program talk show dipublikasikan melalui YouTube.",
    "skills": [
      "Camera Operation",
      "Broadcasting",
      "Tim Produksi"
    ],
    "source": "Tautan video dan kontribusi yang dikonfirmasi oleh Rasyad.",
    "photos": [
      {
        "src": "/dokumentasi/proyek/talkshow-vibez.webp",
        "caption": "Thumbnail Vibe-Z Talkshow: Real Talk Real Vibe"
      }
    ],
    "video": "eeyViwO9cxg",
    "role": "Kameramen dan Tim Produksi"
  }
]
