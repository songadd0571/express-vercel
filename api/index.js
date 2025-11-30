// 正确的导出方式（Vercel要求导出函数作为入口）
const express = require('express');
const app = express();
app.get('/', (req, res) => {
  res.send('Express部署到Vercel成功！');
});
// 导出默认函数，适配Vercel的Serverless模式
module.exports.default = (req, res) => {
  app(req, res);
};ts = app; // 必须导出，适配Vercel的Serverless模式