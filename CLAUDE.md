# HARJS UI (@harjs/react-native-ui): Geliştirme Kuralları

Bu dosya kanonik kural setidir. Yeni yazılan **her bileşen** ve mevcut bir bileşene yapılan her büyük değişiklik bu kurallara uyar.

Paket, `@harjs/react-ui` (`../harjs-design-react-ui`) paketinin React Native karşılığıdır: klasör yapısı, dosya adları, token'lar ve prop adları aynıdır. Bir bileşen eklenirken kaynak React bileşenidir. Davranış ve ölçüler korunur; CSS ve HTML katmanı React Native'e çevrilir.

## Komutlar

```bash
npm ci
npm run typecheck                # tip kontrolü
npm run build                    # dist/
npm run test:unit                # helper testleri (node:test)
npm run test:components          # bileşen testleri (jest + React Native Testing Library)
npm run lint:styles              # bileşenlerde ham değer (sayı, hex, weight) kalmadığını denetler
npm run tokens                   # tokens.json'dan src/assets/tokens dosyalarını yeniden üretir
npm run images                   # ikon ve çizimlerin PNG'lerini src/assets/images altına yeniden üretir
npm run test:compat -- expo      # paketi boş projeye kurup iOS ve Android için paketler (expo, bare)
cd example && npm ci && npm start # örnek uygulama
```

Bir değişiklik bitmeden önce tip kontrolü, testler ve `lint:styles` geçmelidir.

## 1. Klasör yapısı

```
src/components/<kategori>/<bileşen>/
  index.tsx             # public giriş, bileşenin kendisi (ya da compound bağlama)
  IProps.ts | Props.ts  # prop tipleri (React paketindeki ayrım: extends -> IProps, kesişim/union -> Props)
  styles.ts             # bileşenin stili (React paketindeki CSS klasörünün karşılığı)
  helpers.ts            # saf mantık (React'siz, test edilebilir)
  helpers.test.ts       # node:test ile helper testleri
  index.test.tsx        # davranış testleri
  <Alt>.tsx / <alt>/    # alt parçalar (Group, Item, Header ...)
src/assets/tokens/      # primitives, semantic, typography, effects (üretilir) + scale (elle)
src/assets/images/      # ikon ve çizim PNG'leri (üretilir)
src/libs/core/application/
  contexts/             # HarProvider, tema, ekran payları (insets)
  hooks/                # useTheme, useTransition, useLoop, useReducedMotion ...
src/libs/infrastructure/
  shared/               # COLOR, createStyles
  types/                # ortak tipler ve prop arayüzleri
```

- Kategoriler: `charts`, `data-display`, `feedback`, `form`, `icons`, `layout`, `navigation`.
- `helpers.ts` React paketinden kopyalanır. Test dosyayı derlemeden çalıştırdığı için tip import'ları `import type` ile yazılır.
- Kullanıcıya görünen sabit metin koda gömülmez. `@harjs/translation` + `locales/<bileşen>/{tr,en}.ts` kullanılır.

## 2. `index.tsx` iskeleti

`"use client"` yazılmaz. Sıra: React, react-native ve kütüphaneler, `IProps`, token'lar, diğer bileşenler ve yardımcılar, `helpers`, `styles`.

```tsx
const Xyz: React.FC<IProps> = ({ children, variant = "surface", style, ...attributes }) => {
  // states
  // hooks
  // variables
  // refs
  // methods
  // useEffects

  return (
    <View {...attributes} style={_xyzStyle}>
      ...
    </View>
  );
};

Xyz.displayName = "Xyz";
export default Xyz;
```

- Bölüm başlıkları React paketindekiyle aynıdır; boş kalan bölümün başlığı yazılmaz. Stil dizisi neredeyse her zaman temaya bağlı olduğu için `// refs` bloğu `// hooks` ve `// variables` bloklarından sonra gelebilir. Aynı nedenle ikinci bir `// variables` bloğu eklenebilir.
- `_` öneki yalnızca `useRef` değerlerinde ve stil dizilerinde kullanılır (`_buttonStyle`).
- `{...attributes}` `style`'dan önce yayılır; kullanıcının `style` değeri dizinin en sonundadır.
- Tipler `import type` ile alınır.

