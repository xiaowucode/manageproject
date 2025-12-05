const KoaRouter = require('@koa/router')
const { verifyAuth } = require('../middleware/login.middleware')
const MenuController = require('../controller/menu.controller')

const menuRouter = new KoaRouter({ prefix: '/menu' })

menuRouter.post('/', verifyAuth, MenuController.create)
menuRouter.delete('/:menuId', verifyAuth, MenuController.remove)
menuRouter.patch('/:menuId', verifyAuth, MenuController.update)
menuRouter.get('/:menuId', verifyAuth, MenuController.findUserById)
menuRouter.post('/list', verifyAuth, MenuController.getList)

module.exports = menuRouter