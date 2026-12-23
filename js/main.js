
/* =========================
   GENERAL SETTINGS
========================= */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --purple: #210542;
    --purple-dark: #160027;
    --purple-deep: #10001f;
    --purple-light: #35106a;
    --gold: #f5c51b;
    --gold-light: #ffdc55;
    --white: #ffffff;
}

body {
    font-family: "Poppins", Arial, sans-serif;
    background: #f5f3f8;
    color: var(--white);
}

a {
    color: inherit;
    text-decoration: none;
}

/* =========================
   HEADER
========================= */

.site-header {
    position: relative;
    z-index: 100;
    background: var(--purple-dark);
    box-shadow: 0 5px 22px #14002140;
}

/* =========================
   TOP BAR
========================= */

.topbar {
    min-height: 43px;
    background: var(--purple-deep);
    border-bottom: 1px solid #76529a55;
}

.topbar-inner {
    width: 94%;
    max-width: 1440px;
    min-height: 43px;
    margin: auto;

    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
}

.topbar-promises {
    display: flex;
    align-items: center;
    gap: clamp(10px, 2vw, 28px);
    font-size: 11px;
    font-weight: 500;
}

.topbar-divider {
    width: 1px;
    height: 18px;
    background: #a88bbd;
    opacity: .7;
}

.social-links {
    display: flex;
    align-items: center;
    gap: 16px;
}

.social-links a {
    width: 22px;
    height: 22px;

    display: grid;
    place-items: center;

    font-size: 16px;
    font-weight: 700;
    transition: .2s;
}

.social-links a:hover {
    color: var(--gold);
}

/* =========================
   MAIN HEADER
========================= */

.main-header {
    width: 94%;
    max-width: 1440px;
    min-height: 130px;
    margin: auto;

    display: grid;
    grid-template-columns: minmax(170px, 260px) minmax(220px, 1fr) auto;
    align-items: center;
    gap: clamp(16px, 2.5vw, 38px);
}

/* LOGO */

.brand {
    display: flex;
    align-items: center;
    min-width: 0;
}

.brand-logo {
    display: block;
    width: 100%;
    max-width: 245px;
    height: 118px;
    object-fit: contain;
    object-position: left center;
}

/* =========================
   SEARCH BAR
========================= */

.search-box {
    width: 100%;
    height: 50px;

    display: flex;
    overflow: hidden;

    background: var(--white);
    border: 2px solid #e5d9ef;
    border-radius: 30px;
}

.search-box input {
    flex: 1;
    min-width: 0;

    padding: 0 20px;

    border: none;
    outline: none;

    color: #2c2037;
    font-family: inherit;
    font-size: 13px;
}

.search-box button {
    width: 60px;
    flex: 0 0 60px;

    border: none;

    color: white;
    background: var(--purple-light);

    font-size: 30px;
    cursor: pointer;
}

/* =========================
   ACCOUNT AND CART
========================= */

.header-actions {
    display: flex;
    align-items: center;
    gap: clamp(15px, 2vw, 30px);
    white-space: nowrap;
}

.account-link,
.cart-link {
    display: flex;
    align-items: center;
    gap: 8px;

    font-size: 12px;
    font-weight: 600;
}

.account-icon {
    font-size: 27px;
}

.chevron {
    color: var(--gold);
    font-size: 17px;
}

.cart-link {
    position: relative;
    flex-direction: column;
    gap: 0;
}

.cart-icon {
    font-size: 28px;
}

.cart-count {
    position: absolute;
    top: -7px;
    right: -9px;

    width: 22px;
    height: 22px;

    display: grid;
    place-items: center;

    color: var(--purple-dark);
    background: var(--gold);

    border-radius: 50%;
    font-size: 11px;
    font-weight: 700;
}

.cart-label {
    font-size: 11px;
}

/* =========================
   NAVIGATION BAR
========================= */

.navigation {
    position: relative;

    width: 96%;
    max-width: 1440px;
    min-height: 59px;
    margin: auto;
    padding: 0 15px;

    display: flex;
    align-items: center;
    gap: clamp(14px, 2.5vw, 38px);

    background: linear-gradient(
        100deg,
        #321066,
        #210542 55%,
        #351071
    );

    border-radius: 15px;
    box-shadow: 0 7px 18px #08001255;
}

/* CATEGORY BUTTON */

.category-button {
    min-height: 52px;
    padding: 0 22px;

    flex: 0 0 auto;

    display: flex;
    align-items: center;
    gap: 10px;

    color: #1b1020;
    background: var(--gold);

    border-radius: 13px;

    font-size: 14px;
    font-weight: 700;
}

.category-menu-icon {
    font-size: 20px;
}

.category-chevron {
    font-size: 17px;
}

/* NAV LINKS */

.nav-menu {
    flex: 1;

    display: flex;
    align-items: center;
    justify-content: space-around;
}

.nav-link {
    min-height: 32px;
    padding: 0 clamp(8px, 1.3vw, 20px);

    display: flex;
    align-items: center;
    gap: 8px;

    border-right: 1px solid #bca6d080;

    font-size: 13px;
    font-weight: 500;
    white-space: nowrap;

    transition: .2s;
}

