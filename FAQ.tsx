import './FAQ.css';
import { useVar } from 'orbitcode';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items?: FAQItem[];
}

const defaultFAQItems: FAQItem[] = [
  {
    question: 'How do I access my purchases?',
    answer: 'After completing your purchase, you\'ll receive an email with download links. You can also access all your purchases from your account dashboard at any time.'
  },
  {
    question: 'Can I use products for commercial projects?',
    answer: 'Yes! All our products come with a commercial license that allows you to use them in client projects. Check individual product pages for specific licensing terms.'
  },
  {
    question: 'Do you offer refunds?',
    answer: 'We offer a 30-day money-back guarantee on all purchases. If you\'re not satisfied, simply contact our support team for a full refund.'
  },
  {
    question: 'How often do you release updates?',
    answer: 'We release updates regularly, typically monthly. All updates are free for existing customers and include bug fixes, new features, and improvements.'
  },
  {
    question: 'Can I get support if I have questions?',
    answer: 'Absolutely! We offer community support for free users and priority email support for Pro and Lifetime members. Our team typically responds within 24 hours.'
  }
];

function FAQ({ items = defaultFAQItems }: FAQProps) {
  const [openIndex, setOpenIndex] = useVar<number | null>('faqOpenIndex', null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <h2>Frequently Asked Questions</h2>
        <p className="section-subtitle">
          Got questions? We've got answers.
        </p>

        <div className="faq-list">
          {items.map((item, index) => (
            <div
              key={index}
              className={`faq-item ${openIndex === index ? 'open' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => toggleItem(index)}
              >
                <span>{item.question}</span>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </button>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="faq-contact">
          <p>Still have questions?</p>
          <button className="contact-btn">Contact Support</button>
        </div>
      </div>
    </section>
  );
}

// Default export renders component in isolation for preview
export default function FAQPreview() {
  return <FAQ />;
}

export { FAQ };
