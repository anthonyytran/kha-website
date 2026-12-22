import type { SVGProps } from "react";

/** Kha's KL mark. It takes the colour of the text around it. The favicon uses the same path. */
const Monogram = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 61 36" aria-hidden="true" {...props}>
    <path
      transform="translate(9 0) skewX(-14)"
      fill="currentColor"
      d="M0 0H9V13L17 0H27L16 16L27 36H16L10 23L9 25V36H0ZM28 0H37V28H51V36H28Z"
    />
  </svg>
);

export default Monogram;
