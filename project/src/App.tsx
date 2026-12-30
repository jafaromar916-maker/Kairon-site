import { Suspense, lazy, useState } from 'react';
import { ArrowRight, Menu, ShoppingBag, TreePine, Hammer, Truck, RotateCw, Box, Camera } from 'lucide-react';

const SignatureTableViewer = lazy(() => import('@/components/SignatureTableViewer'));
const ProductPhoto = lazy(() => import('@/components/ProductPhoto'));

const GLB_URL =
  'https://raw.githubusercontent.com/jafaromar916-maker/kairon.3d/main/bdcb2dba-3f44-439a-9a2f-fce96ff0a0fe.glb';
const POSTER_URL =
  'https://images.pexels.com/photos/15209792/pexels-photo-15209792.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const GLB_URL_ATLAS =
  'https://cdn.jsdelivr.net/gh/jafaromar916-maker/kairon.3d@main/a87f5384-83e4-449c-9624-97dc25e056e9.glb';

const GLB_URL_AURA =
  'https://cdn.jsdelivr.net/gh/jafaromar916-maker/kairon.3d@main/f374eac4-e54d-487f-bb37-26df1bfa5d07.glb';

const heroPhoto =
  'https://cdn.jsdelivr.net/gh/jafaromar916-maker/kairon@main/Photoroom_20261225_232553.PNG';

const PHOTO_SIGNATURE =
  'https://cdn.jsdelivr.net/gh/jafaromar916-maker/kairon.3d@main/Photoroom_20261225_223046.PNG';
const PHOTO_AURA =
  'https://cdn.jsdelivr.net/gh/jafaromar916-maker/kairon.3d@main/Photoroom_20261225_223129.PNG';
const PHOTO_ATLAS =
  'https://cdn.jsdelivr.net/gh/jafaromar916-maker/kairon.3d@main/Photoroom_20261225_223119.PNG';

const AD_VIDEO_URL =
  'https://cdn.jsdelivr.net/gh/jafaromar916-maker/kairon-media@main/1207(2).mp4';

const WHATSAPP_URL = 'https://wa.me/905012777779';

const waLink = (text: string) => `${WHATSAPP_URL}?text=${text}`;

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#" className="flex items-center gap-2">
          <TreePine className="h-5 w-5 text-stone-800" strokeWidth={1.5} />
          <span className="text-xl font-serif font-semibold tracking-widest text-stone-900">KAIRON</span>
        </a>
        <div className="hidden items-center gap-8 text-sm text-stone-600 md:flex">
          <a href="#urunler" className="transition hover:text-stone-900">Ürünler</a>
          <a href="#hakkimizda" className="transition hover:text-stone-900">Hakkımızda</a>
          <a href="#iletisim" className="transition hover:text-stone-900">İletişim</a>
        </div>
        <div className="flex items-center gap-4">
          <button type="button" aria-label="Sepet" className="p-2 text-stone-600 transition hover:text-stone-900">
            <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <button type="button" aria-label="Menü" className="p-2 md:hidden">
            <Menu className="h-5 w-5 text-stone-600" strokeWidth={1.5} />
          </button>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-stone-50">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-20 md:pt-28">
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-800">El Yapımı Koleksiyon</p>
            <h1 className="text-4xl font-serif leading-tight text-stone-900 md:text-6xl">
              Doğanın <span className="italic">en güzel</span> hâli, evinizde
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-stone-600">
              Zeytin ağacının yüzyıllık dokusu, berrak epoksi reçine ile buluşuyor.
              Her masa, tek bir özgün parça olarak elle şekillendirilir.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#urunler"
                className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-7 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
              >
                Koleksiyonu Keşfet
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#hakkimizda"
                className="inline-flex items-center rounded-full border border-stone-300 px-7 py-3 text-sm font-medium text-stone-700 transition hover:border-stone-900 hover:text-stone-900"
              >
                Hikâyemiz
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white px-6 py-5 shadow-sm md:flex-col md:items-end md:gap-1 md:text-right">
            <p className="text-3xl font-serif text-stone-900">100%</p>
            <p className="text-xs uppercase tracking-wider text-stone-500">Doğal Malzeme</p>
          </div>
        </div>
        <div className="mt-12 overflow-hidden rounded-2xl border border-stone-200 shadow-lg">
          <img
            src={heroPhoto}
            alt="El yapımı epoksi reçine masa"
            className="aspect-[16/9] max-h-[540px] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

