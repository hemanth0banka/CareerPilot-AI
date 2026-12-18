module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/*.test.js'],
  roots: ['<rootDir>/tests'],
  clearMocks: true,
};
