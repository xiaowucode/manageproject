const { SERVICE_ERROR } = require("../config/error")

const trycatchWrapper = (obj) => {
  const result = {}

  Object.getOwnPropertyNames(Object.getPrototypeOf(obj)).forEach(methodName => {
    const method = obj[methodName]

    if (method === 'constructor' || typeof method !== 'function') {
      return
    }

    result[methodName] = async function (ctx, next) {
      try {
        await method.call(obj, ctx, next)
      } catch (error) {
        console.log('err', error)
        return ctx.app.emit('error', SERVICE_ERROR, ctx)
      }
    }
  })
  return result
}

module.exports = trycatchWrapper