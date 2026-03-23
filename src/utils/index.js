// src/utils/index.js

// Export all animations
export * from './animations';

// Export all helpers
export * from './helpers';

// Export all constants
export * from './constants';

// Default export combining all utilities
import * as animations from './animations';
import * as helpers from './helpers';
import * as constants from './constants';

export default {
  ...animations,
  ...helpers,
  ...constants
};