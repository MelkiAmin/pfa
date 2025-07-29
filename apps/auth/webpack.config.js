const { join } = require('path');

/**
 * @type {import('webpack').Configuration}
 **/
module.exports = {
  target: 'node',
  entry: './src/main.ts',
  output: {
    path: join(__dirname, '../../dist/apps/auth/src'),
    filename: 'main.js',
  },
  resolve: {
    extensions: ['.ts', '.js'],
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        loader: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
};
