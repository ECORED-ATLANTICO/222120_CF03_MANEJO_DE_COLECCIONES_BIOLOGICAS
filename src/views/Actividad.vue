<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Métodos para la preservación de especímenes',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> verificar la comprensión del aprendiz sobre los fundamentos y criterios de preservación, la recepción y cuarentena, los materiales y equipos, los métodos de preparación según el grupo biológico, las técnicas de montaje y fijación, la bioseguridad y la gestión de colecciones biológicas.',
      barajarPreguntas: true,
      titulo_aprobado: '¡EXCELENTE!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Cuál es el propósito principal de preservar un espécimen biológico?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Aumentar su tamaño para facilitar la observación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Mantener sus características de interés para la identificación y el estudio científico.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Modificar su composición para acelerar su descomposición.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Eliminar la información relacionada con su procedencia.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El aprendiz reconoce que la preservación mantiene las características necesarias para el estudio científico.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 2,
          texto:
            '¿Qué criterio permite determinar si un método es adecuado para un espécimen?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La cantidad de ejemplares almacenados en la colección.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El color del recipiente disponible.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La compatibilidad entre el grupo biológico, el estado del material y el objetivo del estudio.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'La facilidad de trasladar el espécimen sin considerar sus características.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El aprendiz comprende la necesidad de relacionar las características del material con el método y el objetivo de conservación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 3,
          texto:
            '¿Qué procedimiento se realiza durante la recepción de especímenes?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Verificar las condiciones iniciales y la correspondencia con la información de recolección.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Incorporar inmediatamente todos los ejemplares a la colección definitiva.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Sustituir las etiquetas originales sin registrar los cambios.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Aplicar el mismo preservante a todos los grupos biológicos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El aprendiz identifica la recepción como una verificación inicial del material y de su documentación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 4,
          texto:
            '¿Para qué se aplica un protocolo de cuarentena en una colección biológica?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Para mejorar la apariencia externa de los ejemplares.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Para reemplazar el registro de ingreso.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Para acelerar la consulta de los especímenes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Para aislar e inspeccionar materiales y detectar posibles agentes contaminantes o plagas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'El aprendiz reconoce que la cuarentena ayuda a prevenir la propagación de agentes que pueden afectar la colección.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 5,
          texto:
            '¿Cuál es la finalidad del secado o deshidratación como método de preservación?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Incrementar el contenido de agua de los tejidos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Reducir la humedad del espécimen para disminuir el riesgo de deterioro.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Conservar todos los tejidos a temperatura criogénica.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Reemplazar la identificación taxonómica.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El aprendiz identifica que reducir la humedad contribuye a disminuir el deterioro del material biológico.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 6,
          texto:
            '¿Qué método es especialmente apropiado para conservar tejidos destinados a estudios genéticos y moleculares?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Montaje en lámina de herbario.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Almacenamiento a temperatura ambiente sin control.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Congelación bajo condiciones establecidas para el material.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Exposición continua a la iluminación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El aprendiz comprende que la congelación ayuda a conservar tejidos y componentes de interés molecular.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 7,
          texto: '¿Qué caracteriza a la liofilización?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Elimina el agua de muestras previamente congeladas mediante sublimación bajo condiciones controladas.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Sumerge el espécimen en cualquier solución disponible.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Consiste únicamente en prensar y montar hojas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Mantiene el material húmedo a temperatura ambiente.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El aprendiz reconoce la sublimación del agua congelada como fundamento de la liofilización.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 8,
          texto:
            '¿Qué aspecto debe verificarse al preparar una solución preservante?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Únicamente el color del recipiente.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La cantidad de etiquetas disponibles.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La ubicación taxonómica del espécimen.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La concentración, el volumen, la pureza, el pH cuando aplique y la compatibilidad.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'El aprendiz identifica los parámetros que contribuyen a la calidad y seguridad de una solución.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 9,
          texto:
            '¿Por qué es importante comprobar la compatibilidad entre el preservante y el recipiente?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Para que el recipiente cambie la composición del preservante.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Para prevenir filtraciones, degradación del envase o interacciones que afecten la conservación.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Para evitar registrar el tipo de solución utilizada.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Para garantizar que todos los recipientes sean de un mismo tamaño.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El aprendiz comprende que el recipiente debe resistir el medio preservante y mantener condiciones seguras.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 10,
          texto:
            '¿Qué equipo permite conservar muestras biológicas mediante temperaturas criogénicas?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Estufa de secado.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Deshumidificador.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Sistema de criopreservación.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Microscopio estereoscópico.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El aprendiz identifica el sistema de criopreservación como el equipo destinado al almacenamiento a temperaturas criogénicas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 11,
          texto:
            '¿Qué preparación es característica de los especímenes vegetales destinados a un herbario?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Disponer, prensar, secar y montar la muestra conservando estructuras útiles para su identificación.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Fijar el ejemplar con alfileres atravesando sus órganos reproductivos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Almacenar todas las muestras en nitrógeno líquido.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Separar las hojas de la etiqueta y descartar los datos de recolección.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El aprendiz reconoce las etapas habituales de preparación de muestras botánicas para herbario.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 12,
          texto:
            '¿Qué se busca al preparar especímenes entomológicos mediante alfileres o soportes?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Ocultar sus estructuras externas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Aumentar artificialmente el tamaño del ejemplar.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Evitar toda posibilidad de observación taxonómica.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Mantener su posición y conservar las estructuras externas para facilitar su estudio.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'El aprendiz comprende que el posicionamiento y la fijación permiten observar y estudiar las estructuras del insecto.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 13,
          texto:
            '¿Cuál es una consideración importante al preparar tejidos para estudios genéticos y moleculares?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Mezclarlos con muestras de origen desconocido.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Reducir la contaminación y favorecer la integridad del material genético.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Exponerlos a humedad y luz sin control.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Omitir la identificación de cada muestra.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El aprendiz reconoce que prevenir la contaminación es esencial para conservar la utilidad molecular del tejido.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 14,
          texto:
            '¿Qué función cumple la fijación en la preparación de especímenes?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Sustituir la documentación de campo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Eliminar la necesidad de seleccionar un método de preservación.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Contribuir a mantener estructuras del material de acuerdo con el procedimiento y el objetivo de conservación.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Garantizar que cualquier sustancia sea compatible con todos los tejidos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El aprendiz identifica la fijación como parte del procedimiento técnico para conservar estructuras del espécimen.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 15,
          texto:
            '¿Qué material se recomienda para el rotulado de especímenes según el componente formativo?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Papel neutro y tinta de carbón.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Papel térmico y tinta soluble en agua.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Cartulina coloreada y marcador borrable.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Papel periódico y lápiz de cera.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El aprendiz reconoce el uso de papel neutro y tinta de carbón para favorecer la permanencia de la información.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 16,
          texto:
            '¿Qué información aporta el estándar <em>Darwin Core</em> a la gestión de colecciones?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Reemplaza la preservación física de los ejemplares.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Define la temperatura única para todos los congeladores.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Permite eliminar los registros de procedencia.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Estructura y facilita el intercambio de datos asociados a los especímenes y su trazabilidad.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'El aprendiz comprende que <em>Darwin Core</em> apoya la organización y trazabilidad de la información de biodiversidad.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 17,
          texto:
            '¿Qué acción corresponde al seguimiento de especímenes ya incorporados a una colección?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Cambiar su ubicación sin actualizar los registros.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Inspeccionar su estado físico y verificar las condiciones de conservación.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Retirar las etiquetas para facilitar la manipulación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Evitar revisar los equipos de almacenamiento.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El aprendiz identifica la inspección y el control de las condiciones como actividades de seguimiento curatorial.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 18,
          texto:
            '¿Cuál es una práctica adecuada de bioseguridad durante la manipulación de preservantes?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Manipular sustancias sin consultar sus riesgos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Almacenar reactivos en recipientes sin identificación.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Utilizar los elementos de protección y seguir los procedimientos establecidos para cada sustancia.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Combinar sustancias para ahorrar tiempo, sin verificar su reactividad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El aprendiz reconoce la importancia de aplicar medidas de protección y seguir los protocolos de seguridad.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 19,
          texto:
            '¿Qué procedimiento corresponde cuando, durante la recepción, se identifican daños o posibles riesgos de contaminación?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Registrar y comunicar la novedad antes de continuar con el procedimiento.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Ignorar la condición para agilizar el ingreso.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Mezclar el espécimen con los ejemplares ya conservados.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Eliminar la documentación asociada.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El aprendiz comprende que registrar y comunicar las novedades permite controlar los riesgos antes de continuar.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 20,
          texto:
            '¿Qué criterio orienta la disponibilidad de un espécimen para consulta?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La preferencia personal de quien solicita el material.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La antigüedad del recipiente, sin revisar el ejemplar.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La cantidad de espacio libre en el laboratorio.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Su estado de conservación, las restricciones aplicables y las políticas de la colección.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'El aprendiz reconoce que el acceso depende de las condiciones del espécimen y de los criterios institucionales.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
      ],
      mensaje_final_aprobado:
        '¡Excelente! Ha superado la actividad y demuestra sólidos conocimientos sobre el componente formativo.',
      mensaje_final_reprobado:
        'No ha superado la actividad. Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
