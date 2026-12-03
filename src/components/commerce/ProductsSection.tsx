import DirectionIcon from "../ui/DirectionIcon";
import { publicAsset } from "../../lib/publicAsset";
import { useId, useState } from "react";
import { Link } from "react-router";
import { products, shop } from "../../data/products.js";
import type { Product } from "../../data/contentTypes";
import { orderLink } from "./contentHelpers";
import "./commerce.css";
function ProductCard({
  product,
  compactOnMobile = false,
}: {
  product: Product;
  compactOnMobile?: boolean;
}) {
  const id = useId();
  const [quantity, setQuantity] = useState(1),
    [vehicle, setVehicle] = useState(""),
    [note, setNote] = useState(""),
    [failed, setFailed] = useState(false),
    [ordering, setOrdering] = useState(false);
  const href = orderLink(shop.whatsappNumber, product, quantity, vehicle, note);
  return (
    <article
      className={
        "cz-product-card" + (compactOnMobile ? " cz-product-preview" : "")
      }
    >
      <div className="cz-product-photo">
        {product.image && !failed ? (
          <img
            src={publicAsset(product.image)}
            alt={product.imageAlt}
            loading="lazy"
            width="640"
            height="480"
            onError={() => setFailed(true)}
          />
        ) : (
          <span>Görsel hazırlanıyor</span>
        )}
        {product.demo && <span className="cz-product-badge">Örnek ürün</span>}
      </div>
      <div className="cz-product-content">
        <p className="cz-commerce-kicker">
          {product.category} · {product.code}
        </p>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <strong className="cz-product-price">
          {typeof product.price === "number" &&
          Number.isFinite(product.price) &&
          product.price >= 0
            ? new Intl.NumberFormat("tr-TR", {
                style: "currency",
                currency: "TRY",
              }).format(product.price)
            : "Fiyat için görüşün"}
        </strong>
        <button
          type="button"
          className="cz-product-order-toggle"
          aria-expanded={ordering}
          aria-controls={id + "-purchase"}
          onClick={() => setOrdering((value) => !value)}
        >
          {ordering ? "Seçenekleri kapat" : "Sipariş seçenekleri"}
          <DirectionIcon direction={ordering ? "up" : "down"} />
        </button>
        <div
          id={id + "-purchase"}
          className={"cz-product-purchase" + (ordering ? " is-expanded" : "")}
        >
          <label htmlFor={id + "-qty"}>
            Adet / talep sayısı
            <select
              id={id + "-qty"}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            >
              {Array.from({ length: 20 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </label>
          <details className="cz-product-note">
            <summary>Araç bilgisi veya not ekle</summary>
            <label htmlFor={id + "-vehicle"}>
              Marka / model / yıl
              <input
                id={id + "-vehicle"}
                maxLength={120}
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                placeholder="Örn. Volkswagen Golf 2022"
              />
            </label>
            <label htmlFor={id + "-note"}>
              Notunuz
              <textarea
                id={id + "-note"}
                maxLength={500}
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </label>
          </details>
          {href ? (
            <a
              className="button-primary"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp’tan Sipariş <DirectionIcon direction="external" />
            </a>
          ) : (
            <p role="status">Sipariş iletişimi hazırlanıyor.</p>
          )}
          <small>
            Sipariş talebidir; stok, uyumluluk ve toplam tutar görüşmede teyit
            edilir.
          </small>
        </div>
        {compactOnMobile && (
          <Link className="cz-product-mobile-link" to="/urunler">
            İncele <DirectionIcon direction="chevron" />
          </Link>
        )}
      </div>
    </article>
  );
}
export function ProductCatalog({
  limit,
  compactOnMobile = false,
}: {
  limit?: number;
  compactOnMobile?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const list = products.filter((p) => p.active);
  const categories = Array.from(new Set(list.map((p) => p.category)));
  const filtered = list.filter(
    (p) =>
      (!category || p.category === category) &&
      (p.name + " " + p.category + " " + p.code)
        .toLocaleLowerCase("tr-TR")
        .includes(query.toLocaleLowerCase("tr-TR")),
  );
  return (
    <>
      {!limit && (
        <div className="cz-product-filters">
          <label>
            Ürün ara
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ürün adı veya kodu"
            />
          </label>
          <label>
            Kategori
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Tüm kategoriler</option>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
      )}
      <div className="cz-product-grid">
        {(limit ? filtered.slice(0, limit) : filtered).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            compactOnMobile={compactOnMobile}
          />
        ))}
      </div>
      {!filtered.length && (
        <p className="cz-products-empty" role="status">
          Gösterilecek ürün bulunamadı.
        </p>
      )}
    </>
  );
}
export default function ProductsSection() {
  if (!shop.enabled || !products.some((p) => p.active)) return null;
  return (
    <section className="cz-products-section" id="urunler">
      <div className="container">
        <div className="cz-products-heading">
          <div>
            <p className="cz-commerce-kicker">CARZONE / ÜRÜNLER</p>
            <h2>Aracınız için seçenekler.</h2>
            <p>
              Ürünleri inceleyin, araç bilginizle WhatsApp üzerinden sipariş
              talebi oluşturun.
            </p>
          </div>
          <Link to="/urunler">
            Tüm ürünleri incele <DirectionIcon direction="right" />
          </Link>
        </div>
        <ProductCatalog limit={3} compactOnMobile />
      </div>
    </section>
  );
}
