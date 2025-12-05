const trycatchWrapper = require('../utils/trycatchWrapper')
const MenuService = require('../service/menu.service')

class MenuController {
  async create(ctx, next) {
    const { name, type, url, sort, parentId } = ctx.request.body

    const result = await MenuService.create(name, type, url, sort, parentId)

    ctx.body = {
      message: '创建菜单成功',
      data: result
    }
  }

  async remove(ctx, next) {
    const { menuId } = ctx.params
    const result = await MenuService.remove(menuId)

    ctx.body = {
      message: '删除菜单成功',
      data: result
    }
  }

  async update(ctx, next) {
    const { menuId } = ctx.params
    const { name, url } = ctx.request.body
    const result = await MenuService.update(menuId, name, url)

    ctx.body = {
      message: '修改菜单成功',
      data: result
    }
  }

  async findUserById(ctx, next) {
    const { menuId } = ctx.params
    const result = await MenuService.findById(menuId)

    ctx.body = {
      message: '查询菜单成功',
      data: result
    }
  }

  async getList(ctx, next) {
    const { offset, size } = ctx.request.body
    const result = await MenuService.getList(offset, size)

    ctx.body = {
      message: '查询菜单列表成功',
      data: result
    }
  }
}

module.exports = trycatchWrapper(new MenuController())