import pool from '../config/database.js';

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
      JOIN universos u ON p.id_universo = u.id_universo
      JOIN tipos_personaje tp ON p.id_tipo = tp.id_tipo
      JOIN estados_personaje ep ON p.id_estado = ep.id_estado
      ORDER BY p.fecha_creacion DESC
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
    const { id_universo } = req.params;
    const result = await pool.query(`
      SELECT 
        p.*,
        u.nombre as nombre_universo,
        tp.nombre as nombre_tipo,
        ep.nombre as nombre_estado
      FROM personajes p
      JOIN universos u ON p.id_universo = u.id_universo
      JOIN tipos_personaje tp ON p.id_tipo = tp.id_tipo
      JOIN estados_personaje ep ON p.id_estado = ep.id_estado
      WHERE p.id_universo = $1
      ORDER BY p.nombre
    `, [id_universo]);
    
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
    const { id } = req.params;
    const result = await pool.query(`
      SELECT 
        p.*,
        u.nombre as nombre_universo,
        tp.nombre as nombre_tipo,
        ep.nombre as nombre_estado
      FROM personajes p
      JOIN universos u ON p.id_universo = u.id_universo
      JOIN tipos_personaje tp ON p.id_tipo = tp.id_tipo
      JOIN estados_personaje ep ON p.id_estado = ep.id_estado
      WHERE p.id_personaje = $1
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
    const { id_universo, id_tipo, id_estado, nombre, imagen, descripcion, nivel, edad, poder } = req.body;

    // Validar campos requeridos
    if (!id_universo || !id_tipo || !id_estado || !nombre) {
      return res.status(400).json({
        success: false,
        error: 'id_universo, id_tipo, id_estado y nombre son requeridos',
      });
    }

    // Verificar que las referencias existan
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

    const tipoCheck = await pool.query(
      'SELECT * FROM tipos_personaje WHERE id_tipo = $1',
      [id_tipo]
    );

    if (tipoCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Tipo de personaje no encontrado',
      });
    }

    const estadoCheck = await pool.query(
      'SELECT * FROM estados_personaje WHERE id_estado = $1',
      [id_estado]
    );

    if (estadoCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Estado no encontrado',
      });
    }

    const result = await pool.query(`
      INSERT INTO personajes (id_universo, id_tipo, id_estado, nombre, imagen, descripcion, nivel, edad, poder)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `, [id_universo, id_tipo, id_estado, nombre, imagen || null, descripcion || null, nivel || null, edad || null, poder || null]);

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
    const { id } = req.params;
    const { nombre, imagen, descripcion, nivel, edad, poder, id_estado } = req.body;

    const checkResult = await pool.query(
      'SELECT * FROM personajes WHERE id_personaje = $1',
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
    const updateEdad = edad !== undefined ? edad : currentData.edad;
    const updatePoder = poder !== undefined ? poder : currentData.poder;
    const updateEstado = id_estado !== undefined ? id_estado : currentData.id_estado;

    // Verificar que el estado exista si se está actualizando
    if (id_estado !== undefined) {
      const estadoCheck = await pool.query(
        'SELECT * FROM estados_personaje WHERE id_estado = $1',
        [id_estado]
      );

      if (estadoCheck.rows.length === 0) {
        return res.status(404).json({
          success: false,
          error: 'Estado no encontrado',
        });
      }
    }

    const result = await pool.query(`
      UPDATE personajes 
      SET nombre = $1, imagen = $2, descripcion = $3, nivel = $4, edad = $5, poder = $6, id_estado = $7
      WHERE id_personaje = $8
      RETURNING *
    `, [updateNombre, updateImagen, updateDescripcion, updateNivel, updateEdad, updatePoder, updateEstado, id]);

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
    const { id } = req.params;

    const checkResult = await pool.query(
      'SELECT * FROM personajes WHERE id_personaje = $1',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Personaje no encontrado',
      });
    }

    await pool.query(
      'DELETE FROM personajes WHERE id_personaje = $1',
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
