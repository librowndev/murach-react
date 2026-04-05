export default {
  // Use jsdom for environment to simulate a browser DOM
  testEnvironment: 'jsdom', 
  
  // Set the transform property to use babel-jest for .js and .jsx files
  transform: { '^.+\\.[jt]sx?$': 'babel-jest', },
  
  // Setup file for @testing-library/jest-dom extensions
  setupFilesAfterEnv: ['<rootDir>/setupTests.js'], 
  
  // Tell Jest how to handle module imports (like CSS)
  moduleNameMapper: { '\\.(css|less|scss|sass)$': 'identity-obj-proxy', },
};