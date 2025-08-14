module.exports = {
  plugins: {
    '@unocss/postcss': {
      // Optional
      content: ['**/*.{html,js,ts,jsx,tsx}'],
    },
    'postcss-pxtorem': {
      rootValue: 16, // 基准值，将 1920px 转换为 120rem (1920 / 16)
      propList: ['*'], // 要转换的属性，此处选择转换所有属性的值
      selectorBlackList: [], // 要忽略转换的选择器列表
    },
  },
}
