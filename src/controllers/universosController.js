import pool from '../config/database.js';

// Obtener todos los universos
export const getAllUniversos = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM universos ORDER BY fecha_creacion DESC'
    );
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length,
    });
  } catch (error) {
    console.error('Error en getAllUniversos:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener universos',
    });
  }
};

// Obtener un universo por ID
export const getUniversoById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT * FROM universos WHERE id_universo = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Universo no encontrado',
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error en getUniversoById:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener universo',
    });
  }
};

// Crear un nuevo universo
export const createUniverso = async (req, res) => {
  try {
    const { nombre, imagen, descripcion, genero } = req.body;

    if (!nombre) {
      return res.status(400).json({
        success: false,
        error: 'El nombre del universo es requerido',
      });
    }

    const result = await pool.query(
      'INSERT INTO universos (nombre, imagen, descripcion, genero) VALUES ($1, $2, $3, $4) RETURNING *',
      [nombre, imagen || null, descripcion || null, genero || null]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
      message: 'Universo creado exitosamente',
    });
  } catch (error) {
    console.error('Error en createUniverso:', error);
    res.status(500).json({
      success: false,
      error: 'Error al crear universo',
    });
  }
};

// Actualizar un universo
export const updateUniverso = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, imagen, descripcion, genero } = req.body;

    // Verificar que el universo exista
    const checkResult = await pool.query(
      'SELECT * FROM universos WHERE id_universo = $1',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Universo no encontrado',
      });
    }

    const currentData = checkResult.rows[0];
    const updateNombre = nombre !== undefined ? nombre : currentData.nombre;
    const updateImagen = imagen !== undefined ? imagen : currentData.imagen;
    const updateDescripcion = descripcion !== undefined ? descripcion : currentData.descripcion;
    const updateGenero = genero !== undefined ? genero : currentData.genero;

    const result = await pool.query(
      'UPDATE universos SET nombre = $1, imagen = $2, descripcion = $3, genero = $4 WHERE id_universo = $5 RETURNING *',
      [updateNombre, updateImagen, updateDescripcion, updateGenero, id]
    );

    res.json({
      success: true,
      data: result.rows[0],
      message: 'Universo actualizado exitosamente',
    });
  } catch (error) {
    console.error('Error en updateUniverso:', error);
    res.status(500).json({
      success: false,
      error: 'Error al actualizar universo',
    });
  }
};

// Eliminar un universo
export const deleteUniverso = async (req, res) => {
  try {
    const { id } = req.params;

    const checkResult = await pool.query(
      'SELECT * FROM universos WHERE id_universo = $1',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Universo no encontrado',
      });
    }

    await pool.query(
      'DELETE FROM universos WHERE id_universo = $1',
      [id]
    );

    res.json({
      success: true,
      message: 'Universo eliminado exitosamente',
    });
  } catch (error) {
    console.error('Error en deleteUniverso:', error);
    res.status(500).json({
      success: false,
      error: 'Error al eliminar universo',
    });
  }
};
