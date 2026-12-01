function BrandLogo({ size = 34 }) {
  return (
    <span className="d-inline-flex align-items-center gap-2">
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="drsxxRose" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e5b3bc" />
            <stop offset="50%" stopColor="#b76e79" />
            <stop offset="100%" stopColor="#8c4a55" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="20.5" fill="#fffaf7" stroke="url(#drsxxRose)" strokeWidth="2.2" />
        {/* Stylized couture dress silhouette */}
        <path
          d="M19 13.5L21.5 19.5H26.5L29 13.5L26.2 12L24 14.5L21.8 12L19 13.5Z"
          fill="url(#drsxxRose)"
        />
        <path
          d="M21.2 20.5H26.8L33.5 34.5C27.5 36.2 20.5 36.2 14.5 34.5L21.2 20.5Z"
          fill="url(#drsxxRose)"
        />
      </svg>
      <span className="d-flex flex-column lh-1">
        <span
          className="luxury-heading fw-bold"
          style={{ fontSize: "1.18rem", letterSpacing: "0.08em", color: "#1f1b18" }}
        >
          DRSXX
        </span>
        <span
          className="fw-semibold text-rosegold"
          style={{ fontSize: "0.62rem", letterSpacing: "0.26em" }}
        >
          BOUTIQUE
        </span>
      </span>
    </span>
  );
}

export default BrandLogo;
