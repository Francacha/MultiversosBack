import pool from '../config/database.js';

// Obtener todos los tipos de personaje
export const getAllTipos = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT tp.*, u.nombre as nombre_universo
      FROM tipos_personaje tp
      JOIN universos u ON tp.id_universo = u.id_universo
      ORDER BY tp.id_tipo DESC
    `);
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length,
    });
  } catch (error) {
    console.error('Error en getAllTipos:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener tipos de personaje',
    });
  }
};

// Obtener tipos por universo
export const getTiposByUniverso = async (req, res) => {
  try {
    const { id_universo } = req.params;
    const result = await pool.query(
      'SELECT * FROM tipos_personaje WHERE id_universo = $1 ORDER BY nombre',
      [id_universo]
    );
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length,
    });
  } catch (error) {
    console.error('Error en getTiposByUniverso:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener tipos de personaje',
    });
  }
};

// Obtener un tipo por ID
export const getTipoById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT * FROM tipos_personaje WHERE id_tipo = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Tipo de personaje no encontrado',
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error en getTipoById:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener tipo de personaje',
    });
  }
};

// Crear un nuevo tipo de personaje
export const createTipo = async (req, res) => {
  try {
    const { id_universo, nombre, descripcion } = req.body;

    if (!id_universo || !nombre) {
      return res.status(400).json({
        success: false,
        error: 'id_universo y nombre son requeridos',
      });
    }

    // Verificar que el universo exista
    const universoCheck = await pool.query(
      'SELECT * FROM universos WHERE id_universo = $1',
      [id_universo]
    );

    if (universoCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Universo no encontrado',
      });
    }

    const result = await pool.query(
      'INSERT INTO tipos_personaje (id_universo, nombre, descripcion) VALUES ($1, $2, $3) RETURNING *',
      [id_universo, nombre, descripcion || null]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
      message: 'Tipo de personaje creado exitosamente',
    });
  } catch (error) {
    console.error('Error en createTipo:', error);
    res.status(500).json({
      success: false,
      error: 'Error al crear tipo de personaje',
    });
  }
};

// Actualizar un tipo de personaje
export const updateTipo = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;

    const checkResult = await pool.query(
      'SELECT * FROM tipos_personaje WHERE id_tipo = $1',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Tipo de personaje no encontrado',
      });
    }

    const currentData = checkResult.rows[0];
    const updateNombre = nombre !== undefined ? nombre : currentData.nombre;
    const updateDescripcion = descripcion !== undefined ? descripcion : currentData.descripcion;

    const result = await pool.query(
      'UPDATE tipos_personaje SET nombre = $1, descripcion = $2 WHERE id_tipo = $3 RETURNING *',
      [updateNombre, updateDescripcion, id]
    );

    res.json({
      success: true,
      data: result.rows[0],
      message: 'Tipo de personaje actualizado exitosamente',
    });
  } catch (error) {
    console.error('Error en updateTipo:', error);
    res.status(500).json({
      success: false,
      error: 'Error al actualizar tipo de personaje',
    });
  }
};

// Eliminar un tipo de personaje
export const deleteTipo = async (req, res) => {
  try {
    const { id } = req.params;

    const checkResult = await pool.query(
      'SELECT * FROM tipos_personaje WHERE id_tipo = $1',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Tipo de personaje no encontrado',
      });
    }

    await pool.query(
      'DELETE FROM tipos_personaje WHERE id_tipo = $1',
      [id]
    );

    res.json({
      success: true,
      message: 'Tipo de personaje eliminado exitosamente',
    });
  } catch (error) {
    console.error('Error en deleteTipo:', error);
    res.status(500).json({
      success: false,
      error: 'Error al eliminar tipo de personaje',
    });
  }
};
