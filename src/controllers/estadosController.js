import pool from '../config/database.js';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const normalizeEstadoId = (id) => {
  if (typeof id !== 'string') {
    return null;
  }

  const trimmedId = id.trim();
  if (!trimmedId || !UUID_REGEX.test(trimmedId)) {
    return null;
  }

  return trimmedId;
};

// Obtener todos los estados
export const getAllEstados = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM estado_personaje ORDER BY nombre'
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
    const id = normalizeEstadoId(req.params.id);
    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'El ID debe ser un UUID valido',
      });
    }

    const result = await pool.query(
      'SELECT * FROM estado_personaje WHERE id = $1',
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
    const { nombre, descripcion, color } = req.body;

    if (!nombre) {
      return res.status(400).json({
        success: false,
        error: 'El nombre del estado es requerido',
      });
    }

    const result = await pool.query(
      'INSERT INTO estado_personaje (nombre, descripcion, color) VALUES ($1, $2, $3) RETURNING *',
      [nombre, descripcion || null, color || null]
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
    const id = normalizeEstadoId(req.params.id);
    const { nombre, descripcion, color } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'El ID debe ser un UUID valido',
      });
    }

    const checkResult = await pool.query(
      'SELECT * FROM estado_personaje WHERE id = $1',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Estado no encontrado',
      });
    }

    const currentData = checkResult.rows[0];
    const updateNombre = nombre !== undefined ? nombre : currentData.nombre;
    const updateDescripcion =
      descripcion !== undefined ? descripcion : currentData.descripcion;
    const updateColor = color !== undefined ? color : currentData.color;

    const result = await pool.query(
      'UPDATE estado_personaje SET nombre = $1, descripcion = $2, color = $3 WHERE id = $4 RETURNING *',
      [updateNombre, updateDescripcion, updateColor, id]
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
    const id = normalizeEstadoId(req.params.id);

    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'El ID debe ser un UUID valido',
      });
    }

    const checkResult = await pool.query(
      'SELECT * FROM estado_personaje WHERE id = $1',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Estado no encontrado',
      });
    }

    await pool.query(
      'DELETE FROM estado_personaje WHERE id = $1',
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