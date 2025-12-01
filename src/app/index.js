const koa = require('koa')
const bodyParser = require('koa-bodyparser')

const app = new koa()

app.use(bodyParser)

module.exports = app