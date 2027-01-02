require('coffee-script/register');
const path = require('path');
const webpack = require('webpack');
const { WebpackManifestPlugin } = require('webpack-manifest-plugin');
const CopyPlugin = require('copy-webpack-plugin');
const { language, front } = require('../config/app.coffee');
const { teams } = require('../client/code/shared/game.coffee');
const production = process.env.NODE_ENV === 'production';

// SocketStream reads main.js and feature-check.js from both manifests.
function config(legacy) {
  const base =
    front.publicPath.replace(/\/?$/, '/') + (legacy ? 'legacy/' : '');
  const hash = production ? '.[contenthash:12]' : '';
  return {
    name: legacy ? 'legacy' : 'main',
    mode: production ? 'production' : 'development',
    target: legacy ? ['web', 'es5'] : ['web', 'es2018'],
    devtool: production ? false : 'eval-source-map',
    entry: [
      ...(legacy
        ? ['core-js/stable', 'regenerator-runtime/runtime', './src/polyfills']
        : []),
      './src/styles/site.css',
      './src/index.ts',
    ],
    output: {
      library: 'JinrouFront',
      path: path.resolve(
        __dirname,
        '../client/static/front-assets',
        legacy ? 'legacy' : '',
      ),
      publicPath: base,
      chunkFilename: '[name]' + hash + '.bundle.js',
      filename: 'bundle' + hash + '.js',
      crossOriginLoading: 'anonymous',
      clean: legacy ? true : { keep: /^legacy\// },
    },
    resolve: { extensions: ['.tsx', '.ts', '.js', '.json'] },
    module: {
      rules: [
        {
          test: /\.[jt]sx?$/,
          exclude: legacy
            ? /node_modules[\\/](core-js|regenerator-runtime)/
            : /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              cacheDirectory: true,
              presets: [
                [
                  '@babel/preset-env',
                  {
                    targets: legacy ? { ie: '11' } : { esmodules: true },
                    modules: false,
                  },
                ],
                ['@babel/preset-react', { runtime: 'automatic' }],
                '@babel/preset-typescript',
              ],
              plugins: [
                ['@babel/plugin-proposal-decorators', { legacy: true }],
                '@babel/plugin-transform-class-properties',
              ],
            },
          },
        },
        { test: /\.css$/, use: ['style-loader', 'css-loader'] },
        {
          test: /\.webp$/,
          type: 'asset/resource',
          generator: { filename: 'images/[name].[contenthash:12][ext]' },
        },
        {
          test: /\.woff2$/,
          type: 'asset/resource',
          generator: { filename: 'fonts/[name].[contenthash:12][ext]' },
        },
        {
          test: /\.yaml$/,
          type: 'json',
          use: { loader: 'yaml-loader', options: { asJSON: true } },
        },
        {
          test: /\.(pug|jade)$/,
          loader: path.resolve(__dirname, 'build/manual-loader.js'),
        },
      ],
    },
    plugins: [
      new webpack.DefinePlugin({
        EXTERNAL_SYSTEM_LANGUAGE: JSON.stringify(language.value),
        EXTERNAL_ROLE_TEAMS: JSON.stringify(
          Object.fromEntries(
            Object.entries(teams).flatMap(([team, jobs]) =>
              jobs.map((job) => [job, team]),
            ),
          ),
        ),
      }),
      new CopyPlugin({
        patterns: [
          ...['noto-sans-sc', 'roboto-mono'].map((name) => ({
            from: require.resolve(`@fontsource-variable/${name}/LICENSE`),
            to: `fonts/${name}-LICENSE.txt`,
          })),
          {
            from: 'build/feature-check.js',
            to: 'feature-check' + hash + '.js',
          },
        ],
      }),
      new WebpackManifestPlugin({
        map: (file) =>
          /^feature-check[.].*js$/.test(file.name)
            ? { ...file, name: 'feature-check.js' }
            : file,
      }),
    ],
    stats: 'errors-warnings',
  };
}

module.exports =
  process.env.LEGACY === 'only'
    ? config(true)
    : production && front.legacyBuilds && process.env.LEGACY !== 'off'
      ? [config(false), config(true)]
      : config(false);
