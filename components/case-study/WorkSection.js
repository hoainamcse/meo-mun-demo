import styles from "../CaseStudy.module.css";
import {
  BagArtwork,
  CardArtwork,
  CupArtwork,
  InteriorArtwork,
  MenuArtwork,
  PatternArtwork,
  SignArtwork,
  UniformArtwork,
} from "./BrandArtworks";

function GalleryTile({ children, caption }) {
  return (
    <figure className={`${styles.tile} ${styles.reveal}`}>
      {children}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function WorkSection() {
  return (
    <section className={styles.work} id="work">
      <div className={`${styles.work__head} ${styles.reveal}`}>
        <h2>Ứng dụng</h2>
        <span className={styles.count}>08 hạng mục</span>
      </div>

      <GalleryTile caption="01 — Biển hiệu mặt tiền">
        <SignArtwork />
      </GalleryTile>

      <div className={styles.tileRow}>
        <GalleryTile caption="02 — Ly giấy 12oz">
          <CupArtwork />
        </GalleryTile>
        <GalleryTile caption="03 — Danh thiếp">
          <CardArtwork />
        </GalleryTile>
      </div>

      <GalleryTile caption="04 — Hoạ tiết dấu chân">
        <PatternArtwork />
      </GalleryTile>

      <div className={styles.tileRow}>
        <GalleryTile caption="05 — Túi mang đi">
          <BagArtwork />
        </GalleryTile>
        <GalleryTile caption="06 — Đồng phục">
          <UniformArtwork />
        </GalleryTile>
      </div>

      <GalleryTile caption="07 — Thẻ menu">
        <MenuArtwork />
      </GalleryTile>

      <GalleryTile caption="08 — Không gian & nội thất">
        <InteriorArtwork />
      </GalleryTile>
    </section>
  );
}