interface ProductCardProps {
  no: string;
  name: string;
  description: string;
  specs: string[];
  whatsappText: string;
  photoUrl: string;
  photoAlt: string;
  children?: React.ReactNode;
}

function ProductCard({ no, name, description, specs, whatsappText, photoUrl, photoAlt, children }: ProductCardProps) {
  const [view, setView] = useState<'3d' | 'photo'>('3d');
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-stone-100">
        {view === 'photo' ? (
          <Suspense fallback={null}>
            <ProductPhoto src={photoUrl} alt={photoAlt} />
          </Suspense>
        ) : (
          children
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium tracking-wider text-stone-600 shadow-sm">
          {no}
        </span>
      </div>
      <div className="flex gap-2 border-b border-stone-100 p-4">
        <button
          type="button"
          onClick={() => setView('3d')}
          aria-pressed={view === '3d'}
          className={`flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
            view === '3d'
              ? 'bg-stone-900 text-white'
              : 'border border-stone-300 text-stone-600 hover:border-stone-900 hover:text-stone-900'
          }`}
        >
          <Box className="h-4 w-4" strokeWidth={1.5} />
          3D Görünüm
        </button>
        <button
          type="button"
          onClick={() => setView('photo')}
          aria-pressed={view === 'photo'}
          className={`flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
            view === 'photo'
              ? 'bg-stone-900 text-white'
              : 'border border-stone-300 text-stone-600 hover:border-stone-900 hover:text-stone-900'
          }`}
        >
          <Camera className="h-4 w-4" strokeWidth={1.5} />
          Gerçek Fotoğraf
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-serif text-xl text-stone-900">{name}</h3>
        <p className="text-sm leading-relaxed text-stone-600">{description}</p>
        <ul className="mt-auto space-y-1.5 pt-2">
          {specs.map((spec) => (
            <li key={spec} className="flex items-center gap-2 text-sm text-stone-500">
              <span className="h-1 w-1 rounded-full bg-amber-700" />
              {spec}
            </li>
          ))}
        </ul>
        <a
          href={waLink(whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full rounded-full bg-stone-900 px-4 py-2.5 text-center text-sm font-medium text-white transition hover:bg-stone-700"
        >
          Bilgi Al
        </a>
      </div>
    </article>
  );
}

interface ProductsProps {
  customOrderHref: string;
}

function Products({ customOrderHref }: ProductsProps) {
  return (
    <section id="urunler" className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-12 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-800">Koleksiyon</p>
        <h2 className="mt-3 font-serif text-3xl text-stone-900 md:text-4xl">Öne Çıkan Parçalar</h2>
        <p className="mx-auto mt-4 max-w-xl text-stone-600">
          Her biri elle işlenmiş, sınırlı sayıda üretilen özgün masalarımızı keşfedin.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <ProductCard
          no="No. 01"
          name="Olive & Resin Signature"
          description="Zeytin ağacının organik hatları, kristal berraklığında epoksi reçine ile birleşiyor. 360° olarak çevirerek yakından inceleyin."
          specs={['60 cm çap', '~40,5 cm yükseklik', 'Gerçek Zeytin Ağacı + Epoksi']}
          whatsappText="Merhaba, Olive & Resin Signature masası hakkında bilgi almak istiyorum."
          photoUrl={PHOTO_SIGNATURE}
          photoAlt="Zeytin ağacı ve epoksi masa"
        >
          <Suspense fallback={null}>
            <SignatureTableViewer glbUrl={GLB_URL} posterUrl={POSTER_URL} alt="Olive & Resin Signature 3D model" />
          </Suspense>
        </ProductCard>
        <ProductCard
          no="No. 02"
          name="Botanical Resin Table"
          description="Kuru çiçek ve doğal zeytin ağacı dokusunu birleştiren, el yapımı yuvarlak orta sehpa."
          specs={['60 cm çap', '~42 cm yükseklik', 'Doğal Zeytin Ağacı + Kuru Çiçek Epoksi']}
          whatsappText="Merhaba, Botanical Resin Table hakkında bilgi almak istiyorum."
          photoUrl={PHOTO_AURA}
          photoAlt="Ahşap sehpa ve modern oturma odası"
        >
          <Suspense fallback={null}>
            <SignatureTableViewer glbUrl={GLB_URL_AURA} alt="Aura Coffee Table 3D model" />
          </Suspense>
        </ProductCard>
        <ProductCard
          no="No. 03"
          name="Lava Pedestal Table"
          description="Konik ahşap kaide üzerinde sıcak kehribar-turuncu epoksi ve kömür dokulu özel sehpa."
          specs={['65 cm çap', '~46 cm yükseklik', 'Masif Kaide + Epoksi Reçine']}
          whatsappText="Merhaba, Lava Pedestal Table hakkında bilgi almak istiyorum."
          photoUrl={PHOTO_ATLAS}
          photoAlt="Masif ahşap yemek masası"
        >
          <Suspense fallback={null}>
            <SignatureTableViewer glbUrl={GLB_URL_ATLAS} alt="Atlas Dining Table 3D model" />
          </Suspense>
        </ProductCard>
      </div>
      <div className="mt-12 rounded-2xl border border-black/5 bg-white p-6 shadow-lg md:p-8">
        <div className="mx-auto max-w-sm">
          <video
            src={AD_VIDEO_URL}
            controls
            muted
            playsInline
            preload="auto"
            onLoadedMetadata={(e) => {
              e.currentTarget.currentTime = 0;
            }}
            className="mx-auto aspect-[9/16] max-w-[340px] w-full rounded-xl bg-stone-100 object-cover"
          />
          <a
            href={customOrderHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full rounded-full bg-stone-900 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-stone-700"
          >
            Kendi Masanı Oluştur
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="hakkimizda" className="bg-stone-900 py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Hammer className="h-8 w-8 text-amber-500" strokeWidth={1.5} />
            <h3 className="mt-4 font-serif text-xl">Ustalık İşçiliği</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-400">
              Deneyimli zanaatkârlarımız her parçayı geleneksel tekniklerle elle şekillendirir.
            </p>
          </div>
          <div>
            <TreePine className="h-8 w-8 text-amber-500" strokeWidth={1.5} />
            <h3 className="mt-4 font-serif text-xl">Sürdürülebilir Kaynak</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-400">
              Yalnızca belgeli, sürdürülebilir ormanlardan gelen zeytin ağacı kullanıyoruz.
            </p>
          </div>
          <div>
            <Truck className="h-8 w-8 text-amber-500" strokeWidth={1.5} />
            <h3 className="mt-4 font-serif text-xl">Türkiye Geneli Teslimat</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-400">
              Özel ambalajlama ile ücretsiz kargo ve kurulum hizmeti sunuyoruz.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="iletisim" className="border-t border-stone-200 bg-white py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <TreePine className="h-5 w-5 text-stone-800" strokeWidth={1.5} />
            <span className="text-lg font-serif font-semibold tracking-widest text-stone-900">KAIRON</span>
          </div>
          <p className="text-sm text-stone-500">
            El yapımı zeytin ağacı ve epoksi reçine masalar. © 2026 Kairon.
          </p>
          <div className="flex gap-6 text-sm text-stone-500">
            <a href="#urunler" className="transition hover:text-stone-900">Ürünler</a>
            <a href="#hakkimizda" className="transition hover:text-stone-900">Hakkımızda</a>
            <a href="mailto:info@kairon.com" className="transition hover:text-stone-900">info@kairon.com</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-stone-900">
      <Navbar />
      <main>
        <Hero />
        <Products
          customOrderHref={waLink(
            'Merhaba, özel tasarım epoksi masa siparişi için bilgi almak istiyorum.',
          )}
        />
        <About />
      </main>
      <Footer />
    </div>
  );
}
