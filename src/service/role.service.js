const connection = require('../app/database')

class RoleService {
  async create(name, intro, menuList) {
    const statement = `INSERT INTO role (name, intro) VALUES (?, ?);`
    const [result] = await connection.execute(statement, [name, intro])
    console.log(result)
    const roleId = result.insertId
    const VALUES = menuList.map(menuId => {
      return [
        roleId,
        menuId
      ]
    })
    console.log(VALUES)
    const statement_role_menu = `INSERT INTO role_menu (role_id, menu_id) VALUES ?;`
    const [result_role_menu] = await connection.query(statement_role_menu, [VALUES])
    return result
  }

  async remove(roleId) {
    const statement = `DELETE FROM role WHERE id = ?;`
    const [result] = await connection.execute(statement, [roleId])
    return result
  }

  async update(roleId, intro) {
    const statement = `UPDATE role SET intro = ? WHERE id = ?;`
    const [result] = await connection.execute(statement, [intro, roleId])
    return result
  }

  async findById(roleId) {
    const statement = `SELECT 
        r.id id, r.name name, r.intro intro,
        JSON_ARRAYAGG(JSON_OBJECT(
          'id', m.id, 'name', m.name, 'type', m.type, 'url', m.url, 'sort', m.sort, 'parentId', m.parent_id
        )) menuList
      FROM role r
      LEFT JOIN role_menu rm ON rm.role_id = r.id
      LEFT JOIN menu m ON rm.menu_id = m.id
      WHERE r.id = ?
      GROUP BY r.id;`
    const [result] = await connection.execute(statement, [roleId])
    return result
  }
  
  async getList(offset, size) {
    const statement = `SELECT 
        r.id id, r.name name, r.intro intro,
        JSON_ARRAYAGG(JSON_OBJECT(
          'id', m.id, 'name', m.name, 'type', m.type, 'url', m.url, 'sort', m.sort, 'parentId', m.parent_id
        )) menuList
      FROM role r
      LEFT JOIN role_menu rm ON rm.role_id = r.id
      LEFT JOIN menu m ON rm.menu_id = m.id
      GROUP BY r.id
      LIMIT ? OFFSET ?;`
    const [result] = await connection.execute(statement, [size, offset])
    return result
  }
}

module.exports = new RoleService()