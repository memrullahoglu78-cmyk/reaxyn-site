# REAXYN web sitesi

Next.js ile yazılmış, statik olarak derlenen iki dilli (TR/EN) katalog ve teklif sitesi.

## Ürünleri yönetmek
- `data/products.csv`: her satır bir ürün. Excel'de açılıp düzenlenebilir (UTF-8 CSV olarak kaydedin).
  - `sizes`: ambalajlar `|` ile ayrılır (ör. `1 g|5 g|25 g`)
  - `prices`: aynı sırayla fiyatlar; boş bırakılırsa "Teklif ile" görünür
  - `currency`: para birimi (EUR, USD veya TRY)
  - `restricted`: `evet` yazılırsa satış kısıtı uyarısı çıkar
- `data/categories.csv`: kategoriler.
- İletişim bilgileri ve tüm metinler: `lib/i18n.ts`.

## Çalıştırma
```
npm install
npm run build   # çıktı: out/
npm start       # out/ klasörünü yerelde gösterir
```

## Yayın (Cloudflare Pages)
- Build komutu: `npm run build`, çıktı klasörü: `out`
- Formlar `functions/api/request.js` ile e-posta olarak gelir. Cloudflare'de `RESEND_API_KEY` ve `TO_EMAIL` değişkenleri tanımlanana kadar site ziyaretçiye e-posta adresini gösterir.
- `reaxyn.com.tr` Türkçe, `reaxyn.com` İngilizce sayfaya yönlenir (`public/index.html`).

## Yapı formülleri
`data/products.csv` içindeki `smiles` sütunundan çizilir:
```
pip install rdkit
python3 scripts/draw_structures.py   # public/structures/<kod>.svg üretir, formül/MA kontrolü yapar
```

## Tıklanabilir önizleme (yayından önce)
Tek dosyalık önizleme, sitenin verisinden ve metinlerinden üretilir:
```
node --experimental-strip-types --no-warnings preview/export-data.mts > /tmp/dict.json
python3 preview/build.py /tmp/dict.json   # preview/dist/index.html
```
