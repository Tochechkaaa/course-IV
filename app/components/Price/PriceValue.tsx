"use client";

import { PRICE } from "../../content";
import { PROMO_BADGE, PROMO_PRICE, useBlackFriday } from "../../lib/promo";
import styles from "./Price.module.scss";

export function PriceValue() {
  const promo = useBlackFriday();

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
