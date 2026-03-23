// src/constants/index.js
export * from './data';
export * from './portfolioData';
export * from './servicesData';
export * from './testimonialsData';
export * from './navLinks';

// Default export combining all constants
import * as data from './data';
import * as portfolioData from './portfolioData';
import * as servicesData from './servicesData';
import * as testimonialsData from './testimonialsData';
import * as navLinks from './navLinks';

export default {
  ...data,
  ...portfolioData,
  ...servicesData,
  ...testimonialsData,
  ...navLinks
};