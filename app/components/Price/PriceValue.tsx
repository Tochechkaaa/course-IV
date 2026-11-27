"use client";

import { useEffect, useState } from "react";
import { PRICE } from "../../content";
import styles from "./Price.module.scss";

// Black Friday EstyDerm: 26.11 00:00 – 01.12 00:00 за Києвом (UTC+2), –15%.
// Ціну в кошику/оплаті (товар 13432) підміняє estyderm у тому ж вікні,
// тут лише відображення. Після 01.12 блок сам повертається до звичайної ціни.
const PROMO_START = Date.parse("2026-11-26T00:00:00+02:00");
const PROMO_END = Date.parse("2026-12-01T00:00:00+02:00");
const PROMO_PRICE = "12 750 грн";
const PROMO_BADGE = "–15%";

function isPromoActive(now: number) {
  // ?bf_preview=1 — подивитися акційну ціну поза вікном акції (лише відображення).
  const preview = new URLSearchParams(window.location.search).has("bf_preview");

  return now < PROMO_END && (preview || now >= PROMO_START);
}

export function PriceValue() {
  // Перший рендер завжди звичайний (збігається зі статичним HTML), далі — по годиннику клієнта.
  const [promo, setPromo] = useState(false);

  useEffect(() => {
    const sync = () => setPromo(isPromoActive(Date.now()));

    sync();
    const timer = window.setInterval(sync, 60_000);

    return () => window.clearInterval(timer);
  }, []);

  if (!promo) {
    return <p className={styles.price}>{PRICE}</p>;
  }

  return (
    <>
      <p className={styles.oldRow}>
        <s className={styles.oldPrice}>{PRICE}</s>
        <span className={styles.badge}>{PROMO_BADGE}</span>
      </p>
      <p className={`${styles.price} ${styles.promoPrice}`}>{PROMO_PRICE}</p>
    </>
  );
}
