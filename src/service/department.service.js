const connection = require('../app/database')

class DepartmentService {
  async create(name, parentId, leader) {
    const statement = parentId ? `INSERT INTO department (name, parent_id, leader) VALUES (?, ?, ?);` : `INSERT INTO department (name, leader) VALUES (?, ?);`
    const [result] = await connection.execute(statement, parentId ? [name, parentId, leader] : [name, leader])
    return result
  }

  async remove(departmentId) {
    const statement = `DELETE FROM department WHERE id = ?;`
    const [result] = await connection.execute(statement, [departmentId])
    return result
  }

  async update(departmentId, leader, parentId) {
    const statementP = `UPDATE department SET parent_id = ? WHERE id = ?;`
    const statementL = `UPDATE department SET leader = ? WHERE id = ?;`
    let resultP, resultL, result
    if (parentId) {
      [resultP] = await connection.execute(statementP, [parentId, departmentId])
    }
    if (leader) {
      [resultL] = await connection.execute(statementL, [leader, departmentId])
    }
    result = '修改成功'
    if (!parentId) {
      result = resultL
    }
    if (!leader) {
      result = resultP
    }
    return result
  }

  async findById(departmentId) {
    const statement = `SELECT * FROM department WHERE id = ?;`
    const [result] = await connection.execute(statement, [departmentId])
    return result
  }
  
  async getList(offset, size) {
    const statement = `SELECT * FROM department LIMIT ? OFFSET ?;`
    const [result] = await connection.execute(statement, [size, offset])
    return result
  }
}

module.exports = new DepartmentService()