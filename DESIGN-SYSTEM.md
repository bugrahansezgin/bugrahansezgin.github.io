# Design System — nasıl kullanılır

Sitenin renkleri, yazı stilleri, boşlukları ve bileşenleri tek yerde tutulur.

- **Değerler (token'lar):** `style.css` dosyasının en üstündeki `:root { ... }` bloğu.
- **Canlı rehber:** sitede `/design-system/` adresi (örn. `www.bugrahansezgin.com/design-system/`). Renkler, yazı boyutları ve bileşenler orada görünür; her bileşenin altında kopyalanabilir kodu vardır. Sayfa arama motorlarına kapalıdır (`noindex`) ve menüde link yoktur.
- **Üst menü:** `nav.js` dosyası. Tüm sayfalarda otomatik gelir; menüyü değiştirmek için yalnızca bu dosya düzenlenir.

## Bir rengi / boyutu değiştirmek

`style.css` en üstündeki ilgili satırı değiştir. Site genelinde ve `/design-system/` sayfasında birlikte güncellenir.

| Ne | Token örneği |
|---|---|
| Arka plan, kart, çizgi | `--color-bg`, `--color-surface`, `--color-border` |
| Metin | `--color-text-primary` (beyaz), `--color-text-secondary` (%70), `--color-text-muted` |
| Buton | `.btn` + `.btn--primary` / `.btn--secondary`; `--color-button-gradient-from/to`, `--color-button-secondary-bg/-hover/-border` |
| Yazı boyutu | `--text-sm`, `--text-base`, `--text-lg`, `--text-xl`, `--text-h1`, `--text-h2` |
| Yazı ağırlığı | `--font-weight-regular`, `-medium`, `-bold` |
| Köşe | `--radius-sm` … `--radius-2xl`, `--radius-pill` |
| Boşluk (4px ölçeği) | `--space-1` (4px) … `--space-16` (64px) |
| Hareket | `--duration-fast`, `--duration-base`, `--ease-out` |

## Yeni bir token eklemek

1. `style.css` içindeki `:root` bloğuna satırı ekle, örn. `--color-accent:#5284ff;`
2. Kullanmak istediğin yerde `var(--color-accent)` yaz.
3. Rehberde görünmesi için `design-system/index.html` içinde ilgili listeye bir satır ekle (renkler için `ds-swatch` satırlarından birini kopyala; adı değiştir).

## Yeni bir bileşen eklemek

1. Bileşenin stilini `style.css` içine yaz. Sabit renk/boyut yerine token kullan (`var(--...)`).
2. `design-system/index.html` içinde "Bileşenler" bölümüne, mevcut bir bileşen bloğunu kopyalayıp örnek kodunu yapıştır.
3. Aynı bileşeni sayfalarda kullanırken sınıfı o koddan kopyala.

## Kurallar

- Sabit renk kodu (`#1d1d1d` gibi) ya da piksel değeri yerine token kullan. Yeni bir değer gerekiyorsa önce token olarak ekle.
- Metin içeriği sayfalarda kalır; design system yalnızca görünümü yönetir.
- Üst menü, hareket ve yığılan proje kutuları `nav.js` ve `motion.js` ile çalışır; stil değişikliği için bunlara dokunmak gerekmez.
