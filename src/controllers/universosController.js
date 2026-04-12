import pool from '../config/database.js';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const normalizeUniversoId = (id) => {
  if (typeof id !== 'string') {
    return null;
  }

  const trimmedId = id.trim();
  if (!trimmedId || !UUID_REGEX.test(trimmedId)) {
    return null;
  }

  return trimmedId;
};

// Obtener todos los universos
export const getAllUniversos = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM universos ORDER BY created_at DESC'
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
    const id = normalizeUniversoId(req.params.id);
    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'El ID debe ser un UUID valido',
      });
    }

    const result = await pool.query(
      'SELECT * FROM universos WHERE id = $1',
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
    const { nombre, imagen, descripcion, categoria } = req.body;

    if (!nombre) {
      return res.status(400).json({
        success: false,
        error: 'El nombre del universo es requerido',
      });
    }

    const result = await pool.query(
      'INSERT INTO universos (nombre, imagen, descripcion, categoria) VALUES ($1, $2, $3, $4) RETURNING *',
      [nombre, imagen || null, descripcion || null, categoria || null]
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
    const id = normalizeUniversoId(req.params.id);
    const { nombre, imagen, descripcion, categoria } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'El ID debe ser un UUID valido',
      });
    }

    // Verificar que el universo exista
    const checkResult = await pool.query(
      'SELECT * FROM universos WHERE id = $1',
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
    const updateCategoria = categoria !== undefined ? categoria : currentData.categoria;

    const result = await pool.query(
      'UPDATE universos SET nombre = $1, imagen = $2, descripcion = $3, categoria = $4 WHERE id = $5 RETURNING *',
      [updateNombre, updateImagen, updateDescripcion, updateCategoria, id]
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
    const id = normalizeUniversoId(req.params.id);

    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'El ID debe ser un UUID valido',
      });
    }

    const checkResult = await pool.query(
      'SELECT * FROM universos WHERE id = $1',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Universo no encontrado',
      });
    }

    await pool.query(
      'DELETE FROM universos WHERE id = $1',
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