import { ReactNode } from 'react';

export type PageType = 
  | 'home' 
  | 'services' 
  | 'process' 
  | 'performance' 
  | 'about' 
  | 'contact' 
  | 'live-market'
  | 'disclaimer' 
  | 'terms' 
  | 'privacy' 
  | 'refund';

export interface ServiceData {
  title: string;
  icon: ReactNode;
  desc: string;
  features: string[];
  price: string;
}

export interface TestimonialData {
  id: number;
  name: string;
  role: string;
  text: string;
}

export interface PerformanceData {
  month: string;
  calls: number;
  targets: number;
  sl: number;
  accuracy: string;
}

export interface StepData {
  title: string;
  desc: string;
}

export interface FaqData {
  question: string;
  answer: string;
}