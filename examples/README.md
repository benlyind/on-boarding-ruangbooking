# 📋 PANDUAN MEMBUAT VENDOR INPUT JSON

## 🎯 Cara Mengisi Sample JSON

### 1️⃣ **business_type** (WAJIB)
Pilih salah satu dari 11 business type yang tersedia:

| Business Type | Deskripsi | Contoh Bisnis |
|--------------|-----------|---------------|
| `salon_kecantikan` | Salon untuk wanita | Bella Salon, Jhonny Andrean |
| `barbershop` | Pangkas rambut pria | Kings Barbershop, The Gents |
| `spa_massage` | Spa & pijat relaksasi | Bali Spa, Thai Massage |
| `klinik_kecantikan` | Klinik estetika | Erha Clinic, Natasha Skin |
| `studio_foto` | Studio fotografi | Antero Studio, Photocorner |
| `gym_fitness` | Gym & fitness center | Gold's Gym, Celebrity Fitness |
| `klinik_kesehatan` | Klinik medis | Klinik Pratama, Puskesmas |
| `wedding_organizer` | Wedding planner | The Bride Dept, Lovebirds |
| `catering` | Katering makanan | Sedap Catering, Royal Catering |
| `laundry` | Laundry & cuci setrika | Clean Laundry, Fresh Wash |
| `pet_grooming` | Perawatan hewan | Pet Paradise, Happy Paws |

**❌ JANGAN menggunakan nama lain** (contoh: `studio_pilates_fitness` SALAH!)

---

### 2️⃣ **business_name** (WAJIB)
Nama bisnis Anda. Contoh:
- ✅ "Bella Beauty Salon"
- ✅ "Kings Barbershop"
- ✅ "FitZone Gym & Fitness"

---

### 3️⃣ **location** (WAJIB)
```json
"location": {
  "city": "Jakarta Selatan",              // Nama kota
  "province": "DKI Jakarta",              // Nama provinsi
  "address": "Jl. Sudirman No. 123..."    // Alamat lengkap
}
```

---

### 4️⃣ **contact** (WAJIB)
```json
"contact": {
  "whatsapp": "6281234567890",            // Format: 62xxx (tanpa +)
  "email": "info@bisnis.id",              // Email bisnis
  "phone": "+62 21 1234 5678"             // Optional: telepon kantor
}
```

---

### 5️⃣ **social_media** (OPTIONAL)
```json
"social_media": {
  "instagram": "@namabisnis",             // Optional
  "facebook": "NamaBisnis",               // Optional
  "tiktok": "@namabisnis",                // Optional
  "youtube": "NamaBisnisChannel",         // Optional
  "twitter": "@namabisnis"                // Optional
}
```

**⚠️ PENTING**:
- Jangan isi dengan `null` jika tidak ada
- Hapus field yang tidak dipakai
- Minimal 1 social media (biasanya Instagram)

**✅ BENAR**:
```json
"social_media": {
  "instagram": "@myshop"
}
```

**❌ SALAH**:
```json
"social_media": {
  "instagram": "@myshop",
  "facebook": null,      // ❌ JANGAN PAKAI null
  "tiktok": null         // ❌ JANGAN PAKAI null
}
```

---

### 6️⃣ **working_hours** (WAJIB)
```json
"working_hours": {
  "days": "Senin - Sabtu",                // Hari operasional
  "hours": "09:00 - 21:00",               // Jam buka - tutup
  "off_days": "Minggu dan Tanggal Merah"  // Optional: hari libur
}
```

---

### 7️⃣ **services** (WAJIB - MAX 10)
Array layanan utama bisnis Anda. **MAKSIMAL 10 SERVICES**.

```json
"services": [
  {
    "name": "Creambath Treatment",        // Nama layanan
    "price": 150000,                      // Harga (dalam Rupiah)
    "duration": 60,                       // Durasi (dalam menit)
    "capacity": 1,                        // Kapasitas per slot (optional)
    "is_addon": false                     // true = add-on, false = layanan utama
  },
  {
    "name": "Hair Spa Premium",
    "price": 250000,
    "duration": 90,
    "capacity": 1,
    "is_addon": false
  }
  // ... maksimal 10 services
]
```

**Tips memilih 10 services**:
- Pilih layanan yang paling populer/mewakili
- Mix antara harga rendah, menengah, tinggi
- Include paket/bundling jika ada
- AI akan generate lebih banyak services nanti

