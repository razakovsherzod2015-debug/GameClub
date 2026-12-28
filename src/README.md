# CyberArena — O'yin klubi sayti

## Sahifalar ro'yxati
- Bosh sahifa (`/`)
- O'yinlar katalogi (`/games`)
- Tariflar va zonalar (`/tariffs`)
- Joy band qilish (`/booking`)
- Aloqa (`/contact`)

## Bosh sahifa bo'limlari
1. **Header** — Klub nomi va qisqacha shior.
2. **Ommabop o'yinlar (1-bo'lim)** — Klubda mavjud eng mashhur o'yinlar kartochkalari.
3. **O'yin zonalari (2-bo'lim)** — Kompyuter xarakteristikalari va soatlik narxlar.
4. **Footer** — Manzil va telefon raqam.

---

## AI uchun promptlar

### 1-bo'lim ("Ommabop o'yinlar") uchun prompt:
- **Rol va kontekst:** Sen React (JSX) va CSS bo'yicha frontend dasturchisan.
- **Vazifa:** O'yin klubi sayti uchun "Ommabop o'yinlar" bo'limini yarat. Ma'lumotlarni `mockData.js` faylidan olib, `.map()` metodi orqali `ItemCard` komponentiga uzat.
- **Talablar va cheklovlar:** `ItemCard` alohida faylda bo'lsin, `title`, `genre`, `price` va `image` propslarini qabul qilsin. Grid (katak) usulida 3 ustunli qilib joylashtir.

### 2-bo'lim ("O'yin zonalari") uchun prompt:
- **Rol va kontekst:** Sen React komponentlari bo'yicha mutaxassissan.
- **Vazifa:** Klubdagi kompyuter zonalarini ko'rsatuvchi "O'yin zonalari" bo'limini yoz. `zones` massivini `.map()` qilib `CategoryCard` komponentida chiqar.
- **Talablar va cheklovlar:** `CategoryCard` komponenti `name`, `specs` va `price` propslarini olsin. Kartochka ustiga sichqoncha borganda biroz tepaga ko'tarilsin (hover effekti).

### Tuzatuvchi prompt:
> "Kodingda barcha kartochkalar bitta fayl ichiga yozilib qolgan va `map` ichida `key` ishlatilmagan. Iltimos, `ItemCard` va `CategoryCard` ni alohida komponent fayllariga ajrat va har bir elementga `key={item.id}` qo'shib ber."
