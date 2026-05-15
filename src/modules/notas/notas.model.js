import pool from '../../config/db.js';

export async function findInscripcionById(
  inscripcionId
) {

  const query = `
    SELECT

      i.id_inscripcion,
      i.estudiante_id,
      i.materia_id,

      m.docente_id

    FROM inscripcion i

    INNER JOIN materia m
      ON i.materia_id = m.id_materia

    WHERE i.id_inscripcion = $1
  `;

  const result =
    await pool.query(query, [inscripcionId]);

  return result.rows[0];

}

export async function updateNotaFinal(
  inscripcionId,
  notaFinal
) {

  const query = `
    UPDATE inscripcion
    SET nota_final = $1
    WHERE id_inscripcion = $2
    RETURNING *
  `;

  const result =
    await pool.query(query, [
      notaFinal,
      inscripcionId
    ]);

  return result.rows[0];

}