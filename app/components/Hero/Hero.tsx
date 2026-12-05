import Image from "next/image";
import { asset } from "../../lib/asset";
import { STATS, YOUTUBE_ID } from "../../content";
import { Button } from "../Button/Button";
import { HeroPrices } from "./HeroPrices";
import { HeroVideo } from "./HeroVideo";
import styles from "./Hero.module.scss";

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <span className={styles.ring} aria-hidden="true" />
      <span className={styles.disc} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <div>
          <p className="eyebrow">EstyDerm · IV Course</p>
          <h1 className={styles.title}>IV-терапія в естетичній та anti-age медицині</h1>
          <p className={styles.lead}>Від біохімічних механізмів до персоналізованих рішень у клінічній практиці</p>
          <div className={styles.buy}>
            <Button>Придбати курс</Button>
            <HeroPrices />
          </div>
        </div>
        <Image className={styles.logo} src={asset("/images/logo-hero.png")} alt="IV Course" width={340} height={317} priority />
        <div className={styles.video}>
          {YOUTUBE_ID ? (
            <HeroVideo id={YOUTUBE_ID} />
          ) : (
            <p className={styles.placeholder}>Тут буде відео з YouTube</p>
          )}
        </div>
        <dl className={styles.stats}>
          {STATS.map((s) => (
            <div key={s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
