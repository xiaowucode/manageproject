const KoaRouter = require('@koa/router')
const { verifyAuth } = require('../middleware/login.middleware')
const RoleController = require('../controller/role.controller')

const roleRouter = new KoaRouter({ prefix: '/role' })

roleRouter.post('/', verifyAuth, RoleController.create)
roleRouter.delete('/:roleId', verifyAuth, RoleController.remove)
roleRouter.patch('/:roleId', verifyAuth, RoleController.update)
roleRouter.get('/:roleId', verifyAuth, RoleController.findUserById)
roleRouter.post('/list', verifyAuth, RoleController.getList)

module.exports = roleRouter