import Image from "next/image";
import { asset } from "../../lib/asset";
import { STATS, YOUTUBE_ID } from "../../content";
import { Button } from "../Button/Button";
import { HeroPrices } from "./HeroPrices";
import styles from "./Hero.module.scss";

export function Hero() {
  // YouTube дозволяє автозапуск лише без звуку. Клік по відео відкриває його на YouTube.
  const video = `https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&mute=1&loop=1&playlist=${YOUTUBE_ID}&playsinline=1&rel=0&controls=0&disablekb=1`;
  const watchUrl = `https://youtu.be/${YOUTUBE_ID}`;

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
            <>
              <iframe src={video} title="Відео про курс IV-терапії" allow="autoplay; encrypted-media" tabIndex={-1} />
              <a className={styles.videoLink} href={watchUrl} target="_blank" rel="noopener noreferrer" aria-label="Дивитися відео про курс на YouTube" />
            </>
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
