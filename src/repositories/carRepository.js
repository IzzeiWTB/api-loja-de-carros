const { getMySQLPool } = require('../mysql');

// LISTAR TODOS OS CARROS
async function getAllCars() {
    const pool = getMySQLPool();
    const [rows] = await pool.query('SELECT * FROM carros');
    return rows;
}

// BUSCAR CARRO POR ID
async function getCarById(id) {
    const pool = getMySQLPool();
    const [rows] = await pool.query('SELECT * FROM carros WHERE id = ?', [id]);
    return rows[0];
}

// CRIAR CARRO
async function createCar(car) {
    const pool = getMySQLPool();
    const { modelo, marca, ano } = car;
    const [result] = await pool.query(
        'INSERT INTO carros (modelo, marca, ano) VALUES (?, ?, ?)',
        [modelo, marca, ano]
    );
    return { id: result.insertId, ...car };
}

// ATUALIZAR CARRO
async function updateCar(id, car) {
    const pool = getMySQLPool();
    const { modelo, marca, ano } = car;
    const [result] = await pool.query(
        'UPDATE carros SET modelo = ?, marca = ?, ano = ? WHERE id = ?',
        [modelo, marca, ano, id]
    );
    return result.affectedRows > 0;
}

// REMOVER CARRO
async function deleteCar(id) {
    const pool = getMySQLPool();
    const [result] = await pool.query('DELETE FROM carros WHERE id = ?', [id]);
    return result.affectedRows > 0;
}

module.exports = {
    getAllCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar
};