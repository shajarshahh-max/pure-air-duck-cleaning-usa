import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  SERVICES_CATALOG,
  type GalleryPhotoItem,
  type ServiceId,
  type ServiceOffering,
} from '../data/siteData';

export interface AnnouncementBarConfig {
  enabled: boolean;
  text: string;
  linkText: string;
  linkTo: string;
}

export interface SpecialOfferConfig {
  enabled: boolean;
  isCurrentlyActive: boolean;
  heading: string;
  subheading: string;
  offerTitle: string;
  offerDescription: string;
  discountLabel: string;
  eligibleService: string;
  startDate: string;
  expirationDate: string;
  ctaText: string;
  ctaTo: string;
  frequency: 'once-per-session' | 'once-per-day';
}

export interface SiteConfigData {
  announcementBar: AnnouncementBarConfig;
  specialOffer: SpecialOfferConfig;
  servicePrices: Record<ServiceId, number>;
  customGalleryItems: GalleryPhotoItem[];
}

const DEFAULT_CONFIG: SiteConfigData = {
  announcementBar: {
    enabled: true,
    text: 'Professional Air Duct & HVAC Cleaning Services',
    linkText: 'Explore Services',
    linkTo: '/services',
  },
  specialOffer: {
    enabled: false,
    isCurrentlyActive: false,
    heading: 'EXCLUSIVE CLEANING OFFERS',
    subheading: 'Explore our professional cleaning services and current offers.',
    offerTitle: '',
    offerDescription: '',
    discountLabel: '',
    eligibleService: 'all',
    startDate: '',
    expirationDate: '',
    ctaText: 'Explore Services',
    ctaTo: '/services',
    frequency: 'once-per-session',
  },
  servicePrices: {
    'air-duct-cleaning': 249,
    'dryer-vent-cleaning': 199,
    'chimney-cleaning': 249,
    'hvac-cleaning': 299,
  },
  customGalleryItems: [],
};

interface SiteConfigContextValue {
  config: SiteConfigData;
  services: ServiceOffering[];
  refreshConfig: () => Promise<void>;
}

const SiteConfigContext = createContext<SiteConfigContextValue>({
  config: DEFAULT_CONFIG,
  services: SERVICES_CATALOG,
  refreshConfig: async () => {},
});

export function SiteConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<SiteConfigData>(DEFAULT_CONFIG);

  const refreshConfig = useCallback(async () => {
    try {
      const response = await fetch('/api/site-config');
      if (!response.ok) return;
      const data = await response.json();
      if (data && data.announcementBar && data.specialOffer && data.servicePrices) {
        setConfig({
          announcementBar: data.announcementBar,
          specialOffer: data.specialOffer,
          servicePrices: data.servicePrices,
          customGalleryItems: Array.isArray(data.customGalleryItems)
            ? data.customGalleryItems
            : [],
        });
      }
    } catch {
      // Keep safe defaults if config request fails temporarily
    }
  }, []);

  useEffect(() => {
    void refreshConfig();
  }, [refreshConfig]);

  const services = useMemo<ServiceOffering[]>(
    () =>
      SERVICES_CATALOG.map((svc) => {
        const priceUsd = config.servicePrices[svc.id] ?? svc.priceUsd;
        return {
          ...svc,
          priceUsd,
          priceDisplay: `$${priceUsd}`,
        };
      }),
    [config.servicePrices]
  );

  const contextValue = useMemo<SiteConfigContextValue>(
    () => ({ config, services, refreshConfig }),
    [config, services, refreshConfig]
  );

  return (
    <SiteConfigContext.Provider value={contextValue}>
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig() {
  return useContext(SiteConfigContext);
}
