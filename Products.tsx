import './Products.css';
import { useVar } from 'orbitcode';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  type: string;
  icon: string;
  color: string;
  featured?: boolean;
}

interface ProductsProps {
  products?: Product[];
}

const defaultProducts: Product[] = [
  {
    id: '1',
    name: 'UI Component Library',
    description: '200+ ready-to-use components for React',
    price: 49,
    type: 'Template',
    icon: '🎨',
    color: '#a855f7',
    featured: true
  },
  {
    id: '2',
    name: 'Advanced React Course',
    description: '40+ hours of in-depth video content',
    price: 99,
    type: 'Course',
    icon: '🎓',
    color: '#3b82f6'
  },
  {
    id: '3',
    name: 'Design System Kit',
    description: 'Complete Figma design system',
    price: 79,
    type: 'Template',
    icon: '📐',
    color: '#ec4899'
  },
  {
    id: '4',
    name: 'SEO Toolkit',
    description: 'Scripts and tools to boost rankings',
    price: 39,
    type: 'Tool',
    icon: '🔍',
    color: '#10b981'
  },
  {
    id: '5',
    name: 'Icon Pack Pro',
    description: '5,000+ customizable SVG icons',
    price: 29,
    type: 'Asset',
    icon: '✨',
    color: '#f59e0b'
  },
  {
    id: '6',
    name: 'Email Templates',
    description: '50 responsive email designs',
    price: 59,
    type: 'Template',
    icon: '📧',
    color: '#64ffda'
  }
];

function ProductCard({ product }: { product: Product }) {
  const [, setSelectedProduct] = useVar<string | null>('selectedDigitalProduct', null);

  return (
    <div
      className={`digital-product-card ${product.featured ? 'featured' : ''}`}
      onClick={() => setSelectedProduct(product.id)}
    >
      {product.featured && <span className="featured-badge">Popular</span>}
      <div className="product-icon" style={{ background: `${product.color}20` }}>
        <span style={{ filter: `drop-shadow(0 0 10px ${product.color})` }}>
          {product.icon}
        </span>
      </div>
      <span className="product-type">{product.type}</span>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="product-footer">
        <span className="product-price">${product.price}</span>
        <button className="buy-btn" style={{ background: product.color }}>
          Buy Now
        </button>
      </div>
    </div>
  );
}

function Products({ products = defaultProducts }: ProductsProps) {
  const [filter, setFilter] = useVar<string>('digitalProductFilter', 'all');

  const types = ['all', ...new Set(products.map(p => p.type))];
  const filteredProducts = filter === 'all'
    ? products
    : products.filter(p => p.type === filter);

  return (
    <section id="products" className="digital-products-section">
      <div className="container">
        <h2>Our Products</h2>
        <p className="section-subtitle">
          High-quality digital products to accelerate your projects
        </p>

        <div className="filter-tabs">
          {types.map((type) => (
            <button
              key={type}
              className={`filter-tab ${filter === type ? 'active' : ''}`}
              onClick={() => setFilter(type)}
            >
              {type === 'all' ? 'All Products' : type}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Default export renders component in isolation for preview
export default function ProductsPreview() {
  return <Products />;
}

export { Products, ProductCard };
