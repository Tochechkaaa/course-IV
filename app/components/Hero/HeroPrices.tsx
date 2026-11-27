"use client";

import { PRICE } from "../../content";
import { PROMO_BADGE, PROMO_PRICE, useBlackFriday } from "../../lib/promo";
import styles from "./Hero.module.scss";

// Ціни біля кнопки в першому блоці — лише під час Black Friday (як на лендингу Косметологіки).
export function HeroPrices() {
  const promo = useBlackFriday();

  if (!promo) {
    return null;
  }

  return (
    <p className={styles.prices}>
      <span className={styles.priceNew}>{PROMO_PRICE}</span>
      <s className={styles.priceOld}>{PRICE}</s>
      <span className={styles.badge}>{PROMO_BADGE}</span>
    </p>
  );
}
