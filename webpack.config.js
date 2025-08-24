const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");

module.exports = {
  entry: "./src/main.js",
  output: {
    filename: "bundle.[contenthash].js", // хешування js
    path: path.resolve(__dirname, "dist"),
    assetModuleFilename: "assets/[hash][ext][query]", // для зображень/шрифтів
    clean: true, // очищення dist перед збіркою
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: { presets: ["@babel/preset-env"] },
        },
      },
      {
        test: /\.s?css$/i,
        use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"], // SCSS -> CSS
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        type: "asset/resource", // робота з картинками
      },
      {
        test: /\.(woff2?|ttf|eot|otf)$/i,
        type: "asset/resource", // робота зі шрифтами
        generator: {
          filename: "fonts/[hash][ext]", // зберігає у fonts/
        },
      },
    ],
  },
  plugins: [
    new CleanWebpackPlugin(),
    new HtmlWebpackPlugin({
      template: "./src/index.html",
      minify: { collapseWhitespace: true, removeComments: true },
    }),
    new MiniCssExtractPlugin({
      filename: "styles.[contenthash].css", // хешування css
    }),
  ],
  optimization: {
    splitChunks: {
      chunks: "all", // оптимізація сторонніх бібліотек (vendor)
    },
  },
  devServer: {
    static: "./dist",
    open: true,
    hot: true,
  },
  mode: "development", // development | production
};