.nav-link:last-child {
    border-right: none;
}

.nav-link span {
    color: var(--gold);
    font-size: 19px;
}

.nav-link:hover,
.nav-link.active {
    color: var(--gold-light);
}

/* =========================
   MOBILE THREE DOT BUTTON
========================= */

.mobile-menu-toggle {
    display: none;

    width: 43px;
    height: 43px;
    margin-left: auto;
    padding: 8px;

    flex: 0 0 auto;

    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;

    border: 1px solid #ffffff45;
    border-radius: 10px;

    background: transparent;
    cursor: pointer;
}

.mobile-menu-toggle span {
    display: block;

    width: 5px;
    height: 5px;

    background: var(--gold);
    border-radius: 50%;
}

/* =========================
   TEMPORARY PAGE CONTENT
========================= */

.page-placeholder {
    min-height: 300px;
    padding: 85px 20px;

    text-align: center;
    color: #21132e;
}

.page-placeholder p {
    margin-bottom: 8px;
    color: #6c4b8b;
    font-weight: 600;
}

.page-placeholder h1 {
    margin-bottom: 10px;

    color: var(--purple);

    font-family: "Playfair Display", Georgia, serif;
    font-size: clamp(32px, 5vw, 48px);
}

.page-placeholder span {
    color: #756b7e;
    font-size: 14px;
}

/* =========================
   TABLET RESPONSIVE
========================= */

@media (max-width: 1050px) {

    .main-header {
        grid-template-columns: minmax(150px, 210px) minmax(180px, 1fr);
        gap: 18px;
        padding: 14px 0;
    }

    .brand-logo {
        max-width: 200px;
        height: 95px;
    }

    .header-actions {
        grid-column: 1 / -1;
        justify-content: flex-end;
    }

    .navigation {
        gap: 12px;
    }

    .nav-link {
        padding: 0 8px;
        font-size: 11px;
    }
}

/* =========================
   MOBILE RESPONSIVE
========================= */

@media (max-width: 700px) {

    /* TOP BAR */

    .topbar-inner {
        justify-content: center;
        min-height: 35px;
    }

    .topbar-promises {
        font-size: 9px;
        gap: 8px;
    }

    .topbar-divider,
    .topbar-promises span:nth-of-type(2),
    .topbar-promises span:nth-of-type(3),
    .social-links {
        display: none;
    }

    /* MAIN HEADER */

    .main-header {
        width: 92%;
        min-height: auto;
        padding: 10px 0 13px;

        grid-template-columns: minmax(0, 1fr) auto;
        gap: 10px;
    }

    .brand-logo {
        width: 100%;
        max-width: 150px;
        height: 75px;
        object-position: left center;
    }

    /* ACCOUNT AND CART */

    .header-actions {
        grid-column: 2;
        grid-row: 1;
        gap: 14px;
    }

    .account-link {
        gap: 3px;
    }

    .account-text {
        display: none;
    }

    .account-icon {
        font-size: 23px;
    }

    .cart-icon {
        font-size: 23px;
    }

    .cart-label {
        display: none;
    }

    .cart-count {
        top: -5px;
        right: -7px;

        width: 18px;
        height: 18px;

        font-size: 10px;
    }

    /* SEARCH */

    .search-box {
        grid-column: 1 / -1;
        grid-row: 2;
        height: 42px;
    }

    .search-box input {
        font-size: 12px;
    }

    .search-box button {
        width: 48px;
        flex-basis: 48px;
        font-size: 26px;
    }

    /* NAVIGATION */

    .navigation {
        width: 92%;
        min-height: 54px;
        padding: 5px 8px;
        gap: 8px;

        border-radius: 12px;
    }

    .category-button {
        min-height: 42px;
        padding: 0 12px;
        gap: 7px;

        border-radius: 9px;
        font-size: 11px;
    }

    .category-menu-icon {
        font-size: 17px;
    }

    /* SHOW THREE DOT BUTTON */

    .mobile-menu-toggle {
        display: flex;
    }

    /* MOBILE DROPDOWN MENU */

    .nav-menu {
        position: absolute;
        top: calc(100% + 8px);
        right: 0;
        z-index: 1000;

        width: min(290px, 92vw);
        padding: 9px;

        display: none;
        flex-direction: column;
        align-items: stretch;

        background: #21063f;
        border: 1px solid #f5c51b55;
        border-radius: 13px;

        box-shadow: 0 12px 30px #10001f70;
    }

    .nav-menu.is-open {
        display: flex;
    }

    .nav-link {
        min-height: 45px;
        padding: 0 13px;

        border-right: none;
        border-bottom: 1px solid #ffffff20;

        font-size: 13px;
    }

    .nav-link:last-child {
        border-bottom: none;
    }

    /* TEMPORARY CONTENT */

    .page-placeholder {
        padding-top: 60px;
    }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        transition-duration: .01ms !important;
        scroll-behavior: auto !important;
    }
}
