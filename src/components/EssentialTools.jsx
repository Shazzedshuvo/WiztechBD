import React from 'react';
import { FaBuilding } from 'react-icons/fa';

// Color palette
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
    boxShadow: '0 6px 15px rgba(0, 0, 0, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '230px',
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
        fontSize: '16px',
      }}>{icon}</div>
      <h3 style={{ fontSize: '24px', margin: 0, fontWeight: '700' }}>{title}</h3>
    </div>
    <p style={{ fontSize: '16px', lineHeight: '1.6', margin: '0 0 25px 0', color: '#4B5563' }}>{description}</p>
    <a href="#learn-more" style={{ color: COLORS.link, textDecoration: 'none', fontWeight: '600' }}>Learn more →</a>
  </div>
);

const EnterpriseCard = () => (
  <div style={{
    background: 'linear-gradient(270deg, #4D5C69 0%, #9C696B 100%)',
    color: '#FFFFFF',
    padding: '35px',
    borderRadius: '12px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '230px',
    position: 'relative',
    overflow: 'hidden',
  }}>
    <h3 style={{
      fontSize: '26px',
      margin: '0 0 10px 0',
      fontWeight: '700',
      background: 'radial-gradient(50% 50% at 50% 50%, #FBFD89 24%, #FFD900 87%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    }}>
      Enterprise plan
    </h3>
    <p style={{ 
      fontSize: '17px', 
      lineHeight: '1.6', 
      margin: '0 0 25px 0', 
      background: 'linear-gradient(90deg, #FBFD89 0%, #FFD900 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    }}>
      Full white-label platform hosted on a dedicated, auto-scaling server. Includes branding freedom, private content protection, and 24/7 service availability.
    </p>
    <a href="#learn-more" style={{ 
      background: 'linear-gradient(90deg, #FBFD89 0%, #FFD900 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      textDecoration: 'none',
      fontWeight: '600',
      fontSize: '16px'
    }}>
      Learn more →
    </a>
    <FaBuilding style={{ position: 'absolute', top: '15px', right: '15px', fontSize: '50px', opacity: 0.5 }} />
  </div>
);

const HeaderSection = () => (
  <div style={{ textAlign: 'center', marginBottom: '80px' }}>
    <span style={{
      textTransform: 'uppercase',
      fontWeight: '700',
      letterSpacing: '2px',
      fontSize: '13px',
      padding: '6px 20px',
      borderRadius: '25px',
      border: `1px solid ${COLORS.link}`,
      display: 'inline-block',
      marginBottom: '15px',
      color: COLORS.link,
    }}>Essential Tools</span>
    <h1 style={{ fontSize: '60px', fontWeight: '900', margin: '10px 0 25px 0', lineHeight: '1.1' }}>
      Essential Tools<br/>Zero Distractions
    </h1>
    <p style={{ fontSize: '19px', maxWidth: '650px', margin: '0 auto', color: '#4B5563' }}>
      Create diverse products on the platform and leverage our powerful tools to drive sales within and beyond GrowHubs.
    </p>
  </div>
);

export const EssentialTools = () => (
  <div style={{
    width: '100%',
    maxWidth: '1440px',
    margin: '0 auto',
    minHeight: '1157px',
    padding: '80px 100px',
    backgroundColor: COLORS.background,
    color: COLORS.heading,
    fontFamily: 'Arial, sans-serif',
  }}>
    <HeaderSection />
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '30px'
    }}>
      {toolCards.slice(0, 6).map((card, idx) => <ToolCard key={idx} {...card} />)}
      <ToolCard {...toolCards[6]} />
      <div style={{ gridColumn: 'span 2' }}><EnterpriseCard /></div>
    </div>
  </div>
);

export default EssentialTools;
