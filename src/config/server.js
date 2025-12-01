const dotenv = require('dotenv')

// 根据 NODE_ENV 加载对应的 .env 文件
dotenv.config({ 
  path: `.env.${process.env.NODE_ENV || 'development'}` 
})

module.exports = {
  SERVER_PORT
} = process.env