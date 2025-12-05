const UserService = require("../service/user.service")
const trycatchWrapper = require('../utils/trycatchWrapper')

class UserController {
  async create(ctx, next) {
    const user = ctx.request.body

    const result = await UserService.create(user)

    ctx.body = {
      message: '创建用户成功',
      data: result
    }
  }

  async remove(ctx, next) {
    const { userId } = ctx.params
    const result = await UserService.remove(userId)

    ctx.body = {
      message: '删除用户成功',
      data: result
    }
  }

  async update(ctx, next) {
    const { userId } = ctx.params
    const { password, cellphone } = ctx.request.body
    const result = await UserService.update(userId, password, cellphone)

    ctx.body = {
      message: '修改用户成功',
      data: result
    }
  }

  async findUserById(ctx, next) {
    const { userId } = ctx.params
    const result = await UserService.findUserById(userId)

    ctx.body = {
      message: '查询用户成功',
      data: result
    }
  }

  async getList(ctx, next) {
    const { offset, size } = ctx.request.body
    const result = await UserService.getList(offset, size)

    ctx.body = {
      message: '查询用户列表成功',
      data: result
    }
  }
}

module.exports = trycatchWrapper(new UserController())