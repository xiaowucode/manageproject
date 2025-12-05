const KoaRouter = require('@koa/router')
const DepartmentController = require('../controller/department.controller')
const { verifyAuth } = require('../middleware/login.middleware')

const departmentRouter = new KoaRouter({ prefix: '/department' })

departmentRouter.post('/', verifyAuth, DepartmentController.create)
departmentRouter.delete('/:departmentId', verifyAuth, DepartmentController.remove)
departmentRouter.patch('/:departmentId', verifyAuth, DepartmentController.update)
departmentRouter.get('/:departmentId', verifyAuth, DepartmentController.findById)
departmentRouter.post('/list', verifyAuth, DepartmentController.getList)

module.exports = departmentRouter