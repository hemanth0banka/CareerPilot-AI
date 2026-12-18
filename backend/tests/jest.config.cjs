module.exports = {
  rootDir: '..',
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['<rootDir>/tests/**/*.test.js'],
  roots: ['<rootDir>/tests'],
  clearMocks: true,
};