---

### 8️⃣ **target_customer** (WAJIB - MAX 500 CHARS)
Deskripsi target customer Anda:

```json
"target_customer": "Wanita usia 20-50 tahun yang peduli penampilan dan kecantikan, mencari perawatan profesional dengan produk berkualitas dan hasil maksimal"
```

**Tips**:
- Jelaskan demografi (usia, gender, lokasi)
- Jelaskan psikografi (kebutuhan, gaya hidup)
- Maksimal 500 karakter

---

### 9️⃣ **brand_vibe** (WAJIB)
Pilih salah satu dari 4 brand vibe:

| Brand Vibe | Karakter | Cocok untuk |
|-----------|----------|-------------|
| `friendly_welcoming` | Ramah, hangat, akrab | Salon keluarga, Barbershop casual |
| `professional_trustworthy` | Profesional, terpercaya | Klinik, Gym, Studio Foto |
| `luxury_exclusive` | Mewah, eksklusif, premium | Salon high-end, Spa premium |
| `fun_energetic` | Ceria, energik, fun | Barbershop modern, Pet grooming |

**❌ JANGAN** pakai nilai lain (contoh: `professional_wellness` SALAH!)

---

### 🔟 **brand_colors** (OPTIONAL)
```json
"brand_colors": {
  "primary": "#D4AF37",                   // Warna utama (HEX code)
  "secondary": "#8B4789"                  // Warna sekunder (HEX code)
}
```

