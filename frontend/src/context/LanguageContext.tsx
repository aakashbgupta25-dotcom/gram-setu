import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'mr';

interface Translations {
  [key: string]: {
    en: string;
    mr: string;
  };
}

const translations: Translations = {
  tagline: {
    en: 'From Village to Global Market',
    mr: 'गावातून जागतिक बाजारपेठेकडे',
  },
  exploreMarketplace: {
    en: 'Explore Marketplace',
    mr: 'बाजारपेठ एक्सप्लोर करा',
  },
  joinAsEntrepreneur: {
    en: 'Join as Entrepreneur',
    mr: 'उद्योजक म्हणून सामील व्हा',
  },
  aiBrandingAssistant: {
    en: 'AI Branding Assistant',
    mr: 'एआय ब्रँडिंग सहाय्यक',
  },
  trustVerification: {
    en: 'Trust & Verification',
    mr: 'विश्वास आणि पडताळणी',
  },
  lastMileLogistics: {
    en: 'Last-Mile Logistics',
    mr: 'अंतिम टप्प्यातील लॉजिस्टिक्स',
  },
  verifiedBadge: {
    en: 'Verified Rural Enterprise',
    mr: 'प्रमाणित ग्रामीण उद्योग',
  },
  productsTitle: {
    en: 'Authentic Maharashtra Products',
    mr: 'प्रामाणिक महाराष्ट्रातील उत्पादने',
  },
  cart: {
    en: 'Cart',
    mr: 'कार्ट',
  },
  login: {
    en: 'Login',
    mr: 'लॉगिन',
  },
  logout: {
    en: 'Logout',
    mr: 'लॉगआउट',
  },
  register: {
    en: 'Register',
    mr: 'नोंदणी करा',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
