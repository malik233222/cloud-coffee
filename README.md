# Cloud Coffee Bar, Ağ Şəhər: sayt

React 19 + Tailwind CSS 4 + Vite.

## İşə salmaq

```bash
npm install
npm run dev      # lokal: http://localhost:5173
npm run build    # hazır sayt dist/ qovluğunda olacaq
```

`dist/` qovluğunu istənilən statik hostinqə (Netlify, Vercel, GitHub Pages, cPanel) yükləmək olar.

## Nəyi dəyişmək lazımdır

- `src/data/menu.js`: kafenin tam menyusu (içkilər və mətbəx, qiymətlər AZN). Saytdakı «Menyu» bölməsi buradan qurulur.
- `src/data/works.js`: sərgi divarındakı 9 içki, əsər adları, kurator qeydləri, ünvan və telefon. Qiyməti dəyişəndə `menu.js`-də də dəyişin. `price: null` olsa, saytda «Barda soruşun» yazılır.
- `pickForHour()`: hansı saatda hansı içki tövsiyə olunur.
- `fortunes`: Türk qəhvəsi falının mətnləri.
- Rənglər və şriftlər: `src/index.css` faylındakı `@theme` bölməsi.

## Struktur

- `Hero`: Bakı vaxtı ilə canlı saat. Göyün rəngi gecə, sübh, gündüz və axşama görə dəyişir.
- `Gallery`: salon üslubunda sərgi divarı. İçkilər SVG ilə kod üzərində çəkilmiş rəsm əsərləridir və hər birinin öz çərçivəsi var.
- `LabelModal`: muzey etiketi, «Audio dinlə» (hər əsərə 15 saniyəlik milli və ya klassik musiqi), Türk qəhvəsi üçün fal.
  Musiqilər `public/audio/` qovluğundadır, kimə aid olduqları və lisenziyaları `src/data/music.js`-dədir. Hamısı Wikimedia Commons-dandır (public domain, CC0 və ya CC BY-SA).
- `Studio`: ziyarətçi öz latte-artını çəkib divara asır (localStorage-də saxlanılır).
- `Ticket`: masa ayırmaq üçün bilet. Biletdəki məlumatlar WhatsApp-a göndərilir.
