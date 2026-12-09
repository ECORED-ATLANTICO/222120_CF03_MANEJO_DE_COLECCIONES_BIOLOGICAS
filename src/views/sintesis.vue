<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5


    .bloque-texto-g.bg-color-01.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/intro/img04.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El componente formativo Métodos para la preservación de especímenes aborda los fundamentos, objetivos y criterios para la preservación de especímenes biológicos, incluyendo su recepción, evaluación, documentación, cuarentena y conservación preventiva. Asimismo, desarrolla la selección de materiales, insumos, medios preservantes y equipos, junto con la preparación de soluciones, compatibilidad fisicoquímica, parametrización y condiciones técnicas de conservación. También comprende los procedimientos de limpieza, acondicionamiento y manipulación de estructuras biológicas, los métodos de preservación según el grupo biológico y las técnicas de montaje, fijación y presentación. Finalmente, integra la organización, ubicación y seguimiento de ejemplares, las medidas de bioseguridad, el manejo de residuos, las buenas prácticas ambientales, la normativa aplicable, las políticas institucionales y los criterios de disponibilidad para su consulta científica.

    .row.justify-content-center
      .col-lg-12.mb-5.bgs.p-4.brad
        figure
          img(src="@/assets/curso/sintesis.svg" alt="La figura presenta la estructura temática del componente formativo Métodos para la preservación de especímenes, organizado en cuatro ejes que integran los procesos técnicos y administrativos necesarios para conservar material biológico. Su contenido establece una secuencia que parte de la planificación y preparación de condiciones adecuadas, continúa con la aplicación de procedimientos especializados y finaliza con la gestión responsable de las colecciones. Esta organización permite comprender cómo se articulan las actividades para proteger la integridad de los ejemplares, mantener su valor científico y facilitar su utilización en investigaciones sobre biodiversidad.")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({}),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
