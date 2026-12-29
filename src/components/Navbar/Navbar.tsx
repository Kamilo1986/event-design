
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

const navigationLinks = [
  {
    label: "Nosotros",
    href: "/nosotros",
  },
  {
    label: "Eventos corporativos",
    href: "/eventos-corporativos",
  },
  {
    label: "Experiencias gastronómicas",
    href: "/experiencias-gastronomicas",
  },
  {
    label: "Experiencias de café",
    href: "/experiencias-de-cafe",
  },
  {
    label: "Wedding Design",
    href: "/event-wedding",
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const isRouteActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <Link
          href="/"
          className={styles.brand}
          onClick={closeMenu}
          aria-label="Event Design - Inicio"
        >
          <Image
            src="/logo/logo-event-design.png"
            alt="Logotipo Event Design"
            width={100}
            height={100}
            priority
            className={styles.logo}
          />

          <div className={styles.brandInfo}>
            <span className={styles.brandName}>
              Event Design
            </span>

            <span className={styles.brandSubtitle}>
              Eventos Corporativos & Experiencias
            </span>
          </div>
        </Link>

        <button
          type="button"
          className={styles.menuToggle}
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span className={menuOpen ? styles.barOpen1 : styles.bar} />
          <span className={menuOpen ? styles.barOpen2 : styles.bar} />
          <span className={menuOpen ? styles.barOpen3 : styles.bar} />
        </button>

        <nav
          id="main-navigation"
          className={`${styles.navigation} ${
            menuOpen ? styles.navigationOpen : ""
          }`}
          aria-label="Navegación principal"
        >
          <ul className={styles.navList}>
            {navigationLinks.map((link) => {
              const isActive = isRouteActive(link.href);

              return (
                <li key={link.href} className={styles.navItem}>
                  <Link
                    href={link.href}
                    className={`${styles.navLink} ${
                      isActive ? styles.active : ""
                    }`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/cotizar-evento"
            className={`${styles.quoteButton} ${
              pathname === "/cotizar-evento" ? styles.quoteActive : ""
            }`}
            onClick={closeMenu}
            aria-current={
              pathname === "/cotizar-evento" ? "page" : undefined
            }
          >
            Cotizar evento
          </Link>
        </nav>
      </div>
    </header>
  );
}
