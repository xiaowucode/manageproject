const app = require('./app')

const { SERVER_PORT } = require('./config/server')

app.listen(SERVER_PORT, () => {
  console.log('manageProject服务启动成功')
})