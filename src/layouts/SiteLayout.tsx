// CARZONE_LAYOUT_LOADING_V2
import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
// CARZONE_COMMERCE_V1
import AnnouncementBar from '../components/commerce/AnnouncementBar';
import CampaignPopup from '../components/commerce/CampaignPopup';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import MobileTabBar from '../components/layout/MobileTabBar';
import RouteErrorBoundary from '../components/ui/RouteErrorBoundary';
export default function SiteLayout(){const {pathname}=useLocation();const main=useRef<HTMLElement>(null);const first=useRef(true);useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});if(!first.current)main.current?.focus({preventScroll:true});first.current=false},[pathname]);return <><a className="skip-link" href="#main-content">İçeriğe geç</a><AnnouncementBar/><Header/><main id="main-content" ref={main} tabIndex={-1}><RouteErrorBoundary resetKey={pathname}><Suspense fallback={<div className="cz-page-status" role="status"><p className="cz-page-status-kicker">CARZONE LUXURY GARAGE</p><p>Sayfa hazırlanıyor…</p></div>}><Outlet/></Suspense></RouteErrorBoundary></main><Footer/><MobileTabBar/><CampaignPopup/></>}
