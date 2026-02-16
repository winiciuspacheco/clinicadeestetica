import { LucideIcon } from 'lucide-react';

export interface Treatment {
  id: number;
  title: string;
  description: string;
  image: string;
  icon?: LucideIcon;
  category: 'facial' | 'corporal';
}

export interface Result {
  id: number;
  title: string;
  category: string;
  description: string;
  recovery: string;
  imageBefore: string;
  imageAfter: string;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
  procedure: string;
}
