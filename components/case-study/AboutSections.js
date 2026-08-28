import styles from "../CaseStudy.module.css";
import { palette } from "./data";

export function BriefSection() {
  return (
    <section className={styles.brief} id="brief">
      <div className={`${styles.brief__lead} ${styles.reveal}`}>
        <p>
          <em>Mèo Mun</em> là quán cà phê mèo nằm nép trong một con dốc nhỏ ở
          Đà Lạt — nơi chín chú mèo cứu hộ sống cùng khách uống cà phê.
        </p>
      </div>
      <div className={`${styles.brief__body} ${styles.reveal}`}>
        <p>
          “Mun” trong tiếng Việt là màu đen tuyền, cũng là tên người ta hay gọi
          những chú mèo đen. Chủ quán muốn xoá đi định kiến “mèo đen mang xui
          rủi”, nên toàn bộ hệ thống nhận diện được xây quanh hình một chú mèo
          mun ngồi im, đôi mắt sáng như hai ngọn đèn trong sương.
        </p>
        <p>
          Chúng tôi thiết kế một biểu tượng đơn tuyến có thể vẽ lại gần như
          bằng một nét — đủ đơn giản để dập lên cốc giấy, đủ đặc trưng để nhận
          ra từ đầu dốc bên kia. Bảng màu lấy từ sương sớm Đà Lạt, đất đỏ bazan
          và bóng đêm mềm của bộ lông mèo.
        </p>
      </div>
      <dl className={`${styles.facts} ${styles.reveal}`}>
        <div>
          <dt>Địa điểm</dt>
          <dd>Đà Lạt, Việt Nam</dd>
        </div>
        <div>
          <dt>Dịch vụ</dt>
          <dd>Chiến lược thương hiệu, Nhận diện, Bao bì, Không gian</dd>
        </div>
        <div>
          <dt>Lĩnh vực</dt>
          <dd>F&amp;B / Cà phê</dd>
        </div>
        <div>
          <dt>Thị trường</dt>
          <dd>Nội địa</dd>
        </div>
        <div>
          <dt>Năm</dt>
          <dd>2026</dd>
        </div>
      </dl>
    </section>
  );
}

export function PaletteSection() {
  return (
    <section
      className={`${styles.palette} ${styles.reveal}`}
      aria-label="Bảng màu thương hiệu"
    >
      {palette.map(([name, color]) => (
        <div
          className={styles.swatch}
          style={{ "--swatch-color": color }}
          key={name}
        >
          <span>{name}</span>
          <span>{color}</span>
        </div>
      ))}
    </section>
  );
}
