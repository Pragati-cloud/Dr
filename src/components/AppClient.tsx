'use client';

import { APIProvider } from '@vis.gl/react-google-maps';
import { MotionConfig } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';
import { PARTNERSHIP_CATEGORIES, type PharmaProduct } from '../data/pharmaData';
import { AboutMission } from './AboutMission';
import { BrochureGallery } from './BrochureGallery';
import { ContactSection } from './ContactSection';
import { DistributionCta } from './DistributionCta';
import { DistributorHighlights } from './DistributorHighlights';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { MapsKeyProvider } from './MapsKeyContext';
import { Navbar } from './Navbar';
import { PartnersAndManufacturing } from './PartnersAndManufacturing';
import { ProductModal } from './ProductModal';
import { ProductPortfolio } from './ProductPortfolio';

interface AppClientProps {
  mapsApiKey: string;
}

function MapsProviderWrapper({
  apiKey,
  children,
}: {
  apiKey: string;
  children: ReactNode;
}) {
  if (!apiKey) {
    return <MapsKeyProvider value={false}>{children}</MapsKeyProvider>;
  }

  return (
    <MapsKeyProvider value={true}>
      <APIProvider
        apiKey={apiKey}
        language="en"
        region="IN"
        libraries={['marker', 'places']}
      >
        {children}
      </APIProvider>
    </MapsKeyProvider>
  );
}

export function AppClient({ mapsApiKey }: AppClientProps) {
  const [selectedProduct, setSelectedProduct] = useState<PharmaProduct | null>(null);
  const [enquiryRole, setEnquiryRole] = useState<string>(PARTNERSHIP_CATEGORIES[0]);
  const [enquiryProduct, setEnquiryProduct] = useState<string>('General Portfolio Enquiry');
  const [quotaExceeded, setQuotaExceeded] = useState<boolean>(false);

  const effectiveMapsKey =
    mapsApiKey || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  useEffect(() => {
    // Register Tier 1 Maps JavaScript API auth/quota listeners on client mount
    (window as Window & { gm_authFailure?: () => void }).gm_authFailure = () => {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    };

    const origConsoleError = console.error;
    console.error = (...args: unknown[]) => {
      origConsoleError.apply(console, args);
      const msg = args.map((arg) => String(arg)).join(' ');
      if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
    };

    const handleQuotaExceeded = () => {
      setQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);

    return () => {
      console.error = origConsoleError;
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePartnerInquiry = () => {
    setEnquiryRole(PARTNERSHIP_CATEGORIES[0]);
    scrollToContact();
  };

  const handleSelectPartnershipType = (role: string) => {
    setEnquiryRole(role);
    scrollToContact();
  };

  const handleEnquireProduct = (productName: string) => {
    setEnquiryProduct(productName);
    setSelectedProduct(null);
    scrollToContact();
  };

  return (
    <MotionConfig reducedMotion="user">
      <MapsProviderWrapper apiKey={effectiveMapsKey}>
        <div className="min-h-screen flex flex-col bg-white text-slate-900">
          {quotaExceeded && (
            <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
              <span>
                Google Maps Platform quota reached. If you are the app owner, visit{' '}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-amber-950 hover:text-amber-800"
                >
                  maps developer site
                </a>{' '}
                for instructions to update your account.
              </span>
            </div>
          )}

          <Navbar onPartnerInquiry={handlePartnerInquiry} />

          <main className="flex-1">
            <Hero
              onSelectProduct={setSelectedProduct}
              onPartnerInquiry={handlePartnerInquiry}
            />
            <AboutMission />
            <DistributorHighlights />
            <ProductPortfolio onSelectProduct={setSelectedProduct} />
            <DistributionCta
              onPartnerInquiry={handlePartnerInquiry}
              onSelectProduct={setSelectedProduct}
            />
            <PartnersAndManufacturing onSelectPartnershipType={handleSelectPartnershipType} />
            <BrochureGallery />
            <ContactSection
              preselectedRole={enquiryRole}
              preselectedProduct={enquiryProduct}
            />
          </main>

          <Footer />

          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onEnquireProduct={handleEnquireProduct}
          />
        </div>
      </MapsProviderWrapper>
    </MotionConfig>
  );
}