**Tips**:
- Gunakan HEX code (#RRGGBB)
- Pilih warna yang sesuai brand
- Jika tidak ada, AI akan generate

---

### 1️⃣1️⃣ **unique_selling_point** (WAJIB - MAX 300 CHARS)
USP/keunggulan utama bisnis Anda. **MAKSIMAL 300 KARAKTER**.

```json
"unique_selling_point": "Salon premium dengan peralatan modern, produk berkualitas tinggi, dan beautician berpengalaman. Suasana nyaman dan eksklusif untuk pengalaman perawatan kecantikan terbaik"
```

**Tips**:
- Fokus pada keunggulan utama
- Jelaskan apa yang membedakan dari kompetitor
- Maksimal 300 karakter (perhatikan limit!)

---

### 1️⃣2️⃣ **vision** (OPTIONAL - MAX 500 CHARS)
Visi bisnis Anda:

```json
"vision": "Menjadi salon kecantikan terpercaya di Jakarta dengan memberikan layanan terbaik, hasil memuaskan, dan pengalaman yang berkesan untuk setiap klien"
```

---

### 1️⃣3️⃣ **key_advantages** (OPTIONAL - MAX 10)
Array keunggulan bisnis. **MAKSIMAL 10 ITEMS**.

```json
"key_advantages": [
  "Beautician bersertifikat profesional dengan pengalaman 5+ tahun",
  "Produk perawatan premium dari brand internasional terkemuka",
  "Ruang treatment private dan nyaman dengan AC",
  "Peralatan modern dan steril sesuai standar kesehatan",
  "Konsultasi gratis sebelum treatment",
  "Parkir luas dan mudah diakses",
  "Membership reward untuk pelanggan setia",
  "Promo menarik setiap bulan",
  "Buka setiap hari termasuk weekend",
  "Sistem booking online 24/7 yang mudah"
]
```

**Tips**:
- Setiap item 1 kalimat pendek
- Fokus pada benefit konkret
- Maksimal 10 items

---

## 📝 TEMPLATE LENGKAP

```json
{
  "business_type": "salon_kecantikan",
  "business_name": "Bella Beauty Salon",
  "location": {
    "city": "Jakarta Selatan",
    "province": "DKI Jakarta",
    "address": "Jl. Panglima Polim Raya No. 88, Kebayoran Baru, Jakarta Selatan 12160"
  },
  "contact": {
    "whatsapp": "6281234567890",
    "email": "info@bellabeauty.id",
    "phone": "+62 21 7234 5678"
  },
  "social_media": {
    "instagram": "@bellabeauty.id"
  },
  "working_hours": {
    "days": "Senin - Minggu",
    "hours": "09:00 - 21:00",
    "off_days": "Hari Raya Nasional"
  },
  "services": [
    {
      "name": "Creambath Treatment",
      "price": 150000,
      "duration": 60,
      "capacity": 1,
      "is_addon": false
    },
    {
      "name": "Hair Spa Premium",
      "price": 250000,
      "duration": 90,
      "capacity": 1,
      "is_addon": false
    },
    {
      "name": "Smoothing + Vitamin",
      "price": 850000,
      "duration": 180,
      "capacity": 1,
      "is_addon": false
    }
  ],
  "target_customer": "Wanita usia 20-50 tahun yang peduli penampilan dan kecantikan, mencari perawatan profesional dengan produk berkualitas",
  "brand_vibe": "luxury_exclusive",
  "brand_colors": {
    "primary": "#D4AF37",
    "secondary": "#8B4789"
  },
  "unique_selling_point": "Salon premium dengan peralatan modern, produk berkualitas tinggi, dan beautician berpengalaman untuk hasil maksimal",
  "vision": "Menjadi salon kecantikan terpercaya di Jakarta dengan layanan terbaik dan pengalaman berkesan",
  "key_advantages": [
    "Beautician bersertifikat profesional dengan pengalaman 5+ tahun",
    "Produk perawatan premium dari brand internasional",
    "Ruang treatment private dan nyaman",
    "Peralatan modern dan steril",
    "Konsultasi gratis sebelum treatment"
  ]
}
```

---

## ⚠️ VALIDASI PENTING

### ✅ Checklist sebelum submit:

- [ ] `business_type` salah satu dari 11 pilihan yang valid
- [ ] `social_media` tidak ada nilai `null` (hapus field jika tidak ada)
- [ ] `services` maksimal 10 items
- [ ] `brand_vibe` salah satu dari 4 pilihan yang valid
- [ ] `unique_selling_point` maksimal 300 karakter
- [ ] `key_advantages` maksimal 10 items
- [ ] Semua `price` adalah angka (bukan string)
- [ ] Semua `duration` adalah angka dalam menit
- [ ] Format JSON valid (gunakan JSON validator)

### 🔍 Test Validasi

Gunakan command ini untuk test schema validation:

```bash
node test-schema.js examples/valid-samples/nama-file.json
```

Jika muncul error, perbaiki sesuai panduan di atas.

---

## 🎨 CONTOH UNTUK BERBAGAI BISNIS

### Salon Kecantikan
- Services: Creambath, Hair Spa, Smoothing, Facial, Manicure, Make Up
- Brand Vibe: `luxury_exclusive` atau `professional_trustworthy`
- Target: Wanita 20-50 tahun

### Barbershop
- Services: Haircut, Beard Trim, Coloring, Smoothing Pria, Grooming Package
- Brand Vibe: `fun_energetic` atau `professional_trustworthy`
- Target: Pria 18-45 tahun

### Spa & Massage
- Services: Body Massage, Reflexology, Hot Stone, Aromatherapy, Facial Spa
- Brand Vibe: `luxury_exclusive` atau `friendly_welcoming`
- Target: Pria & Wanita 25-55 tahun

### Studio Foto
- Services: Prewedding, Wedding, Portrait, Product Photo, Event
- Brand Vibe: `professional_trustworthy` atau `fun_energetic`
- Target: Pasangan, keluarga, bisnis

### Gym & Fitness
- Services: Personal Training, Group Classes, Yoga, HIIT, Membership
- Brand Vibe: `fun_energetic` atau `professional_trustworthy`
- Target: Pria & Wanita 20-45 tahun

### Pet Grooming
- Services: Bath & Dry, Full Grooming, Nail Trim, Pet Spa, Pet Hotel
- Brand Vibe: `friendly_welcoming` atau `fun_energetic`
- Target: Pet owners 25-50 tahun

---

## 💡 TIPS PENTING

1. **Keep it Simple**: Isi yang esensial saja, AI akan expand nanti
2. **Be Specific**: Semakin spesifik input, semakin baik output
3. **Real Data**: Gunakan data real bisnis Anda
4. **Check Limits**: Perhatikan batasan karakter dan jumlah items
5. **Validate First**: Selalu test schema sebelum submit

---

## 🚀 NEXT STEPS

Setelah JSON siap:

1. **Validate**: Test dengan `node test-schema.js`
2. **Submit**: POST ke `/api/generate-setup`
3. **Wait**: Proses ~10-15 menit
4. **Get Result**: Complete booking system data + images

---

**Need Help?** Lihat file example di folder ini atau tanya tim RuangBooking!
