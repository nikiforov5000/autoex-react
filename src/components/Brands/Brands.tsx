import { useTranslation } from "react-i18next";
import "./Brands.scss";
import { brands as defaultBrands, type Brand } from "../../data/brands";

interface BrandsProps {
  /** Defaults to the list in src/data/brands.ts. */
  items?: readonly Brand[];
}

const BrandLogo = ({ brand }: { brand: Brand }) =>
  brand.logo ? (
    <img src={brand.logo} alt={brand.name} loading="lazy" />
  ) : (
    <span className="brand-wordmark">{brand.name}</span>
  );

const Brands = ({ items = defaultBrands }: BrandsProps) => {
  const { t } = useTranslation();

  if (items.length === 0) return null;

  return (
    <section className="section section-brands" aria-labelledby="brands-title">
      <div className="wrapper">
        <p id="brands-title" className="brands-title">
          {t("brands.title")}
        </p>
        <div className="brands-viewport">
          <ul className="brands-track">
            {items.map((brand) => (
              <li key={brand.id} className="brand">
                <BrandLogo brand={brand} />
              </li>
            ))}
          </ul>
          {/* Second copy only exists for the seamless marquee on phones. */}
          <ul className="brands-track brands-track-clone" aria-hidden="true">
            {items.map((brand) => (
              <li key={brand.id} className="brand">
                <BrandLogo brand={brand} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Brands;
