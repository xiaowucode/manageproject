const DepartmentService = require('../service/department.service')
const trycatchWrapper = require('../utils/trycatchWrapper')

class DepartmentController {
  async create(ctx, next) {
    const { name, parentId, leader } = ctx.request.body
    const result = await DepartmentService.create(name, parentId, leader)

    ctx.body = {
      message: '部门创建成功',
      data: result
    }
  }
  async remove(ctx, next) {
    const { departmentId } = ctx.params
    const result = await DepartmentService.remove(departmentId)

    ctx.body = {
      message: "部门删除成功",
      data: result
    }
  }

  async update(ctx, next) {
    const { departmentId } = ctx.params
    const { leader, parentId } = ctx.request.body
    const result = await DepartmentService.update(departmentId, leader, parentId)

    ctx.body = {
      message: "部门更新成功",
      data: result
    }
  }

  async findById(ctx, next) {
    const { departmentId } = ctx.params
    const result = await DepartmentService.findById(departmentId)

    ctx.body = {
      message: "部门查询成功",
      data: result
    }
  }

  async getList(ctx, next) {
    const { offset, size } = ctx.request.body
    const result = await DepartmentService.getList(offset, size)

    ctx.body = {
      message: "获取部门列表成功",
      data: result
    }
  }
}

module.exports = trycatchWrapper(new DepartmentController())