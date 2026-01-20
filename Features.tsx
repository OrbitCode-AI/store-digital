import './Features.css';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeaturesProps {
  features?: Feature[];
}

const defaultFeatures: Feature[] = [
  {
    icon: '⚡',
    title: 'Instant Download',
    description: 'Get immediate access to your purchases. No waiting, no shipping delays.'
  },
  {
    icon: '🔄',
    title: 'Lifetime Updates',
    description: 'Receive all future updates and improvements at no additional cost.'
  },
  {
    icon: '📚',
    title: 'Documentation',
    description: 'Comprehensive guides and tutorials included with every product.'
  },
  {
    icon: '💬',
    title: 'Priority Support',
    description: 'Get help when you need it with our responsive support team.'
  },
  {
    icon: '💰',
    title: 'Money Back Guarantee',
    description: '30-day refund policy if you\'re not completely satisfied.'
  },
  {
    icon: '🔒',
    title: 'Secure Checkout',
    description: 'Your payment information is encrypted and secure.'
  }
];

function Features({ features = defaultFeatures }: FeaturesProps) {
  return (
    <section id="features" className="digital-features-section">
      <div className="container">
        <h2>Why Choose Us</h2>
        <p className="section-subtitle">
          We're committed to providing the best experience for our customers
        </p>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-item">
              <div className="feature-icon">{feature.icon}</div>
              <div className="feature-content">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Default export renders component in isolation for preview
export default function FeaturesPreview() {
  return <Features />;
}

export { Features };
