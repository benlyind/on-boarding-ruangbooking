# 📁 Valid Sample JSON Files

## 📋 Daftar File

| File | Business Type | Deskripsi | Status |
|------|--------------|-----------|--------|
| `README.md` | - | 📖 Panduan lengkap cara mengisi JSON | ✅ |
| `template-blank.json` | - | 📝 Template kosong siap pakai | ✅ |
| `salon-kecantikan.json` | `salon_kecantikan` | Bella Beauty Salon - Jakarta Selatan | ✅ Validated |
| `barbershop.json` | `barbershop` | Kings Barbershop - Bandung | ✅ Validated |
| `gym-pilates.json` | `gym_fitness` | Tata Studio Pilates - Tangerang | ✅ Validated |

---

## 🚀 Quick Start

### 1. Baca Panduan
```bash
cat examples/valid-samples/README.md
```

### 2. Copy Template
```bash
cp examples/valid-samples/template-blank.json my-business.json
```

### 3. Edit dengan Data Bisnis Anda
Edit file `my-business.json` sesuai panduan

### 4. Validasi Schema
```bash
node test-schema.js my-business.json
```

### 5. Submit ke API
```bash
curl -X POST http://localhost:3000/api/generate-setup \
  -H "Content-Type: application/json" \
  -d @my-business.json
```

---

## 📊 Business Types Tersedia

| # | Business Type | Contoh Bisnis | Sample Available |
|---|--------------|---------------|------------------|
| 1 | `salon_kecantikan` | Salon wanita | ✅ salon-kecantikan.json |
| 2 | `barbershop` | Pangkas rambut pria | ✅ barbershop.json |
| 3 | `spa_massage` | Spa & massage | ⏳ Coming soon |
| 4 | `klinik_kecantikan` | Klinik estetika | ⏳ Coming soon |
| 5 | `studio_foto` | Studio fotografi | ⏳ Coming soon |
| 6 | `gym_fitness` | Gym & fitness | ✅ gym-pilates.json |
| 7 | `klinik_kesehatan` | Klinik medis | ⏳ Coming soon |
| 8 | `wedding_organizer` | Wedding planner | ⏳ Coming soon |
| 9 | `catering` | Katering | ⏳ Coming soon |
| 10 | `laundry` | Laundry & cuci | ⏳ Coming soon |
| 11 | `pet_grooming` | Pet grooming | ⏳ Coming soon |

---

## ⚠️ Validasi Checklist

Sebelum submit, pastikan:

- [ ] ✅ `business_type` sesuai 11 pilihan di atas
- [ ] ✅ `social_media` tidak ada nilai `null`
- [ ] ✅ `services` maksimal 10 items
- [ ] ✅ `brand_vibe` sesuai 4 pilihan (friendly_welcoming, professional_trustworthy, luxury_exclusive, fun_energetic)
- [ ] ✅ `unique_selling_point` maksimal 300 karakter
- [ ] ✅ `key_advantages` maksimal 10 items
- [ ] ✅ Format JSON valid

---

## 💡 Tips

1. **Mulai dari Template**: Gunakan `template-blank.json`
2. **Lihat Contoh**: Pelajari sample yang sudah ada
3. **Baca Panduan**: `README.md` punya penjelasan lengkap
4. **Validasi Dulu**: Selalu test schema sebelum submit
5. **Real Data**: Gunakan data bisnis asli untuk hasil terbaik

---

## 📞 Need Help?

- 📖 Baca: `README.md`
- 👀 Lihat: Sample files yang sudah ada
- 🔍 Validate: `node test-schema.js <file.json>`
- 💬 Tanya: Tim RuangBooking

---

**Last Updated**: 2025-11-16
