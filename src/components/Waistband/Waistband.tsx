import "./Waistband.css";

interface WaistbandProps {
  children: string;
  size?: "hero" | "page";
}

/** The page's h1, lettered like the waistband on Kha's fight trunks. */
const Waistband = ({ children, size = "page" }: WaistbandProps) => (
  <h1 className={`waistband waistband--${size}`}>
    <span className="waistband__text">{children}</span>
  </h1>
);

export default Waistband;
