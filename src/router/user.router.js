const KoaRouter = require('@koa/router')
const UserController = require('../controller/user.controller')
const { verifyUser, handlePassword } = require('../middleware/user.middleware')
const { verifyAuth } = require('../middleware/login.middleware')

const userRouter = new KoaRouter({ prefix: '/users' })

userRouter.post('/', verifyUser, handlePassword, UserController.create)
userRouter.delete('/:userId', verifyAuth, UserController.remove)
userRouter.patch('/:userId', verifyAuth, handlePassword, UserController.update)
userRouter.get('/:userId', verifyAuth, UserController.findUserById)
userRouter.post('/list', verifyAuth, UserController.getList)

module.exports = userRouter