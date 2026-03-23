module.exports = {
  testEnvironment: 'node',
  transform: {
    '^.+\\.[tj]sx?$': ['esbuild-jest'],
  },
  testMatch: ['**/?(*.)+(test).[tj]s?(x)'],
};

