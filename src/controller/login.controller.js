const jwt = require('jsonwebtoken')
const { PRIVATE_KEY } = require('../config/screct')
const trycatchWrapper = require('../utils/trycatchWrapper')

class LoginController {
  async sign(ctx, next) {
    const { id, name } = ctx.user

    const token = jwt.sign({ id, name }, PRIVATE_KEY, {
      expiresIn: 24 * 60 * 60,
      algorithm: 'RS256'
    })

    ctx.body = { code: 0, data: { id, name, token } }
  }

  async test(ctx, next) {
    ctx.body = '验证成功'
  }
}

module.exports = trycatchWrapper(new LoginController())