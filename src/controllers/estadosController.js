import pool from '../config/database.js';

// Obtener todos los estados
export const getAllEstados = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM estados_personaje ORDER BY nombre'
    );
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length,
    });
  } catch (error) {
    console.error('Error en getAllEstados:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener estados',
    });
  }
};

// Obtener un estado por ID
export const getEstadoById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT * FROM estados_personaje WHERE id_estado = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Estado no encontrado',
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error en getEstadoById:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener estado',
    });
  }
};

// Crear un nuevo estado
export const createEstado = async (req, res) => {
  try {
    const { nombre } = req.body;

    if (!nombre) {
      return res.status(400).json({
        success: false,
        error: 'El nombre del estado es requerido',
      });
    }

    const result = await pool.query(
      'INSERT INTO estados_personaje (nombre) VALUES ($1) RETURNING *',
      [nombre]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
      message: 'Estado creado exitosamente',
    });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({
        success: false,
        error: 'El estado ya existe',
      });
    }
    console.error('Error en createEstado:', error);
    res.status(500).json({
      success: false,
      error: 'Error al crear estado',
    });
  }
};

// Actualizar un estado
export const updateEstado = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre } = req.body;

    const checkResult = await pool.query(
      'SELECT * FROM estados_personaje WHERE id_estado = $1',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Estado no encontrado',
      });
    }

    if (!nombre) {
      return res.status(400).json({
        success: false,
        error: 'El nombre del estado es requerido',
      });
    }

    const result = await pool.query(
      'UPDATE estados_personaje SET nombre = $1 WHERE id_estado = $2 RETURNING *',
      [nombre, id]
    );

    res.json({
      success: true,
      data: result.rows[0],
      message: 'Estado actualizado exitosamente',
    });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({
        success: false,
        error: 'El estado ya existe',
      });
    }
    console.error('Error en updateEstado:', error);
    res.status(500).json({
      success: false,
      error: 'Error al actualizar estado',
    });
  }
};

// Eliminar un estado
export const deleteEstado = async (req, res) => {
  try {
    const { id } = req.params;

    const checkResult = await pool.query(
      'SELECT * FROM estados_personaje WHERE id_estado = $1',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Estado no encontrado',
      });
    }

    await pool.query(
      'DELETE FROM estados_personaje WHERE id_estado = $1',
      [id]
    );

    res.json({
      success: true,
      message: 'Estado eliminado exitosamente',
    });
  } catch (error) {
    console.error('Error en deleteEstado:', error);
    res.status(500).json({
      success: false,
      error: 'Error al eliminar estado',
    });
  }
};