## 3. React'ten React Native'e karşılıklar

| React (web) | React Native |
| --- | --- |
| `className`, `styles.css` | `style`, `styles.ts` |
| `_xyzClassName` + `Utils.GetClassName` | `_xyzStyle: StyleProp<ViewStyle>[]` |
| `var(--color-text-primary)` | `theme.color.textPrimary` |
| `var(--space-12)`, `var(--radius-4)` | `space[12]`, `radius[4]` |
| `var(--blue-600)` | `palette["blue-600"]` |
| `light-dark(a, b)` | `theme.pick(a, b)` |
| `color-mix(in srgb, x 8%, transparent)` | `COLOR.Alpha(x, 8)` |
| Opak zemin üstünde saydam katman | `COLOR.Overlay(katman, zemin)` |
| `font-weight: var(--font-weight-strong)` | `...theme.font("interface", "strong")` |
| `letter-spacing` (em) | font boyutu × `letterSpacing[...]` |
| `currentColor` | `GraphicContext` (Button içindeki Icon rengi ve boyutu) |
| `onClick` | `onPress` |
| `:hover` | Yok |
| `:active` | `onPressIn` / `onPressOut` ile tutulan `pressed` |
| CSS transition | `useTransition`, `useColorTransition`; açılıp kapanan kutularda `shared/Motion` |
| Tekrar eden keyframes | `useLoop`; parlama için `shared/Shine` |
| `<svg>` ikon ve çizim | PNG + `tintColor`; halka ve yaylar `shared/Ring` |
| `prefers-reduced-motion` | `useReducedMotion()` |
| `role`, `aria-*` | `accessibilityRole`, `accessibilityState`, `accessibilityLabel` |

## 4. Stil

- **Ham değer yazılmaz.** Ölçü, renk ve kalınlıkların hepsi token'dan gelir. `npm run lint:styles` bunu denetler. `flex`, `opacity`, `aspectRatio` gibi birimsiz değerler ve `0` serbesttir.
- Temaya bağlı stil `createStyles((theme) => ({ ... }))` ile yazılır; dönen hook aynı tema için stili bir kez hesaplar. İçinde `viewStyles` ve `textStyles` kullanılır. `StyleSheet.create` doğrudan kullanılmaz, çünkü çıkarılan tipiyle `.d.ts` üretilemez.
- Bir rengin ya da durumun tonları `useTones()` ile, Figma metin stilleri `type(theme, "body-md", "strong")` ile alınır. Tekrar eden parçalar `shared/` altındadır: `TextContent` (metin çocukları `<Text>` ile sarar), `Collapse` (yüksekliği açıp kapatır), `Line` (düz, kesikli, noktalı çizgi), `SlideIndicator` (seçili öğeye kayan gösterge), `Ring` (halka ve yay), `Motion` (görünüp kaybolan kutu), `Shine` (parlama).
- Temadan bağımsız ölçü çizelgeleri (`BUTTON_SIZE`) `styles.ts` içinde sabit olarak durur.
- Yalnız docs'taki Colors sayfasında yer alan renkler kullanılır: primitive palet ve Figma semantic token'ları. Kütüphane kendi renk adını üretmez.
- `src/assets/tokens/` altındaki `primitives`, `semantic`, `typography` ve `effects` elle düzenlenmez. `tokens.json` React paketindekinin kopyasıdır; değişince ikisi birlikte güncellenir. `scale.ts` React paketindeki `scale.css` karşılığıdır.

## 5. Davranış

