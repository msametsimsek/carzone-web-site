import PageHeader from '../components/ui/PageHeader';
import Seo from '../components/ui/Seo';
import {ProductCatalog} from '../components/commerce/ProductsSection';
import {shop} from '../data/products.js';
export default function ProductsPage(){return <><Seo title="Ürünler" description="Carzone ürün seçeneklerini inceleyin ve WhatsApp üzerinden sipariş talebi oluşturun."/><PageHeader title="Ürünler" description="Ürünü seçin, araç bilgilerinizi ekleyin ve WhatsApp üzerinden görüşmeye başlayın."/><section className="cz-products-section"><div className="container">{shop.enabled?<ProductCatalog/>:<p>Ürün seçenekleri hazırlanıyor.</p>}</div></section></>}
