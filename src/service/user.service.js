const connection = require('../app/database')

class UserService {

  async create(user) {
    const { name, realname, password, cellphone, departmentId, roleId } = user
    const statement = `INSERT INTO user (name, realname, password, cellphone, departmentId, roleId) VALUES (?, ?, ?, ?, ?, ?);`
    const [result] = await connection.execute(statement, [name, realname, password, cellphone, departmentId, roleId])
    return result
  }

  async findUserByName(name) {
    const statement = `SELECT * FROM user WHERE name = ?;`
    const [result] = await connection.execute(statement, [name])
    return result
  }

  async findUserById(userId) {
    const statement = `SELECT * FROM user WHERE id = ?;`
    const [result] = await connection.execute(statement, [userId])
    return result
  }

  async findUserByCellphone(cellphone) {
    const statement = `SELECT * FROM user WHERE cellphone = ?;`
    const [result] = await connection.execute(statement, [cellphone])
    return result
  }

  async remove(userId) {
    const statement = `DELETE FROM user WHERE id = ?;`
    const [result] = await connection.execute(statement, [userId])
    return result
  }

  async update(userId, password, cellphone) {
    const statementP = `UPDATE user SET password = ? WHERE id = ?;`
    const statementC = `UPDATE user SET cellphone = ? WHERE id = ?;`
    let resultP, resultC, result
    if (password) {
      [resultP] = await connection.execute(statementP, [password, userId])
    }
    if (cellphone) {
      [resultC] = await connection.execute(statementC, [cellphone, userId])
    }
    result = '修改成功'
    if (!password) {
      result = resultC
    }
    if (!cellphone) {
      result = resultP
    }
    return result
  }

  async getList(offset, size) {
    const statement = `SELECT 
        id, name, realname, cellphone, departmentId, roleId
      FROM user LIMIT ? OFFSET ?;`
    const [result] = await connection.execute(statement, [size, offset])
    return result
  }
}

module.exports = new UserService()