- **Dokunma alanı:** Yüksekliği 44'ün altındaki kontroller `hitSlop` ile 44'e tamamlanır; görünen ölçü değişmez.
- **Form:** `onChange` olay değil değer verir. Input ailesi React Native alışkanlığına uyar ve `onChangeText` kullanır. Çerçevesi olan alanlar (Input, Select ...) `input/Field` üstüne kurulur; liste ve takvim gibi seçiciler alttan açılan Drawer'da gösterilir. Controlled/uncontrolled ayrımı `useControlled` ile, hata metni `ValidationText` ile yazılır. Seçim gruplarının ortak ayarları öğelere context ile geçer; çocuklar kopyalanmaz (`cloneElement`).
- **Sürükleme:** Kaydırılabilir sayfada duran kontroller değeri dokunur dokunmaz değiştirmez; parmak kalkınca ya da hareket kontrolün yönünde başlayınca değiştirir.
- **Metin:** Düz metin yalnız `<Text>` içinde durabilir. Çocuk alan bileşen, metin ve sayı çocukları kendisi `<Text>` ile sarar.
- **Overlay'ler:** Android geri tuşu, dışarı dokunma ve ekran okuyucu odağı zorunludur. Pencereler `shared/overlay` içindeki `Overlay`, tetikleyiciye tutunan paneller `Anchored` ile yazılır; `Modal` doğrudan kullanılmaz.
- **Katmanlar:** iOS aynı anda iki kardeş `Modal` açamaz. Bildirim, onay ve yükleme katmanları bu yüzden en üstteki açık pencerenin içinde çizilir (`LayerSlot`).
- **Kaydırma hareketi:** `useSwipe` kullanılır.
- **Hareket:** React Native'in kendi `Animated` API'si kullanılır, doğrudan değil yukarıdaki hook'larla. Yerel sürücü yalnız `transform` ve `opacity` taşır; mümkünse bunlar seçilir, ölçü ve renk geçişinde `native: false` verilir.
- **İkon:** Pakette yalnız bileşenlerin kendi kullandığı ikonlar bulunur. Yeni ikon `src/scripts/images/icons.json` dosyasına eklenir ve `npm run images` çalıştırılır; `Icons` tipi kendiliğinden güncellenir. Uygulama kendi ikonunu öğe olarak verir.
- **Ekran payları:** Çentik ve hareket çubuğu payları `InsetsContext` ile okunur; değeri uygulama `HarProvider`'ın `insets` prop'uyla verir.
- **Import:** Yalnız `react-native` kök girişinden import edilir; `react-native/Libraries/...` kullanılmaz.
- **Bağımlılık:** Yerel kod içeren paket (Reanimated, SVG, Safe Area Context, Gesture Handler ...) eklenmez; peer dependency yalnız `react` ve `react-native`'dir.
- `any` kullanılmaz.

## 6. Public API ve docs

- Yeni bileşen `src/index.ts` içine import ve `export { ... }` olarak, doğru kategori başlığı altına eklenir. Yeni dışa açık tip `libs/infrastructure/types` altından export edilir.
- Örnek uygulamaya (`example/sections/`) bileşenin varyantlarını gösteren bir bölüm eklenir.
- Paket sürümü yayın öncesi yükseltilir. Yayından sonra [harjs-docs](https://github.com/kaancetin-f/harjs-docs) reposunda docs PR'ı açılır.

## 7. Yeni bileşen kontrol listesi

- [ ] React paketindeki karşılığı ve buradaki benzer en az 1 bileşen incelendi
- [ ] `IProps.ts` / `Props.ts`, `styles.ts` ve `index.tsx` bölüm sırası doğru
- [ ] Saf mantık `helpers.ts` içinde ve test edildi; davranış `index.test.tsx` ile test edildi
- [ ] Açık ve koyu temada, iOS ve Android'de denendi
- [ ] Ekran okuyucu adı, rolü ve durumu doğru
- [ ] `src/index.ts` export'u ve örnek uygulama bölümü eklendi
- [ ] `typecheck`, testler ve `lint:styles` geçti
