import config from './playwright.config.mjs';
export default {...config,testDir:'./scripts',testMatch:'xcard-browser.spec.mjs',outputDir:'test-results/xcard'};
