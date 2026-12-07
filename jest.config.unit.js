module.exports = {
  displayName: "Unit",
  preset: 'ts-jest',
  testEnvironment: 'node',
  setupFiles: ['./test/unit/setup.ts'],
  globals: {
    'ts-jest': {
        diagnostics: false
    }
  },
  moduleNameMapper: {
    // axios 1.x ships ESM at its package root; jest 24 does not read "exports", so use the CJS build
    '^axios$': '<rootDir>/node_modules/axios/dist/node/axios.cjs'
  },
  testMatch: [
    '**/test/unit/**/*.spec.ts'
  ]
};
