<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción

    .container
      .row.mb-lg-5.mb-5.justify-content-center.align-items-center.bg-color-0
        .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-2.p-0
          figure
            img(src="@/assets/curso/intro/img01.png", data-aos="zoom-in").mx-auto
        .col-lg-7.order-2.order-lg-1.mb-0.mb-lg-0.bg-color-0.px-5.py-4
          p.mb-0 La preservación de especímenes biológicos en colecciones científicas trasciende la simple recolección y almacenamiento de organismos; constituye una disciplina técnica y rigurosa que salvaguarda la evidencia física de la biodiversidad global. Cada ejemplar albergado en un herbario, museo de historia natural o criocolección representa una cápsula del tiempo que documenta la presencia de una especie en un espacio y momento determinados. Sin embargo, desde el instante en que un organismo es removido de su entorno natural, se desencadenan procesos bioquímicos de autólisis celular y degradación bacteriana que amenazan con destruir irreversiblemente su estructura física y su potencial informativo.


  
    .row.mb-lg-3.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/intro/img02.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-3 Para contrarrestar esta degradación natural, la gestión curatorial moderna articula principios fisicoquímicos, estándares de bioseguridad y normativas legales. A través del estudio de este componente formativo, el aprendiz abordará la secuencia metodológica que transforma una muestra biológica en un espécimen científico de referencia (#[em voucher]). Esta ruta inicia con la correcta selección del método de preservación —sea en seco para estructuras queratinizadas u óseas, en fluido para órganos y organismos completos, o en ultracongelación para la conservación de ADN—, continúa con el control preventivo de los agentes ambientales y plagas mediante protocolos de cuarentena, y se consolida con el montaje artesanal, el etiquetado indeleble y la sistematización digital bajo estándares internacionales como #[em Darwin Core].

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/intro/img03.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 El dominio de estos métodos garantiza que el acervo biológico conservado permanezca disponible para investigaciones sistemáticas, taxonómicas, biogeográficas y ecológicas a lo largo de los siglos. De este modo, la rigurosidad técnica aplicada en el laboratorio de curaduría se convierte en el soporte indispensable para la toma de decisiones ambientales, la evaluación del impacto antropogénico sobre los ecosistemas y la protección del patrimonio natural de la Nación.
</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
