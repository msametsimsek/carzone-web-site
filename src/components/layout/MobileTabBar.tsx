import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { services } from "../../data/services";
import { navigation } from "../../data/content";
import { shop } from "../../data/products.js";
import { toolLinks } from "../simulators/model";
import DirectionIcon from "../ui/DirectionIcon";

// CARZONE_MOBILE_QUICK_MENU_V2
const tabs = [
  { to: "/", label: "Ana Sayfa", icon: "M3 10l9-7 9 7v10H15v-7H9v7H3Z" },
  {
    to: "/urunler",
    label: "Ürünler",
    icon: "M4 7h16v14H4ZM4 7l3-4h10l3 4M9 7v5h6V7",
  },
  {
    to: "/teklif",
    label: "Teklif",
    icon: "M7 3h10v18H7ZM10 8h4M10 12h4M10 16h2",
  },
  {
    to: "/iletisim",
    label: "İletişim",
    icon: "M21 11a8 8 0 0 1-8 8H6l-4 3 1-6a8 8 0 1 1 18-5Z",
  },
];
const categories = [
  { id: "services", label: "Hizmetler" },
  { id: "tools", label: "Araçlar" },
  { id: "pages", label: "Diğer" },
] as const;
type Category = (typeof categories)[number]["id"];

function Icon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} />
    </svg>
  );
}

