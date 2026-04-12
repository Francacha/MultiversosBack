import pool from '../config/database.js';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const normalizeTipoId = (id) => {
  if (typeof id !== 'string') {
    return null;
  }

  const trimmedId = id.trim();
  if (!trimmedId || !UUID_REGEX.test(trimmedId)) {
    return null;
  }

  return trimmedId;
};

// Obtener todos los tipos de personaje
export const getAllTipos = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT tp.*
      FROM tipos_personaje tp
      ORDER BY tp.nombre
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
    const universoId = normalizeTipoId(req.params.id_universo);
    if (!universoId) {
      return res.status(400).json({
        success: false,
        error: 'El ID del universo debe ser un UUID valido',
      });
    }

    const result = await pool.query(
      `SELECT DISTINCT tp.*
       FROM tipos_personaje tp
        JOIN personajes p ON p.tipo_id = tp.id
        WHERE p.universo_id = $1
        ORDER BY tp.nombre`,
        [universoId]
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
      const id = normalizeTipoId(req.params.id);
      if (!id) {
        return res.status(400).json({
          success: false,
          error: 'El ID debe ser un UUID valido',
        });
      }

      const result = await pool.query(
        'SELECT * FROM tipos_personaje WHERE id = $1',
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
      const { nombre, descripcion, icono } = req.body;

      if (!nombre) {
        return res.status(400).json({
          success: false,
          error: 'nombre es requerido',
        });
      }

      const result = await pool.query(
        'INSERT INTO tipos_personaje (nombre, descripcion, icono) VALUES ($1, $2, $3) RETURNING *',
        [nombre, descripcion || null, icono || null]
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
      const id = normalizeTipoId(req.params.id);
      const { nombre, descripcion, icono } = req.body;

      if (!id) {
        return res.status(400).json({
          success: false,
          error: 'El ID debe ser un UUID valido',
        });
      }

      const checkResult = await pool.query(
        'SELECT * FROM tipos_personaje WHERE id = $1',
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
    const updateIcono = icono !== undefined ? icono : currentData.icono;

    const result = await pool.query(
      'UPDATE tipos_personaje SET nombre = $1, descripcion = $2, icono = $3 WHERE id = $4 RETURNING *',
      [updateNombre, updateDescripcion, updateIcono, id]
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
    const id = normalizeTipoId(req.params.id);

    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'El ID debe ser un UUID valido',
      });
    }

    const checkResult = await pool.query(
      'SELECT * FROM tipos_personaje WHERE id = $1',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Tipo de personaje no encontrado',
      });
    }

    await pool.query(
      'DELETE FROM tipos_personaje WHERE id = $1',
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