import { lazy } from 'react';
import { Route, Routes, Navigate, useLocation } from 'react-router';
import SiteLayout from '../layouts/SiteLayout';
import Home from '../pages/HomePage';
const About=lazy(()=>import('../pages/AboutPage'));
const Models=lazy(()=>import('../pages/ModelsPage'));
const ModelDetails=lazy(()=>import('../pages/ModelDetailsPage'));
const Prices=lazy(()=>import('../pages/PricesPage'));
const Featured=lazy(()=>import('../pages/FeaturedPage'));
const Contact=lazy(()=>import('../pages/ContactPage'));
const PpfPackage=lazy(()=>import('../pages/PpfPackagePage'));
const Tools=lazy(()=>import('../pages/ToolsPage'));
const TintSimulator=lazy(()=>import('../pages/TintSimulatorPage'));
const ColorPpf=lazy(()=>import('../pages/ColorPpfPage'));
const VltCalculator=lazy(()=>import('../pages/VltCalculatorPage'));
const Guide=lazy(()=>import('../pages/GuidePage'));
const GuideArticle=lazy(()=>import('../pages/GuidePage').then(m=>({default:m.GuideArticlePage})));
const Products=lazy(()=>import('../pages/ProductsPage'));
const NotFound=lazy(()=>import('../pages/NotFoundPage'));
function PpfRedirect(){const location=useLocation();return <Navigate replace to={'/araclar/ppf-paket-secici'+location.search+location.hash}/>;}
export default function AppRoutes(){return <Routes><Route element={<SiteLayout/>}><Route index element={<Home/>}/><Route path="hakkimizda" element={<About/>}/><Route path="hizmetler" element={<Models/>}/><Route path="hizmetler/:id" element={<ModelDetails/>}/><Route path="araclar" element={<Tools/>}/><Route path="araclar/cam-filmi-simulatoru" element={<TintSimulator/>}/><Route path="araclar/renkli-ppf-konfigurator" element={<ColorPpf/>}/><Route path="araclar/cam-filmi-gecirgenlik-hesaplayici" element={<VltCalculator/>}/><Route path="rehber" element={<Guide/>}/><Route path="rehber/:slug" element={<GuideArticle/>}/><Route path="araclar/ppf-paket-secici" element={<PpfPackage/>}/><Route path="ppf-paket-secici" element={<PpfRedirect/>}/><Route path="urunler" element={<Products/>}/><Route path="teklif" element={<Prices/>}/><Route path="uygulamalar" element={<Featured/>}/><Route path="iletisim" element={<Contact/>}/><Route path="index.html" element={<Navigate replace to="/"/>}/><Route path="price" element={<Navigate replace to="/teklif"/>}/><Route path="blog" element={<Navigate replace to="/uygulamalar"/>}/><Route path="about" element={<Navigate replace to="/hakkimizda"/>}/><Route path="models" element={<Navigate replace to="/hizmetler"/>}/><Route path="prices" element={<Navigate replace to="/teklif"/>}/><Route path="featured" element={<Navigate replace to="/uygulamalar"/>}/><Route path="contact" element={<Navigate replace to="/iletisim"/>}/><Route path="*" element={<NotFound/>}/></Route></Routes>}
