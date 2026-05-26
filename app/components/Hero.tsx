import Link from "next/link";
export default function Hero() {
  return (
    <section className="heroSection">
      <div className="heroBadge">
        ⚡ New eCommerce Experience
      </div>

      <h2 className="heroTitle">
        Welcome to <span>Bonik</span>
      </h2>

      <p className="subHeading">
        React • Next.js • TypeScript • MongoDB
      </p>

      <h1 className="mainHeading">
        Modern Shopping Platform
      </h1>

      <p className="description">
        Build scalable online stores with beautiful UI,
        analytics dashboard, payment integration,
        and responsive shopping experience.
      </p>

      <div className="buttonGroup">
  <Link href="/demos">
    <button className="primaryBtn">
      🛒 Start Shopping
    </button>
  </Link>

  <Link href="/features">
    <button className="secondaryBtn">
      📦 Explore Products
    </button>
  </Link>
</div>
    </section>
  );
}