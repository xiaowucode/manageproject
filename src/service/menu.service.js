const connection = require('../app/database')

class MenuService {
  async create(name, type, url, sort, parentId) {
    const statement = parentId ? `INSERT INTO menu (name, type, url, sort, parent_id) VALUES (?, ?, ?, ?, ?);
` : `INSERT INTO menu (name, type, url, sort) VALUES (?, ?, ?, ?);`
    const [result] = await connection.execute(statement, parentId ? [name, type, url, sort, parentId] : [name, type, url, sort])
    return result
  }

  async remove(menuId) {
    const statement = `DELETE FROM menu WHERE id = ?;`
    const [result] = await connection.execute(statement, [menuId])
    return result
  }

  async update(menuId, name, url) {
    const statementM = `UPDATE menu SET name = ? WHERE id = ?;`
    const statementU = `UPDATE menu SET url = ? WHERE id = ?;`
    let resultM, resultU, result
    if (name) {
      [resultM] = await connection.execute(statementM, [name, menuId])
    }
    if (url) {
      [resultU] = await connection.execute(statementU, [url, menuId])
    }
    result = '修改成功'
    if (!name) {
      result = resultU
    }
    if (!url) {
      result = resultM
    }
    return result
  }

  async findById(menuId) {
    const statement = `SELECT * FROM menu WHERE id = ?;`
    const [result] = await connection.execute(statement, [menuId])
    return result
  }
  
  async getList(offset, size) {
    const statement = `SELECT * FROM menu LIMIT ? OFFSET ?;`
    const [result] = await connection.execute(statement, [size, offset])
    return result
  }
}

module.exports = new MenuService()