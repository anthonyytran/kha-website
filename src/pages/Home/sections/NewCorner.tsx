import "./NewCorner.css";
import academy from "../../../assets/photos/northern-boxing-academy.webp";

/** The gym Kha fights out of, shown under its own sign. */
const NewCorner = () => (
  <section className="corner" data-theme="dark">
    <img
      src={academy}
      width={1080}
      height={1440}
      alt="Kha Lu beside the ring under the Northern Boxing Academy sign"
      loading="lazy"
    />
    <div className="corner__text">
      <h2 className="corner__title display">
        <span className="corner__intro">Fighting out of </span>
        <span>Northern </span>
        <span>Boxing Academy</span>
      </h2>
      <p>Melbourne, Australia</p>
    </div>
  </section>
);

export default NewCorner;
