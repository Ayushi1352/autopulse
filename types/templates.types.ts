export interface ThemeFonts {
  primary: string;
  heading: string;
  display: string;
  footer: string;
  quote: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface SocialLink extends LinkItem {
  icon: string;
}
export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  lines: string[];
  url: string;
  topbarText?: string;
}

export interface CompanyData {
  logo: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  logoLight: string;
  logoLightWidth: number;
  logoLightHeight: number;
  contactItems: ContactItem[];
}

export interface FooterData {
  logoUrl: string;
  homeLabel: string;
  description: string;
  navLabel: string;
  linkIds: string[];
  socialLabel: string;
  socialLinks: SocialLink[];
  copyrightText: string;
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  topbarLabel: string;
  navLinks: LinkItem[];
  buttonText: string;
  buttonUrl: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}
export interface HeroData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface AboutTab {
  id: string;
  icon: string;
  label: string;
  contentIcon: string;
  title: string;
  text: string;
}

export interface AboutData {
  id: string;
  label: string;
  title: string;
  description: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  badge: {
    icon: string;
    value: string;
    label: string;
  };
  tabsLabel: string;
  tabs: AboutTab[];
}

export interface ServiceListItem {
  id: string;
  icon: string;
  title: string;
}

export interface ServiceCard {
  id: string;
  icon: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
}

export interface ServicesData {
  id: string;
  label: string;
  title: string;
  description: string;
  listUrl: string;
  listLabel: string;
  items: ServiceListItem[];
  cards: ServiceCard[];
  pageLabel: string;
}

export interface WhyPoint {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface WhyData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  titleEnd: string;
  description: string;
  image: string;
  imageAlt: string;
  points: WhyPoint[];
}

export interface ProcessStep {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface StatItem {
  id: string;
  icon: string;
  value: string;
  label: string;
}

export interface ProcessData {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  steps: ProcessStep[];
  statsLabel: string;
  stats: StatItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  highlight?: string;
  quote: string;
  image: string;
  stars: number;
}

export interface TestimonialsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  titleEnd: string;
  description: string;
  ratingLabel: string;
  previousLabel: string;
  nextLabel: string;
  showLabel: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  image: string;
  imageAlt: string;
  items: FaqItem[];
}

export interface ContactData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface FormField {
  placeholder: string;
  icon: string;
}

export interface BookingData {
  id: string;
  icon: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  fields: {
    name: FormField;
    phone: FormField;
    email: FormField;
    date: FormField;
    service: FormField;
    time: FormField;
    message: FormField;
  };
  serviceOptions: string[];
  timeOptions: string[];
  button: string;
  sending: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

interface Variants<T> {
  variants: Record<string, T>;
}

export interface TemplateComponent {
  key: string;
  component: string;
}

export interface AutoPulseTemplateData {
  common: {
    theme: ThemeData;
    metadata: SiteMetadataData;
    company: CompanyData;
    Footer: FooterData;
  };
  categories: {
    Automotive: {
      sections: {
        Header?: Variants<HeaderData>;
        Hero?: Variants<HeroData>;
        About?: Variants<AboutData>;
        Services?: Variants<ServicesData>;
        Why?: Variants<WhyData>;
        Process?: Variants<ProcessData>;
        Testimonials?: Variants<TestimonialsData>;
        Faq?: Variants<FaqData>;
        Contact?: Variants<ContactData>;
        Booking?: Variants<BookingData>;
      };
      templateComponents: {
        [template: string]: {
          shared: Record<string, string>;
          pages: Record<string, { components: TemplateComponent[] }>;
        };
      };
    };
  };
}
