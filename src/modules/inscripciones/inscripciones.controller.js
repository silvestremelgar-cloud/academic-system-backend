import {
  createNewInscripcion
} from './inscripciones.service.js';

export async function createInscripcion(
  req,
  res
) {

  try {

    const inscripcion =
      await createNewInscripcion(
        req.body,
        req.user
      );

    res.status(201).json({
      success: true,
      message:
        'Inscripción realizada correctamente',
      data: inscripcion
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message
    });

  }

}