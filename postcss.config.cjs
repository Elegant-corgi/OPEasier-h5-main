module.exports = {
  plugins: {
    autoprefixer: {}, // 自动添加浏览器前缀
    "postcss-px-to-viewport": {
      unitToConvert: "px",
      viewportWidth: 375, // 你的设计稿宽度（比如 iPhone 6/7/8）
      unitPrecision: 6, // 转换后的小数精度
      propList: ["*"], // 需要转换的属性，* 代表所有
      viewportUnit: "vw",
      fontViewportUnit: "vw",
      selectorBlackList: [], // 忽略的样式类名
      minPixelValue: 1, // 小于或等于1px不转换
      mediaQuery: false,
      exclude: [/node_modules/], // 忽略 node_modules 中的样式
    },
  },
};
