"use client";

import { useEffect, useState } from "react";

// Black Friday EstyDerm: 26.11 00:00 – 01.12 00:00 за Києвом (UTC+2), –15%.
// Ціну в кошику/оплаті (товар 13432) підміняє estyderm у тому ж вікні,
// тут лише відображення. Після 01.12 усе саме повертається до звичайної ціни.
const PROMO_START = Date.parse("2026-11-26T00:00:00+02:00");
const PROMO_END = Date.parse("2026-12-01T00:00:00+02:00");

export const PROMO_PRICE = "12 750 грн";
export const PROMO_BADGE = "–15%";

function isPromoActive(now: number) {
  // ?bf_preview=1 — подивитися акційну ціну поза вікном акції (лише відображення).
  const preview = new URLSearchParams(window.location.search).has("bf_preview");

  return now < PROMO_END && (preview || now >= PROMO_START);
}

// Перший рендер завжди «без акції» (збігається зі статичним HTML), далі — по годиннику клієнта.
export function useBlackFriday() {
  const [promo, setPromo] = useState(false);

  useEffect(() => {
    const sync = () => setPromo(isPromoActive(Date.now()));

    sync();
    const timer = window.setInterval(sync, 60_000);

    return () => window.clearInterval(timer);
  }, []);

  return promo;
}
