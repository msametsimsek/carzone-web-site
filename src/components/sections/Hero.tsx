import DirectionIcon from "../ui/DirectionIcon";
import { publicAsset } from "../../lib/publicAsset";
import { useId, useState } from "react";
import { Link } from "react-router";
import { sideArtwork } from "../simulators/vehicleArtwork";
import "./hero-slider.css";

// CARZONE_HERO_SLIDER_V1
const slides = [
  {
    id: "ppf",
    name: "PPF görünümü",
    kicker: "BOYA KORUMA / RENKLİ PPF",
    title: "Yeni görünümünüze yakından bakın.",
    text: "Beyaz çizgiyi sürükleyin; orijinal araçla sabit saten siyah PPF örneğini karşılaştırın.",
    to: "/araclar/renkli-ppf-konfigurator?renk=black&yuzey=satin",
    action: "PPF stüdyosunu aç",
    service: "ppf",
    caption:
      "Saten siyah renkli PPF örneği · Fotoğraf üzerinde temsili ön izleme.",
  },
  {
    id: "multimedia",
    name: "Multimedya",
    kicker: "ARAÇ İÇİ TEKNOLOJİ",
    title: "Yolculuğunuza yeni bir ekran.",
    text: "Aracınıza uygun ekran ve bağlantı seçeneklerini keşfedin. Mevcut sisteminizi birlikte değerlendirelim.",
    to: "/hizmetler/multimedya",
    action: "Multimedyayı incele",
    service: "multimedya",
    image: publicAsset("/images/home/multimedia.jpg"),
    alt: "Araç konsoluna entegre multimedya ekranı",
    caption:
      "Temsili hizmet fotoğrafı · Özellikler seçilen ürün ve araca göre değişir.",
  },
  {
    id: "ambient",
    name: "Ambiyans",
    kicker: "AMBİYANS / İÇ AYDINLATMA",
    title: "İç mekânda sizin atmosferiniz.",
    text: "Konsol, kapı ve ayak bölgesi aydınlatma fikirlerini keşfedin; aracınız için istediğiniz atmosferi paylaşın.",
    to: "/hizmetler/ambiyans",
    action: "Ambiyansı incele",
    service: "ambiyans",
    image: publicAsset("/images/home/ambient.jpg"),
    alt: "Mor ambiyans aydınlatmalı araç içi",
    caption:
      "Temsili hizmet fotoğrafı · Uygulama alanları araç üzerinde değerlendirilir.",
  },
];

function PpfPreview({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  const id = useId().replace(/:/g, "");

  return (
    <div className="cz-hs-compare">
      <svg
        viewBox="0 0 1600 893"
        role="img"
        aria-label="Orijinal gri araç ve temsili saten siyah renkli PPF karşılaştırması"
      >
        <defs>
          <clipPath id={id + "body"}>
            <path d={sideArtwork.body} fillRule="evenodd" clipRule="evenodd" />
          </clipPath>

          <clipPath id={id + "reveal"}>
            <rect width={(1600 * value) / 100} height="893" />
          </clipPath>

          <filter id={id + "paint"} colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="linear" slope={32 / 180} />
              <feFuncG type="linear" slope={36 / 180} />
              <feFuncB type="linear" slope={43 / 180} />
            </feComponentTransfer>
          </filter>
        </defs>

        <image href={sideArtwork.image} width="1600" height="893" />

        <g clipPath={"url(#" + id + "reveal)"}>
          <g clipPath={"url(#" + id + "body)"}>
            <image
              href={sideArtwork.image}
              width="1600"
              height="893"
              filter={"url(#" + id + "paint)"}
            />
            <path
              d={sideArtwork.body}
              fill="#20242b"
              fillRule="evenodd"
              opacity=".15"
            />
          </g>
        </g>
      </svg>

      <div
        className="cz-hs-divider"
        style={{ left: value + "%" }}
        aria-hidden="true"
      >
        <span>
          <DirectionIcon direction="compare" />
        </span>
      </div>

      <input
        className="cz-hs-range"
        type="range"
        min="0"
        max="100"
        step="1"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-label="Orijinal ve renkli PPF görünümünü karşılaştır"
        aria-valuetext={
          "PPF örneği yüzde " + value + ", orijinal yüzde " + (100 - value)
        }
      />

      <div className="cz-hs-labels" aria-hidden="true">
        <span>PPF ön izleme</span>
        <span>Orijinal</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [compare, setCompare] = useState(50);
  const id = useId();
  const slide = slides[index];

  const select = (next: number) =>
    setIndex((next + slides.length) % slides.length);

  return (
    <section
      className="banner_section cz-hero-slider"
      aria-roledescription="carousel"
      aria-label="Carzone hizmet tanıtımları"
    >
      <link
        rel="preload"
        as="image"
        href={sideArtwork.image}
        fetchPriority="high"
      />
      <div className="container">
        <div
          className="cz-hs-controls"
          role="group"
          aria-label="Tanıtım seçimi"
        >
          <div className="cz-hs-pickers">
            {slides.map((item, n) => (
              <button
                type="button"
                key={item.id}
                aria-pressed={index === n}
                aria-controls={id + "-slide"}
                onClick={() => select(n)}
              >
                <span>{String(n + 1).padStart(2, "0")}</span>
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div
          id={id + "-slide"}
          className="cz-hs-grid"
          role="group"
          aria-roledescription="slide"
          aria-label={index + 1 + " / " + slides.length + " · " + slide.name}
        >
          <div className="cz-hs-copy">
            <p className="cz-hs-kicker">
              CARZONE LUXURY GARAGE / {slide.kicker}
            </p>

            <h1>{slide.title}</h1>
            <p className="cz-hs-description">{slide.text}</p>
          </div>

          <div className="cz-hs-visual">
            <div className="cz-hs-frame">
              {index === 0 ? (
                <PpfPreview value={compare} onChange={setCompare} />
              ) : (
                <img
                  src={slide.image}
                  alt={slide.alt}
                  width="1200"
                  height="900"
                  decoding="async"
                />
              )}
            </div>
            <p className="cz-hs-caption">{slide.caption}</p>
          </div>

          <div className="cz-hs-actions">
            <Link className="button-primary" to={slide.to}>
              {slide.action} <DirectionIcon direction="right" />
            </Link>
            <Link to={"/teklif?hizmet=" + slide.service}>
              Teklif hazırla <DirectionIcon direction="right" />
            </Link>
          </div>
        </div>

        <p className="cz-hs-status" role="status">
          {index + 1} / {slides.length} · {slide.name}
        </p>
      </div>
    </section>
  );
}
