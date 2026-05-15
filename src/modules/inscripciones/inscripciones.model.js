import pool from '../../config/db.js';

export async function findActivePeriodo() {

  const query = `
    SELECT *
    FROM periodo_academico
    WHERE activo = true
    LIMIT 1
  `;

  const result = await pool.query(query);

  return result.rows[0];

}

export async function findStudentById(id) {

  const query = `
    SELECT
      u.id_usuario,
      u.nombres,
      u.apellidos,
      u.carrera_id,

      r.nombre AS rol

    FROM usuario u

    INNER JOIN rol r
      ON u.rol_id = r.id_rol

    WHERE u.id_usuario = $1
  `;

  const result = await pool.query(query, [id]);

  return result.rows[0];

}

export async function findMateriaById(id) {

  const query = `
    SELECT *
    FROM materia
    WHERE id_materia = $1
  `;

  const result = await pool.query(query, [id]);

  return result.rows[0];

}

export async function findDuplicateInscripcion(
  estudianteId,
  materiaId,
  periodoId
) {

  const query = `
    SELECT *
    FROM inscripcion
    WHERE estudiante_id = $1
    AND materia_id = $2
    AND periodo_id = $3
  `;

  const result = await pool.query(query, [
    estudianteId,
    materiaId,
    periodoId
  ]);

  return result.rows[0];

}

export async function findPrerrequisitos(
  materiaId
) {

  const query = `
    SELECT
      materia_prerrequisito_id
    FROM prerrequisito
    WHERE materia_id = $1
  `;

  const result = await pool.query(query, [materiaId]);

  return result.rows;

}

export async function validateApprovedPrerrequisito(
  estudianteId,
  materiaId
) {

  const query = `
    SELECT *
    FROM inscripcion
    WHERE estudiante_id = $1
    AND materia_id = $2
    AND nota_final >= 51
  `;

  const result = await pool.query(query, [
    estudianteId,
    materiaId
  ]);

  return result.rows[0];

}

export async function insertInscripcion(
  estudianteId,
  materiaId,
  periodoId
) {

  const query = `
    INSERT INTO inscripcion(
      estudiante_id,
      materia_id,
      periodo_id
    )
    VALUES($1, $2, $3)
    RETURNING *
  `;

  const result = await pool.query(query, [
    estudianteId,
    materiaId,
    periodoId
  ]);

  return result.rows[0];

}