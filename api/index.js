const express = require('express');
const app = express();
// 测试接口
app.get('/', (req, res) => {
  res.send('Express部署到Vercel成功！');
});
module.exports = app; // 必须导出，适配Vercel的Serverless模式