export default function MobileTabBar() {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<Category>("services");
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const panelBody = useRef<HTMLDivElement>(null);
  const categoryButtons = useRef<Array<HTMLButtonElement | null>>([]);
  const unlock = useRef<(() => void) | null>(null);
  const returnFocus = useRef(true);
  const id = useId();
  const location = useLocation();
  const navigate = useNavigate();
  const otherActive = !tabs.some((tab) =>
    tab.to === "/"
      ? location.pathname === "/"
      : location.pathname === tab.to ||
        location.pathname.startsWith(tab.to + "/"),
  );
  const pages = [
    ...navigation.filter(([to]) => to === "/uygulamalar"),
    ["/hakkimizda", "Hakkımızda"],
    ["/rehber", "Rehber"],
  ];
  const whatsapp = /^\d{10,15}$/.test(shop.whatsappNumber)
    ? "https://wa.me/" + shop.whatsappNumber
    : "";

  function release() {
    unlock.current?.();
    unlock.current = null;
  }
  function close(focus = true) {
    returnFocus.current = focus;
    if (dialog.current?.open) dialog.current.close();
    else release();
  }
  function show() {
    const node = dialog.current;
    if (!node || node.open || document.querySelector("dialog[open]")) return;
    if (typeof node.showModal !== "function") {
      navigate("/araclar");
      return;
    }
    setCategory(
      location.pathname.startsWith("/araclar")
        ? "tools"
        : location.pathname.startsWith("/hizmetler")
          ? "services"
          : otherActive
            ? "pages"
            : "services",
    );
    returnFocus.current = true;
    node.showModal();
    setOpen(true);
    heading.current?.focus({ preventScroll: true });
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    unlock.current = () => {
      document.body.style.overflow = overflow;
    };
  }
  function changeTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % categories.length
        : event.key === "ArrowLeft"
          ? (index + categories.length - 1) % categories.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? categories.length - 1
              : null;
    if (next === null) return;
    event.preventDefault();
    setCategory(categories[next].id);
    categoryButtons.current[next]?.focus();
  }
  useEffect(() => {
    close(false);
  }, [location.pathname, location.search, location.hash]);
  useEffect(() => {
    const media = window.matchMedia("(min-width:768px)");
    const resize = () => {
      if (media.matches) close(false);
    };
    media.addEventListener("change", resize);
    return () => {
      media.removeEventListener("change", resize);
      release();
    };
  }, []);
  useEffect(() => {
    if (panelBody.current) panelBody.current.scrollTop = 0;
  }, [category]);
  const choose = () => close(false);

  return (
    <>
      <nav className="mobile-tabbar cz-mobile-dock" aria-label="Mobil alt menü">
        {tabs.slice(0, 2).map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.to === "/"}
            className={({ isActive }) =>
              "mobile-tab" + (isActive && !open ? " is-active" : "")
            }
          >
            <Icon path={tab.icon} />
            <span>{tab.label}</span>
          </NavLink>
        ))}
        <button
          ref={trigger}
          type="button"
          className={
            "mobile-tab cz-quick-trigger" +
            (open || otherActive ? " is-active" : "")
          }
          onClick={show}
          aria-label="Hızlı menüyü aç"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={id + "-sheet"}
        >
          <Icon path="M4 6h16M4 12h16M4 18h16" />
          <span>Menü</span>
        </button>
        {tabs.slice(2).map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              "mobile-tab" + (isActive && !open ? " is-active" : "")
            }
          >
            <Icon path={tab.icon} />
            <span>{tab.label}</span>
          </NavLink>
        ))}
      </nav>

      <dialog
        ref={dialog}
        id={id + "-sheet"}
        className="cz-mobile-sheet"
        aria-labelledby={id + "-title"}
        onCancel={() => {
          returnFocus.current = true;
        }}
        onClose={() => {
          setOpen(false);
          release();
          if (returnFocus.current)
            trigger.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const box = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < box.left ||
            event.clientX > box.right ||
            event.clientY < box.top ||
            event.clientY > box.bottom
          )
            close();
        }}
      >
        <div className="cz-sheet-handle" aria-hidden="true" />
        <header className="cz-sheet-heading">
          <div>
            <p>CARZONE</p>
            <h2 ref={heading} tabIndex={-1} id={id + "-title"}>
              Keşfedin
            </h2>
          </div>
          <button
            type="button"
            onClick={() => close()}
            aria-label="Hızlı menüyü kapat"
          >
            <Icon path="M6 6l12 12M18 6L6 18" />
          </button>
        </header>
        <div
          className="cz-menu-categories"
          role="tablist"
          aria-label="Menü kategorisi"
        >
          {categories.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              ref={(node) => {
                categoryButtons.current[index] = node;
              }}
              id={id + "-tab-" + item.id}
              aria-selected={category === item.id}
              aria-controls={id + "-panel-" + item.id}
              tabIndex={category === item.id ? 0 : -1}
              onClick={() => setCategory(item.id)}
              onKeyDown={(event) => changeTab(event, index)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div ref={panelBody} className="cz-sheet-body">
          <div
            role="tabpanel"
            id={id + "-panel-services"}
            aria-labelledby={id + "-tab-services"}
            hidden={category !== "services"}
            tabIndex={0}
          >
            <nav className="cz-menu-list" aria-label="Mobil hizmetler">
              {services.map((service) => (
                <NavLink
                  key={service.id}
                  to={"/hizmetler/" + service.id}
                  onClick={choose}
                  className={({ isActive }) => (isActive ? "is-current" : "")}
                >
                  <span>{service.name}</span>
                  <DirectionIcon direction="chevron" />
                </NavLink>
              ))}
            </nav>
            <Link className="cz-menu-all" to="/hizmetler" onClick={choose}>
              Tüm hizmetleri incele
              <DirectionIcon />
            </Link>
          </div>
          <div
            role="tabpanel"
            id={id + "-panel-tools"}
            aria-labelledby={id + "-tab-tools"}
            hidden={category !== "tools"}
            tabIndex={0}
          >
            <nav className="cz-menu-list" aria-label="Mobil simülatörler">
              {toolLinks.map((tool) => (
                <NavLink
                  key={tool.to}
                  to={tool.to}
                  onClick={choose}
                  className={({ isActive }) => (isActive ? "is-current" : "")}
                >
                  <span>
                    <strong>{tool.title}</strong>
                    <small>{tool.text}</small>
                  </span>
                  <DirectionIcon direction="chevron" />
                </NavLink>
              ))}
            </nav>
            <Link className="cz-menu-all" to="/araclar" onClick={choose}>
              Tüm araçları incele
              <DirectionIcon />
            </Link>
          </div>
          <div
            role="tabpanel"
            id={id + "-panel-pages"}
            aria-labelledby={id + "-tab-pages"}
            hidden={category !== "pages"}
            tabIndex={0}
          >
            <nav className="cz-menu-list" aria-label="Diğer sayfalar">
              {pages.map(([to, label]) => (
                <NavLink
                  key={to}
                  to={to}
                  end
                  onClick={choose}
                  className={({ isActive }) => (isActive ? "is-current" : "")}
                >
                  <span>{label}</span>
                  <DirectionIcon direction="chevron" />
                </NavLink>
              ))}
            </nav>
          </div>
          {whatsapp && (
            <a
              className="cz-sheet-whatsapp"
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={choose}
            >
              WhatsApp üzerinden ulaşın
              <DirectionIcon direction="external" />
            </a>
          )}
        </div>
      </dialog>
    </>
  );
}
