import React from 'react';
import { FaBuilding } from 'react-icons/fa';

const COLORS = {
  background: '#FDF6E8',
  heading: '#1E1E1E',
  cardBackground: '#FFFFFF',
  link: '#99736B',
  iconPayments: '#DC5444',
  iconAnalytics: '#6941C6',
  iconNewsletters: '#FCD34D',
  iconPages: '#F59E0B',
  iconContact: '#4B5563',
  iconEmails: '#FCD34D',
  iconCosell: '#EAB308',
};

const toolCards = [
  { title: 'Payments', description: 'Responsibly sourced and eco-friendly fabrics for a better tomorrow.', icon: '💳', accentColor: COLORS.iconPayments },
  { title: 'Analytics', description: 'Understand your growth with smart, built-in analytics.', icon: '📈', accentColor: COLORS.iconAnalytics },
  { title: 'Newsletters', description: 'Build your audience with engaging, branded newsletter.', icon: '📬', accentColor: COLORS.iconNewsletters },
  { title: 'Pages', description: 'Showcase your expertise with a personal profile that sells for you.', icon: '📝', accentColor: COLORS.iconPages },
  { title: 'Contact', description: 'Organize your contacts and turn them into your most valuable asset.', icon: '📇', accentColor: COLORS.iconContact },
  { title: 'Emails', description: 'Showcase your expertise with a personal profile that sells for you.', icon: '📧', accentColor: COLORS.iconEmails },
  { title: 'Co-sell network', description: 'Collaborate with others to sell more without ad spend or extra effort.', icon: '🤝', accentColor: COLORS.iconCosell },
];

const ToolCard = ({ title, description, icon, accentColor }) => (
  <div style={{
    backgroundColor: COLORS.cardBackground,
    padding: '35px',
    borderRadius: '12px',
    boxShadow: '0 6px 15px rgba(0,0,0,0.08)',
    minHeight: '230px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
      <div style={{
        backgroundColor: accentColor,
        width: '28px',
        height: '28px',
        borderRadius: '6px',
        marginRight: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>{icon}</div>
      <h3 style={{ fontSize: '24px', margin: 0, fontWeight: '700' }}>{title}</h3>
    </div>

    <p style={{ fontSize: '16px', color: '#4B5563', marginBottom: '25px' }}>{description}</p>

    <a href="#" style={{ color: COLORS.link, fontWeight: '600', textDecoration: 'none' }}>Learn more →</a>
  </div>
);

const EnterpriseCard = () => (
  <div style={{
    background: 'linear-gradient(270deg, #4D5C69 0%, #9C696B 100%)',
    color: '#FFF',
    padding: '35px',
    borderRadius: '12px',
    minHeight: '230px',
    position: 'relative',
  }}>
    <h3 style={{
      fontSize: '26px',
      marginBottom: '10px',
      background: 'radial-gradient(50% 50%, #FBFD89, #FFD900)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    }}>
      Enterprise plan
    </h3>

    <p style={{
      fontSize: '17px',
      marginBottom: '25px',
      background: 'linear-gradient(90deg, #FBFD89, #FFD900)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    }}>
      Full white-label platform hosted on a dedicated, auto-scaling server.
    </p>

    <a href="#" style={{
      background: 'linear-gradient(90deg, #FBFD89, #FFD900)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      fontWeight: '600',
    }}>
      Learn more →
    </a>

    <FaBuilding style={{ position: 'absolute', right: 15, top: 15, fontSize: 50, opacity: 0.5 }} />
  </div>
);

const HeaderSection = () => (
  <div style={{ textAlign: 'center', marginBottom: '70px' }}>
    <span style={{
      padding: '6px 22px',
      borderRadius: '25px',
      border: `1px solid ${COLORS.link}`,
      color: COLORS.link,
      fontWeight: '600',
      fontSize: '13px',
      letterSpacing: '1px',
    }}>
      Essential Tools
    </span>

    <h1 style={{ fontSize: '60px', fontWeight: '900', marginTop: '20px', lineHeight: '1.1' }}>
      Essential Tools <br /> Zero Distractions
    </h1>

    <p style={{
      fontSize: '19px',
      maxWidth: '650px',
      margin: '20px auto',
      color: '#4B5563',
    }}>
      Create diverse products and leverage our powerful tools.
    </p>
  </div>
);

export const EssentialTools = () => (
  <>
   
    <style>{`
      .tools-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 30px;
      }

      @media (max-width: 1024px) {
        .tools-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 640px) {
        .tools-grid {
          grid-template-columns: 1fr;
        }
      }

      .enterprise-span {
        grid-column: span 2;
      }

      @media (max-width: 640px) {
        .enterprise-span {
          grid-column: span 1;
        }
      }
    `}</style>

    <div style={{
      width: '100%',
      maxWidth: '1440px',
      margin: '0 auto',
      padding: '80px 40px',
      backgroundColor: COLORS.background,
    }}>
      <HeaderSection />

      <div className="tools-grid">
        {toolCards.slice(0, 6).map((item, idx) => (
          <ToolCard key={idx} {...item} />
        ))}

        <ToolCard {...toolCards[6]} />

        <div className="enterprise-span">
          <EnterpriseCard />
        </div>
      </div>
    </div>
  </>
);

export default EssentialTools;
