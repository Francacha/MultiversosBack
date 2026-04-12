import pool from '../config/database.js';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const normalizePersonajeId = (id) => {
  if (typeof id !== 'string') {
    return null;
  }

  const trimmedId = id.trim();
  if (!trimmedId || !UUID_REGEX.test(trimmedId)) {
    return null;
  }

  return trimmedId;
};

// Obtener todos los personajes
export const getAllPersonajes = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        p.*,
        u.nombre as nombre_universo,
        tp.nombre as nombre_tipo,
        ep.nombre as nombre_estado
      FROM personajes p
      JOIN universos u ON p.universo_id = u.id
      JOIN tipos_personaje tp ON p.tipo_id = tp.id
      JOIN estado_personaje ep ON p.estado_id = ep.id
      ORDER BY p.created_at DESC
    `);
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length,
    });
  } catch (error) {
    console.error('Error en getAllPersonajes:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener personajes',
    });
  }
};

// Obtener personajes por universo
export const getPersonajesByUniverso = async (req, res) => {
  try {
    const universoId = normalizePersonajeId(req.params.id_universo);
    if (!universoId) {
      return res.status(400).json({
        success: false,
        error: 'El ID del universo debe ser un UUID valido',
      });
    }

    const result = await pool.query(`
      SELECT 
        p.*,
        u.nombre as nombre_universo,
        tp.nombre as nombre_tipo,
        ep.nombre as nombre_estado
      FROM personajes p
      JOIN universos u ON p.universo_id = u.id
      JOIN tipos_personaje tp ON p.tipo_id = tp.id
      JOIN estado_personaje ep ON p.estado_id = ep.id
      WHERE p.universo_id = $1
      ORDER BY p.nombre
    `, [universoId]);
    
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length,
    });
  } catch (error) {
    console.error('Error en getPersonajesByUniverso:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener personajes',
    });
  }
};

// Obtener un personaje por ID
export const getPersonajeById = async (req, res) => {
  try {
    const id = normalizePersonajeId(req.params.id);
    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'El ID debe ser un UUID valido',
      });
    }

    const result = await pool.query(`
      SELECT 
        p.*,
        u.nombre as nombre_universo,
        tp.nombre as nombre_tipo,
        ep.nombre as nombre_estado
      FROM personajes p
      JOIN universos u ON p.universo_id = u.id
      JOIN tipos_personaje tp ON p.tipo_id = tp.id
      JOIN estado_personaje ep ON p.estado_id = ep.id
      WHERE p.id = $1
    `, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Personaje no encontrado',
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error en getPersonajeById:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener personaje',
    });
  }
};

// Crear un nuevo personaje
export const createPersonaje = async (req, res) => {
  try {
    const universoId = normalizePersonajeId(
      req.body.universo_id || req.body.id_universo
    );
    const tipoId = normalizePersonajeId(req.body.tipo_id || req.body.id_tipo);
    const estadoId = normalizePersonajeId(
      req.body.estado_id || req.body.id_estado
    );
    const { nombre, imagen, descripcion, nivel } = req.body;

    // Validar campos requeridos
    if (!universoId || !tipoId || !estadoId || !nombre) {
      return res.status(400).json({
        success: false,
        error: 'universo_id, tipo_id, estado_id y nombre son requeridos',
      });
    }

    // Verificar que las referencias existan
    const universoCheck = await pool.query(
      'SELECT * FROM universos WHERE id = $1',
      [universoId]
    );

    if (universoCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Universo no encontrado',
      });
    }

    const tipoCheck = await pool.query(
      'SELECT * FROM tipos_personaje WHERE id = $1',
      [tipoId]
    );

    if (tipoCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Tipo de personaje no encontrado',
      });
    }

    const estadoCheck = await pool.query(
      'SELECT * FROM estado_personaje WHERE id = $1',
      [estadoId]
    );

    if (estadoCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Estado no encontrado',
      });
    }

    const result = await pool.query(`
      INSERT INTO personajes (universo_id, tipo_id, estado_id, nombre, imagen, descripcion, nivel)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `, [universoId, tipoId, estadoId, nombre, imagen || null, descripcion || null, nivel || null]);

    res.status(201).json({
      success: true,
      data: result.rows[0],
      message: 'Personaje creado exitosamente',
    });
  } catch (error) {
    console.error('Error en createPersonaje:', error);
    res.status(500).json({
      success: false,
      error: 'Error al crear personaje',
    });
  }
};

// Actualizar un personaje
export const updatePersonaje = async (req, res) => {
  try {
    const id = normalizePersonajeId(req.params.id);
    const estadoId = req.body.estado_id || req.body.id_estado;
    const tipoId = req.body.tipo_id || req.body.id_tipo;
    const universoId = req.body.universo_id || req.body.id_universo;
    const { nombre, imagen, descripcion, nivel } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'El ID debe ser un UUID valido',
      });
    }

    const checkResult = await pool.query(
      'SELECT * FROM personajes WHERE id = $1',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Personaje no encontrado',
      });
    }

    const currentData = checkResult.rows[0];
    const updateNombre = nombre !== undefined ? nombre : currentData.nombre;
    const updateImagen = imagen !== undefined ? imagen : currentData.imagen;
    const updateDescripcion = descripcion !== undefined ? descripcion : currentData.descripcion;
    const updateNivel = nivel !== undefined ? nivel : currentData.nivel;
    const updateEstado =
      estadoId !== undefined
        ? normalizePersonajeId(estadoId)
        : currentData.estado_id;
    const updateTipo =
      tipoId !== undefined ? normalizePersonajeId(tipoId) : currentData.tipo_id;
    const updateUniverso =
      universoId !== undefined
        ? normalizePersonajeId(universoId)
        : currentData.universo_id;

    if ((estadoId !== undefined && !updateEstado) ||
        (tipoId !== undefined && !updateTipo) ||
        (universoId !== undefined && !updateUniverso)) {
      return res.status(400).json({
        success: false,
        error: 'Los IDs enviados deben ser UUID validos',
      });
    }

    if (estadoId !== undefined) {
      const estadoCheck = await pool.query(
        'SELECT * FROM estado_personaje WHERE id = $1',
        [updateEstado]
      );

      if (estadoCheck.rows.length === 0) {
        return res.status(404).json({
          success: false,
          error: 'Estado no encontrado',
        });
      }
    }

    if (tipoId !== undefined) {
      const tipoCheck = await pool.query(
        'SELECT * FROM tipos_personaje WHERE id = $1',
        [updateTipo]
      );

      if (tipoCheck.rows.length === 0) {
        return res.status(404).json({
          success: false,
          error: 'Tipo de personaje no encontrado',
        });
      }
    }

    if (universoId !== undefined) {
      const universoCheck = await pool.query(
        'SELECT * FROM universos WHERE id = $1',
        [updateUniverso]
      );

      if (universoCheck.rows.length === 0) {
        return res.status(404).json({
          success: false,
          error: 'Universo no encontrado',
        });
      }
    }

    const result = await pool.query(`
      UPDATE personajes 
      SET nombre = $1, imagen = $2, descripcion = $3, nivel = $4, estado_id = $5, tipo_id = $6, universo_id = $7
      WHERE id = $8
      RETURNING *
    `, [updateNombre, updateImagen, updateDescripcion, updateNivel, updateEstado, updateTipo, updateUniverso, id]);

    res.json({
      success: true,
      data: result.rows[0],
      message: 'Personaje actualizado exitosamente',
    });
  } catch (error) {
    console.error('Error en updatePersonaje:', error);
    res.status(500).json({
      success: false,
      error: 'Error al actualizar personaje',
    });
  }
};

// Eliminar un personaje
export const deletePersonaje = async (req, res) => {
  try {
    const id = normalizePersonajeId(req.params.id);

    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'El ID debe ser un UUID valido',
      });
    }

    const checkResult = await pool.query(
      'SELECT * FROM personajes WHERE id = $1',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Personaje no encontrado',
      });
    }

    await pool.query(
      'DELETE FROM personajes WHERE id = $1',
      [id]
    );

    res.json({
      success: true,
      message: 'Personaje eliminado exitosamente',
    });
  } catch (error) {
    console.error('Error en deletePersonaje:', error);
    res.status(500).json({
      success: false,
      error: 'Error al eliminar personaje',
    });
  }
};