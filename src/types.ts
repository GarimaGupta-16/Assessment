export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  longDescription: string;
  simulatorType: 'hydroponics' | 'algoviz' | 'spacetime';
}

export interface Blog {
  id: string;
  title: string;
  date: string;
  summary: string;
  content: string;
  image: string;
  readTime: string;
  category: string;
}

export interface Milestone {
  id: string;
  title: string;
  badge: string;
  badgeType: 'gold' | 'silver' | 'bronze';
  description: string;
}

export interface Club {
  id: string;
  title: string;
  role: string;
  icon: string;
  description: string;
}

export interface Certificate {
  id: string;
  title: string;
  category: 'academic' | 'competition' | 'participation';
  image: string;
  date: string;
  issuer: string;
  certId: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
  colorTheme: 'blue' | 'gold';
}
