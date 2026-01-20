import './Pricing.css';
import { useVar } from 'orbitcode';

interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

interface PricingProps {
  plans?: PricingPlan[];
}

const defaultPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 0,
    period: 'forever',
    description: 'Perfect for trying out our products',
    features: [
      '3 free templates',
      'Community support',
      'Basic documentation',
      'Monthly newsletter'
    ]
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 29,
    period: 'month',
    description: 'Best for professionals and teams',
    features: [
      'All products included',
      'Priority support',
      'Early access to new releases',
      'Commercial license',
      'Team collaboration',
      'Custom requests'
    ],
    highlighted: true
  },
  {
    id: 'lifetime',
    name: 'Lifetime',
    price: 299,
    period: 'one-time',
    description: 'Pay once, use forever',
    features: [
      'Everything in Pro',
      'Lifetime updates',
      'All future products',
      '1-on-1 onboarding call',
      'Source files included'
    ]
  }
];

function Pricing({ plans = defaultPlans }: PricingProps) {
  const [selectedPlan, setSelectedPlan] = useVar<string>('selectedPricingPlan', 'pro');

  return (
    <section id="pricing" className="pricing-section">
      <div className="container">
        <h2>Simple Pricing</h2>
        <p className="section-subtitle">
          Choose the plan that works best for you
        </p>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-card ${plan.highlighted ? 'highlighted' : ''} ${selectedPlan === plan.id ? 'selected' : ''}`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.highlighted && <span className="recommended-badge">Recommended</span>}

              <h3>{plan.name}</h3>
              <div className="price">
                <span className="amount">${plan.price}</span>
                <span className="period">/{plan.period}</span>
              </div>
              <p className="plan-description">{plan.description}</p>

              <ul className="feature-list">
                {plan.features.map((feature, index) => (
                  <li key={index}>
                    <span className="check">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`plan-btn ${plan.highlighted ? 'primary' : ''}`}>
                {plan.price === 0 ? 'Get Started Free' : 'Choose Plan'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Default export renders component in isolation for preview
export default function PricingPreview() {
  return <Pricing />;
}

export { Pricing };
