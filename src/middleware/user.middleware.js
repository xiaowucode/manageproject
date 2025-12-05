const { NAME_IS_REQUIRED, PASSWORD_IS_REQUIRED, REALNAMR_IS_REQUIRED, CELLPHONE_IS_REQUIRED, DEPARTMENTID_IS_REQUIRED, ROLEID_IS_REQUIRED, NAMR_IS_ALREADY_EXISTS, CELLPHONR_IS_ALREADY_EXISTS } = require("../config/error")
const UserService = require("../service/user.service")
const md5password = require('../utils/md5-password')

const verifyUser = async (ctx, next) => {
  const { name, realname, password, cellphone, departmentId, roleId } = ctx.request.body

  if (!name) {
    return ctx.app.emit('error', NAME_IS_REQUIRED, ctx)
  }
  if (!password) {
    return ctx.app.emit('error', PASSWORD_IS_REQUIRED, ctx)
  }
  if (!realname) {
    return ctx.app.emit('error', REALNAMR_IS_REQUIRED, ctx)
  }
  if (!cellphone) {
    return ctx.app.emit('error', CELLPHONE_IS_REQUIRED, ctx)
  }
  if (!departmentId) {
    return ctx.app.emit('error', DEPARTMENTID_IS_REQUIRED, ctx)
  }
  if (!roleId) {
    return ctx.app.emit('error', ROLEID_IS_REQUIRED, ctx)
  }

  const resultName = await UserService.findUserByName(name)
  if (resultName.length) {
    return ctx.app.emit('error', NAMR_IS_ALREADY_EXISTS, ctx)
  }

  const resultCellphone = await UserService.findUserByCellphone(name)
  if (resultCellphone.length) {
    return ctx.app.emit('error', CELLPHONR_IS_ALREADY_EXISTS, ctx)
  }

  await next()
}

const handlePassword = async (ctx, next) => {
  const { password } = ctx.request.body
  if (password) {
    ctx.request.body.password = md5password(password)
  }
  await next()
}

module.exports = {
  verifyUser,
  handlePassword
}