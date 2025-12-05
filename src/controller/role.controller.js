const trycatchWrapper = require('../utils/trycatchWrapper')
const RoleService = require('../service/role.service')

class RoleController {
  async create(ctx, next) {
    const { name, intro, menuList } = ctx.request.body
    console.log(name, intro, menuList)
    const result = await RoleService.create(name, intro, menuList)

    ctx.body = {
      message: '创建角色成功',
      data: result
    }
  }

  async remove(ctx, next) {
    const { roleId } = ctx.params
    const result = await RoleService.remove(roleId)

    ctx.body = {
      message: '删除角色成功',
      data: result
    }
  }

  async update(ctx, next) {
    const { roleId } = ctx.params
    const { intro } = ctx.request.body
    const result = await RoleService.update(roleId, intro)

    ctx.body = {
      message: '修改角色成功',
      data: result
    }
  }

  async findUserById(ctx, next) {
    const { roleId } = ctx.params
    const result = await RoleService.findById(roleId)

    ctx.body = {
      message: '查询角色成功',
      data: result
    }
  }

  async getList(ctx, next) {
    const { offset, size } = ctx.request.body
    const result = await RoleService.getList(offset, size)

    ctx.body = {
      message: '查询角色列表成功',
      data: result
    }
  }
}

module.exports = trycatchWrapper(new RoleController())