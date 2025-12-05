const app = require('../app');
const { NAME_IS_REQUIRED, PASSWORD_IS_REQUIRED, REALNAMR_IS_REQUIRED, CELLPHONE_IS_REQUIRED, DEPARTMENTID_IS_REQUIRED, ROLEID_IS_REQUIRED, NAMR_IS_ALREADY_EXISTS, CELLPHONR_IS_ALREADY_EXISTS, NAME_OR_PASSWORD_IS_REQUIRED, NAME_IS_NOT_EXISTS, PASSWORD_IS_INCORRENT, UNAUTHORIZATION, SERVICE_ERROR } = require('../config/error');

app.on('error', (error, ctx) => {
  let code = 0
  let message = ''
  
  switch (error) {
    case NAME_IS_REQUIRED:
      code = -1001
      message = '用户名不能为空!'
      break;
    case PASSWORD_IS_REQUIRED:
      code = -1001
      message = '密码不能为空!'
      break;
    case REALNAMR_IS_REQUIRED:
      code = -1001
      message = '真实姓名不能为空!'
      break;
    case CELLPHONE_IS_REQUIRED:
      code = -1001
      message = '手机号不能为空!'
      break;
    case DEPARTMENTID_IS_REQUIRED:
      code = -1001
      message = '部门不能为空!'
      break;
    case ROLEID_IS_REQUIRED:
      code = -1001
      message = '角色不能为空!'
      break;
    case NAME_OR_PASSWORD_IS_REQUIRED:
      code = -1001
      message = '用户名或者密码不能为空!'
      break;
    case NAMR_IS_ALREADY_EXISTS:
      code = -1002
      message = '用户名已被占用，请输入新的用户名!'
      break;
    case CELLPHONR_IS_ALREADY_EXISTS:
      code = -1002
      message = '电话已被占用，请重新输入电话!'
      break;
    case NAME_IS_NOT_EXISTS:
      code = -1003
      message = '用户名不存在，请重新登录!'
      break;
    case PASSWORD_IS_INCORRENT:
      code = -1004
      message = '密码不正确，请重新登录!'
      break;
    case UNAUTHORIZATION:
      code = -1005
      message = '无效token或者token已过期!'
      break;
    case SERVICE_ERROR:
      code = -2000
      message = '抱歉，暂时未能成功处理您的请求!'
      break;
  }

  ctx.body = { code, message }
})