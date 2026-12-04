import React, { useEffect, useRef, useState } from 'react';
import './LatestProducts.css';
import { latestProductIds, getProductById, type Product } from '../data/products';

const latestProductsData: Product[] = latestProductIds
  .map((id) => getProductById(id))
  .filter((product): product is Product => Boolean(product));

interface LatestProductsProps {
  onAddToCart?: (item: { name: string; price: number; image: string }) => void;
  onOpenProductPage?: (productId: string) => void;
}

export const LatestProducts: React.FC<LatestProductsProps> = ({
  onAddToCart,
  onOpenProductPage,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`latest-products-section ${isVisible ? 'is-visible' : ''}`}
      aria-label="Latest Products"
    >
      <div className="latest-products-container">
        {/* Section Header */}
        <div className="latest-section-header">
          <div className="title-wrap">
            <h2 className="latest-section-title">LATEST PRODUCTS</h2>
            <div className="header-accent-line"></div>
          </div>
        </div>

        <div className="latest-content-grid">
          {/* Left Column: Men's Feet Lifestyle Featured Banner */}
          <div className="latest-featured-banner">
            <img
              src="/images/banners/mens_lifestyle_banner.jpg"
              alt="Men's Feet Lifestyle Sneakers Showcase"
              className="featured-banner-img"
              loading="lazy"
            />
          </div>

          {/* Right Column: 5 Vertical Product Items Stacked */}
          <div className="latest-products-list">
            {latestProductsData.map((product, idx) => (
              <div
                key={product.id}
                className="latest-product-row"
                style={{ '--row-index': idx } as React.CSSProperties}
                onClick={() => {
                  if (onOpenProductPage) {
                    onOpenProductPage(product.id);
                  } else {
                    onAddToCart?.({
                      name: `${product.name} - ${product.subtitle}`,
                      price: product.price,
                      image: product.image,
                    });
                  }
                }}
              >
                <div className="latest-product-details">
                  <h3 className="latest-product-title">{product.name}</h3>
                  <p className="latest-product-sub">{product.subtitle}</p>
                  <span className="latest-product-price">${product.price.toFixed(2)}</span>
                </div>

                <div className="latest-product-thumb">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="latest-thumb-img"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestProducts;
