<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Gestión de información de especímenes biológicos
    
    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema1/img01.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-3
      .col-lg-10(data-aos="fade-right")
        p.banner-text La preservación de especímenes biológicos en museos de historia natural, herbarios y centros de documentación científica constituye la salvaguarda estratégica del patrimonio natural de una nación y la línea base indispensable para el conocimiento sistemático de su biodiversidad. Lejos de ser una acumulación estática de objetos vetustos, las colecciones científicas actúan como verdaderos bancos de datos dinámicos y depósitos de evidencia física que garantizan la reproducibilidad del conocimiento, la caracterización taxonómica y la reconstrucción histórica del impacto antropogénico sobre los ecosistemas. Articular estándares curatoriales de alta rigurosidad con una gestión técnica del conocimiento biológico es una necesidad imperativa para asegurar que cada ejemplar conserve su valor informativo, sirviendo a las decisiones gubernamentales, a la investigación biológica avanzada y a la sostenibilidad de la información científica para las futuras generaciones.

    separador
    
    #t_1_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.1 Fundamentos, objetivos y criterios de preservación de especímenes

    .bloque-texto-g.bg-color-01.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/img02.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La adecuada conservación del material biológico requiere tomar decisiones técnicas que respondan a las características de los organismos, las condiciones en las que fueron recolectados y su utilidad para futuras investigaciones. En este proceso, es fundamental reconocer las particularidades de cada grupo biológico, evaluar el estado de los ejemplares y considerar los requerimientos de las colecciones científicas. Estas acciones permiten orientar la selección de procedimientos apropiados, prevenir alteraciones y favorecer el mantenimiento de las características físicas, morfológicas y moleculares de interés, contribuyendo a la protección del patrimonio biológico y al desarrollo de estudios científicos.

    .container
      .titulo-con-imagen.mb-4(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Fundamentos de la preservación de especímenes biológicos


    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-6.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1.h-100
        //- .container.h-100
        //- .p-4.br-15
        p.mb-0 La preservación de especímenes biológicos se fundamenta en la aplicación de principios científicos y técnicos orientados a reducir los procesos de deterioro que ocurren en los organismos después de su recolección. Su finalidad es mantener las características físicas, morfológicas, anatómicas o moleculares necesarias para su identificación, análisis y utilización en investigaciones científicas.

      .col-lg-6.order-2.order-lg-2.mb-0.mb-lg-0
        .container.h-100
          .row.align-items-center.bg-color-03.p-3.mb-0.br-15.h-100
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema1/img03.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 En las colecciones biológicas, estos fundamentos permiten seleccionar procedimientos adecuados según el grupo taxonómico, el estado del material, los objetivos del estudio y las condiciones disponibles para su conservación. Para ello, es importante considerar los siguientes principios:


    .row.justify-content-center.align-items-center.mb-5
      .col-lg-4.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema1/img04.png", data-aos="zoom-in", alt="")
      .col-lg-8.order-2.order-lg-1.mb-0.mb-lg-0
        TabsA.color-acento-botones
          .tarjeta.color-acento-botones--borde.p-4(titulo="Prevención del deterioro").align-content-center
            p.mb-3 Reducir los procesos físicos, químicos y biológicos que pueden alterar las características del espécimen.
            p.mb-0 #[strong Ejemplo:] aplicar un método de secado apropiado para evitar la descomposición de una muestra botánica.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Integridad del material biológico").align-content-center
            p.mb-3 Mantener las estructuras y características necesarias para su identificación y estudio científico.
            p.mb-0 #[strong Ejemplo:] conservar las alas, antenas y demás estructuras diagnósticas de un insecto.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Compatibilidad del método").align-content-center
            p.mb-3 Seleccionar procedimientos acordes con el grupo biológico, las propiedades del material y los objetivos de investigación.
            p.mb-0 #[strong Ejemplo:] utilizar técnicas de conservación en medio líquido para determinados organismos de cuerpo blando.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Estabilidad de los especímenes").align-content-center
            p.mb-3 Favorecer el mantenimiento de las características del material durante el periodo de conservación previsto.
            p.mb-0 #[strong Ejemplo:] conservar muestras de tejido bajo condiciones de congelación establecidas para estudios moleculares.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Conservación del valor científico").align-content-center
            p.mb-3 Garantizar que el material mantenga características útiles para futuras observaciones, comparaciones y análisis.
            p.mb-0 #[strong Ejemplo:] preservar un ejemplar de referencia que permita comprobar posteriormente su identificación taxonómica.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Seguridad y responsabilidad técnica").align-content-center
            p.mb-3 Aplicar los procedimientos de acuerdo con los protocolos establecidos, considerando los riesgos asociados a los materiales y sustancias empleados.
            p.mb-0 #[strong Ejemplo:] utilizar los elementos de protección personal apropiados durante la manipulación de especímenes y preservantes.

    .row.justify-content-center.mb-5
      .col-lg-10.mb-lg-0
        .cajon.bg-color-c1.px-5.py-4.h-100.align-content-center
          p.mb-0 Estos fundamentos orientan las decisiones que deben adoptarse antes de preparar o intervenir un espécimen. Su aplicación favorece la selección de métodos apropiados y contribuye a mantener la calidad del material biológico, garantizando su disponibilidad para investigaciones taxonómicas, ecológicas, biogeográficas y de conservación de la biodiversidad.

    .container
      .titulo-con-imagen.mb-4(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Objetivos

    p.mb-3 La preservación de especímenes biológicos tiene como objetivo principal mantener las características físicas, morfológicas, anatómicas y moleculares del material recolectado, reduciendo los procesos de deterioro y garantizando su disponibilidad para futuras investigaciones. Su aplicación contribuye a proteger el patrimonio biológico y a conservar evidencias científicas que permiten ampliar el conocimiento sobre la biodiversidad.
    p.mb-4 Los principales objetivos son los siguientes:


    .bg-full-width.bg-fondo-01.p-lg-5.p-5.mb-5
      SlyderA(tipo="b").bg-color-white.p-2.p-lg-3.tarjeta
        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img05.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Mantener la integridad del espécimen
              p.mb-0 Proteger las estructuras físicas, morfológicas, anatómicas y moleculares del material biológico, evitando alteraciones que comprometan sus características originales y asegurando que conserve los atributos necesarios para su identificación, clasificación y análisis científico.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img06.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Prevenir el deterioro biológico
              p.mb-0 Reducir los procesos de descomposición y degradación ocasionados por microorganismos, agentes ambientales y reacciones fisicoquímicas, mediante la aplicación de métodos de preservación adecuados que contribuyan a mantener la estabilidad y las condiciones del material recolectado.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img07.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Facilitar la investigación científica
              p.mb-0 Garantizar la disponibilidad de especímenes en condiciones apropiadas para desarrollar estudios taxonómicos, ecológicos, anatómicos, genéticos y biogeográficos, favoreciendo la comparación de organismos, la comprobación de resultados y la generación de nuevos conocimientos sobre la biodiversidad.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img08.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Conservar información sobre la biodiversidad
              p.mb-0 Mantener evidencias de la diversidad biológica que permitan documentar la presencia, distribución y características de las especies en diferentes periodos y territorios, contribuyendo al conocimiento de los ecosistemas y sus transformaciones a través del tiempo.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img09.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Favorecer la disponibilidad del material
              p.mb-0 Garantizar que los especímenes permanezcan organizados, protegidos y en condiciones adecuadas para su estudio y utilización en actividades científicas, académicas y de divulgación, de acuerdo con las políticas de conservación de cada colección biológica.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Criterios de preservación de especímenes


    .container
      .row.mb-lg-5.mb-4.justify-content-center.align-items-center.bg-color-04
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-1.p-0
          figure
            img(src="@/assets/curso/tema1/img10.png", data-aos="zoom-in", alt="").mx-auto
        .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-04.p-lg-3.p-4
          p.mb-2 Los criterios de preservación de especímenes biológicos son parámetros técnicos utilizados para seleccionar los métodos, materiales y condiciones más adecuados para conservar el material recolectado. Su aplicación permite tomar decisiones fundamentadas en las características de cada organismo, su estado de conservación, los objetivos del estudio y los requerimientos de la colección científica.
          p.mb-0 En este proceso, es importante considerar que no todos los especímenes pueden preservarse mediante los mismos procedimientos. La selección debe garantizar la compatibilidad del método con el material biológico y favorecer el mantenimiento de las características necesarias para su posterior análisis. A continuación, se presentan los principales criterios que deben tenerse en cuenta:

    .row.mb-lg-4.mb-3.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-2.d-none.d-lg-block
        figure
          img(src="@/assets/curso/tema1/img11.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-9.order-2.order-lg-1.mb-0.mb-lg-0
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-color-03" data-aos="zoom-in").mb-0
          .tarjeta(titulo="Grupo biológico")
            p.mb-0 Las características taxonómicas, anatómicas y estructurales de cada organismo orientan la elección de procedimientos que favorezcan la conservación de sus atributos y permitan mantener las condiciones necesarias para su identificación y estudio científico.

          .tarjeta(titulo="Estado del espécimen")
            p.mb-0 Las condiciones físicas y biológicas del material recolectado permiten reconocer posibles daños, alteraciones o señales de deterioro que deben considerarse antes de seleccionar y aplicar el procedimiento de preservación.

          .tarjeta(titulo="Objetivo del estudio")
            p.mb-0 La finalidad de la investigación determina cuáles características del espécimen requieren mayor protección, teniendo en cuenta los análisis taxonómicos, morfológicos, anatómicos o moleculares previstos y las condiciones necesarias para obtener resultados confiables.

          .tarjeta(titulo="Compatibilidad del método")
            p.mb-0 La relación entre las propiedades del material biológico y las técnicas, sustancias e insumos disponibles permite establecer alternativas apropiadas que reduzcan el riesgo de alteraciones en las estructuras o componentes de interés científico.

          .tarjeta(titulo="Condiciones ambientales")
            p.mb-0 Los factores del entorno, como la temperatura, la humedad y la iluminación, influyen en la estabilidad de los especímenes y requieren condiciones de control acordes con el método de preservación y los protocolos establecidos.

          .tarjeta(titulo="Disponibilidad de recursos")
            p.mb-0 La elección del procedimiento debe ajustarse a los materiales, equipos, infraestructura y personal disponibles, asegurando que existan las condiciones necesarias para desarrollar las actividades y mantener la conservación del material durante el periodo previsto.

          .tarjeta(titulo="Requisitos técnicos y de seguridad")
            p.mb-0 El cumplimiento de los protocolos, las medidas de bioseguridad y la normativa favorece una manipulación responsable de los especímenes y las sustancias preservantes, disminuyendo los riesgos para el personal, el material biológico y el entorno.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Aplicación de los criterios de preservación



    .row.mb-lg-4.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema1/img12.png", data-aos="zoom-in", alt="").mx-auto.w-md-75
      .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 La selección del procedimiento debe realizarse de manera integral, considerando la relación entre los diferentes criterios. Por ejemplo, una muestra puede encontrarse en buenas condiciones físicas, pero requerir un tratamiento específico debido a su sensibilidad ambiental o al tipo de análisis científico previsto. Por esta razón, la decisión no debe fundamentarse únicamente en el grupo biológico, sino también en el estado del espécimen, las características que se desean mantener y las condiciones técnicas disponibles.
        p.mb-4.mb-lg-3 La aplicación adecuada de estos criterios permite preparar las condiciones de preservación, reducir los riesgos de deterioro y contribuir a la conservación del valor científico de los especímenes biológicos.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema1/img13.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 La metodología aplicada a la conservación de material biológico depende directamente de la composición fisicoquímica del espécimen, el grupo taxonómico al que pertenece y los objetivos de investigación a los que estará destinado. La preservación busca detener los procesos de autólisis, descomposición bacteriana y ataque de agentes biodeteriorantes, asegurando la viabilidad estructural, morfológica o molecular del ejemplar en el tiempo.

    p.mb-4 La siguiente figura presenta los principales métodos utilizados para conservar distintos tipos de especímenes biológicos. Su contenido permite reconocer las alternativas de preservación más empleadas en el manejo de colecciones biológicas y su aplicación según las características del material.

    .row.justify-content-center.align-items-center.z-2.mb-3.mb-lg-4
      .col-lg-12.col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5.text-bold Figura 1.
          span Métodos de preservación de especímenes
        img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema1/img14.png", alt="La figura presenta, de manera organizada, los principales métodos utilizados para conservar distintos tipos de especímenes biológicos. Su contenido permite reconocer las alternativas de preservación más empleadas en el manejo de colecciones biológicas y su aplicación según las características del material.")
        img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema1/img15.png", alt="La figura presenta, de manera organizada, los principales métodos utilizados para conservar distintos tipos de especímenes biológicos. Su contenido permite reconocer las alternativas de preservación más empleadas en el manejo de colecciones biológicas y su aplicación según las características del material.")


    separador
    
    #t_1_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.2 Recepción, evaluación de integridad y documentación del material biológico

    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema1/img16.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text El ingreso de especímenes biológicos a una colección científica requiere desarrollar actividades organizadas que garanticen su adecuado manejo desde el primer momento. Durante esta etapa, es fundamental considerar las características del material recolectado, las condiciones en las que fue trasladado y los requisitos establecidos por la institución receptora. Estas acciones permiten reconocer posibles novedades, prevenir riesgos de deterioro y mantener la correspondencia entre los ejemplares y la información obtenida en campo, favoreciendo la continuidad de los procedimientos técnicos y la conservación de su valor científico.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Recepción



    .row.mb-lg-5.mb-5.justify-content-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1.h-100
        //- .container.h-100
        //- .p-4.br-15
        p.mb-0 La recepción de especímenes biológicos es el procedimiento mediante el cual una colección científica recibe el material recolectado, comprueba sus condiciones iniciales y verifica que cumpla los requisitos establecidos para continuar con su preparación y preservación. Esta actividad permite mantener el control sobre los ejemplares que ingresan, reconocer posibles novedades y garantizar su correspondencia con la información obtenida durante la recolección.

      .col-lg-4.order-2.order-lg-2.mb-4.mb-lg-0
        .container.h-100
          .row.align-items-center.bg-color-03.p-3.mb-0.br-15.h-100
            .col-lg-12
              p.mb-0 El procedimiento debe realizarse de manera organizada, considerando las características del grupo biológico, el método de preservación aplicado previamente y los protocolos institucionales.

      .col-lg-3.col-md-8.mb-0.mb-lg-0.order-3
        figure
          img(src="@/assets/curso/tema1/img17.png", data-aos="zoom-in", alt="").mx-auto


    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-12.col-xl-10
        .container
          .row.align-items-center.bg-color-03-degrade.mb-0.br-15
            .col-lg-auto.order-1.d-none.d-lg-flex.ps-4
              img.d-none.d-lg-flex(src="@/assets/curso/tema1/img18.svg", style="max-width: 72px;", alt="").mx-auto
            .col-lg.order-2.px-5.py-4
              p.mb-0 La recepción de especímenes biológicos es fundamental para garantizar su adecuado manejo e ingreso a las colecciones científicas. A continuación, se presentan las etapas necesarias para verificar sus condiciones, registrar la información y asegurar su trazabilidad, conforme a los protocolos establecidos.


    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        SlyderF(columnas="col-lg-6 col-xl-4 col-md-12 col-sm-12 p-3")
          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img19.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Recepción de material
            p.mb-0.text-center Ingreso del material biológico a la colección según los protocolos establecidos.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img20.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Verificación de integridad
            p.mb-0.text-center Revisión del estado físico del material, etiquetas y datos asociados.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img21.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Registro en libro de entradas
            p.mb-0.text-center Documentación del ingreso en el libro de entradas o sistema equivalente.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img19.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Asignación de número cronológico
            p.mb-0.text-center Otorgamiento de un número único y consecutivo para el control y trazabilidad del material.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img20.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Apertura de expediente
            p.mb-0.text-center Creación del expediente físico o digital con toda la información asociada al material recibido.



    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-10.order-2.order-lg-2.mb-0.mb-lg-0
        .container.h-100
          .row.align-items-center.bg-color-02-degrade.p-4.mb-0.br-15.h-100
            .col-lg-12
              h4.mb-2 Consideraciones durante la recepción
              ul.lista-ul.mb-0
                li.mb-1
                  i.lista-ul__vineta
                  span El personal responsable debe evitar manipulaciones innecesarias, mantener las condiciones de conservación requeridas y utilizar los elementos de protección apropiados.
                li.mb-1
                  i.lista-ul__vineta
                  span Cuando se identifiquen inconsistencias documentales, daños o posibles riesgos de contaminación, estos deben registrarse y comunicarse antes de continuar con el procedimiento.
                li.mb-1
                  i.lista-ul__vineta
                  span Es importante tener en cuenta que la recepción no implica la incorporación inmediata del espécimen a la colección definitiva.
                li.mb-0
                  i.lista-ul__vineta
                  span El material puede requerir una revisión adicional, un periodo de cuarentena o actividades de acondicionamiento, según sus condiciones y los criterios institucionales.

      .col-lg-2.col-md-8.mb-4.mb-lg-0.order-1
        figure
          img(src="@/assets/curso/tema1/img22.png", data-aos="zoom-in", alt="").mx-auto


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Evaluación de integridad



    .row.mb-lg-4.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema1/img24.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-9.order-2.order-lg-1.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 La evaluación de integridad de especímenes biológicos permite determinar el estado físico y las condiciones de conservación del material recibido, mediante la revisión de sus estructuras, características morfológicas y posibles señales de deterioro. Su aplicación facilita la identificación de daños, alteraciones o factores de riesgo que puedan comprometer el valor científico de los ejemplares, proporcionando información para orientar las decisiones relacionadas con su preparación, preservación y posterior incorporación a las colecciones biológicas.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema1/img25.svg", style="max-width: 90px", alt="").mx-auto
            .col-lg
              p.mb-0 Durante la evaluación deben considerarse las características del grupo biológico, el estado inicial del espécimen y el método de preservación aplicado previamente. Otros aspectos que se deben evaluar son los siguientes:


    .bg-full-width.bg-fondo-02.px-5.py-4.mb-5
      .row.justify-content-center.align-items-center.mb-0
        .col-lg-3.mb-4.mb-lg-0.col-md-8.order-1.order-lg-1
          figure
            img(src="@/assets/curso/tema1/img26.png", data-aos="zoom-in", alt="").w-md-75.mx-auto
        .col-lg-9.order-2.order-lg-2.col-md-12.mb-0.mb-lg-0
          SlyderF(columnas="col-lg-12 p-3").bg-color-white.br-15
            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Estado físico
              p.mb-2 Examinar las estructuras externas del espécimen para reconocer fracturas, deformaciones, desprendimientos o daños ocasionados durante la recolección y el traslado.
              p.mb-0 #[strong Ejemplo:] identificar daños en las alas o antenas de un insecto recolectado.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Características morfológicas
              p.mb-2 Comprobar que el material conserve las estructuras necesarias para su identificación taxonómica y los análisis científicos previstos.
              p.mb-0 #[strong Ejemplo:] revisar que una muestra botánica mantenga sus hojas, flores u otras estructuras diagnósticas.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Señales de deterioro
              p.mb-2 Reconocer cambios de coloración, descomposición, deshidratación u otras alteraciones que puedan afectar la calidad del material biológico.
              p.mb-0 #[strong Ejemplo:] detectar signos de descomposición en un espécimen recibido.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Presencia de contaminantes
              p.mb-2 Observar posibles evidencias de hongos, plagas, residuos o elementos extraños que representen riesgos para el espécimen y los demás materiales de la colección.
              p.mb-0 #[strong Ejemplo:] identificar crecimiento de hongos en una muestra vegetal.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Condiciones de preservación
              p.mb-2 Revisar el estado de los recipientes, los medios preservantes y las condiciones de conservación utilizadas antes del ingreso.
              p.mb-0 #[strong Ejemplo:] comprobar que un espécimen conservado en líquido permanezca cubierto por la solución requerida.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Integridad de la identificación
              p.mb-2 Verificar que las etiquetas, los códigos y los datos básicos asociados al espécimen sean legibles y correspondan con el material recibido.
              p.mb-0 #[strong Ejemplo:] confirmar que el código de un frasco coincida con el registrado en el formato de entrega.


    .row.justify-content-center.mb-5
      .col-lg-10.mb-4
        .cajon.bg-color-c1.px-5.py-4.h-100.align-content-center.mb-4
          p.mb-0 Es importante destacar que la presencia de daños no implica necesariamente que el espécimen deba descartarse. Su aceptación y tratamiento dependen del estado del material, los objetivos científicos y los criterios establecidos por la colección.

      .col-lg-10
        p.mb-0 De esta manera, la evaluación de integridad contribuye a prevenir el deterioro, proteger los demás ejemplares y mantener la calidad científica del material biológico recibido.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Documentación del material biológico


    .container
      .row.mb-lg-4.mb-4.justify-content-center.align-items-center.bg-color-01
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-1.p-0
          figure
            img(src="@/assets/curso/tema1/img27.png", data-aos="zoom-in", alt="").mx-auto
        .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-01.p-lg-2.p-4
          p.mb-0 La documentación del material biológico comprende el registro, la organización y la conservación de la información que acompaña a los especímenes desde su recolección hasta su ingreso a una colección científica. Su propósito es garantizar que cada ejemplar cuente con datos completos, confiables y verificables que permitan conocer su procedencia, las condiciones en las que fue recolectado y los procedimientos aplicados durante su manejo.
    
 
    .row.justify-content-center.mb-4
      .col-lg-10.mb-0
        p.mb-0 En esta etapa, la documentación permite respaldar la recepción y la evaluación de integridad, identificar posibles inconsistencias y proporcionar información para seleccionar los métodos de preparación y preservación más adecuados.


    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        SlyderF(columnas="col-lg-6 col-xl-4 col-md-12 col-sm-12 p-3")
          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img28.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Identificación del espécimen
            p.mb-0.text-center Código único y clasificación disponible para relacionar el ejemplar con sus registros.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img29.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Datos de procedencia
            p.mb-0.text-center Localidad, coordenadas, fecha de recolección y colector para conservar el contexto de origen.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img30.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Objetivo de la recolección
            p.mb-0.text-center Finalidad científica o académica del material y uso previsto.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img31.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Condiciones de recepción
            p.mb-0.text-center Estado físico, embalaje y novedades observadas al ingreso.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img32.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Tratamiento de preservación previo
            p.mb-0.text-center Método o condición de conservación aplicada antes de la recepción.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img33.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Responsables del manejo
            p.mb-0.text-center Personas encargadas de la recolección, entrega, recepción y revisión.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img34.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Documentación de soporte
            p.mb-0.text-center Formatos, fotografías, actas y autorizaciones asociadas.

    .row.justify-content-center.mb-4
      .col-lg-10.mb-0
        p.mb-3 La documentación se enfoca en comprobar y registrar las condiciones de ingreso del material, de manera que los responsables dispongan de información suficiente para continuar con los procedimientos técnicos.
        p.mb-0 De esta manera, se fortalece la trazabilidad, se reducen los riesgos asociados con la pérdida de información y se contribuye a conservar el valor científico de los especímenes biológicos.


    separador
    
    #t_1_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.3 Protocolos de cuarentena y conservación preventiva
    
    .bloque-texto-g.bloque-texto-g--inverso.bg-color-06.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/img35.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El ingreso de nuevos especímenes a las colecciones biológicas requiere adoptar medidas que protejan tanto el material recibido como los ejemplares previamente conservados. Durante esta etapa, es fundamental reconocer posibles factores de riesgo, mantener condiciones adecuadas de manejo y seguir procedimientos que reduzcan la posibilidad de contaminación o deterioro. Estas acciones contribuyen a garantizar la seguridad del personal, preservar la integridad de los especímenes y favorecer su incorporación responsable a las colecciones científicas, de acuerdo con los lineamientos técnicos establecidos.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Protocolos de cuarentena



    .row.mb-lg-5.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema1/img36.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 El protocolo de cuarentena de especímenes biológicos establece las medidas de aislamiento, inspección y control que deben aplicarse a determinados materiales recién recibidos o reincorporados a una colección científica, con el propósito de identificar posibles agentes contaminantes, plagas o condiciones que representen riesgos para los demás ejemplares.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-12
              p.mb-0 Su aplicación permite prevenir la propagación de organismos deteriorantes, reducir los riesgos de contaminación y determinar si el material reúne las condiciones necesarias para ingresar a las áreas de conservación.


    .row.align-items-center.mb-4
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema1/img37.svg", style="max-width: 80px", alt="").mx-auto
      .col-lg
        p.mb-0 La cuarentena debe desarrollarse conforme al tipo de espécimen, los riesgos identificados y los procedimientos establecidos por la institución. Es importante tener en cuenta que no todos los materiales requieren los mismos tratamientos, ya que algunas técnicas pueden alterar estructuras sensibles o comprometer su utilidad científica.
    
    p.mb-4 El proceso debe seguir una secuencia organizada que facilite la identificación de riesgos y el control del material recibido.

    .row.justify-content-center.align-items-center.z-2.mb-4.mb-lg-5
      .col-lg-12.col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5.text-bold Figura 2.
          span Proceso de cuarentena
        img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema1/img38.png", alt="La figura presenta de manera secuencial el procedimiento general de cuarentena aplicado al manejo de especímenes biológicos. Mediante ocho recuadros conectados por flechas, combina ilustraciones y descripciones breves que representan las actividades necesarias para garantizar un ingreso seguro y controlado del material a las colecciones científicas. Su organización facilita comprender la importancia de seguir protocolos técnicos, prevenir riesgos de contaminación y deterioro, y mantener un seguimiento documentado que contribuya a proteger la integridad y el valor científico de los ejemplares.")
        img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema1/img39.png", alt="La figura presenta de manera secuencial el procedimiento general de cuarentena aplicado al manejo de especímenes biológicos. Mediante ocho recuadros conectados por flechas, combina ilustraciones y descripciones breves que representan las actividades necesarias para garantizar un ingreso seguro y controlado del material a las colecciones científicas. Su organización facilita comprender la importancia de seguir protocolos técnicos, prevenir riesgos de contaminación y deterioro, y mantener un seguimiento documentado que contribuya a proteger la integridad y el valor científico de los ejemplares.")


    .row.justify-content-center.mb-5
      .col-lg-10.mb-4
        .cajon.bg-color-c1.px-5.py-4.h-100.align-content-center.mb-4
          p.mb-0 Es importante destacar que la cuarentena no implica aplicar automáticamente congelación o tratamientos químicos a todos los especímenes. Su selección depende de la compatibilidad con el material, los riesgos identificados y el protocolo institucional.

      .col-lg-10.mb-0
        p.mb-0 De esta manera, la cuarentena constituye una medida esencial de conservación preventiva que contribuye a proteger el patrimonio biológico, fortalecer las condiciones de bioseguridad y garantizar una incorporación controlada de nuevos especímenes a las colecciones científicas.



    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Conservación preventiva
 
    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema1/img40.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text La conservación preventiva hace referencia a las medidas técnicas y procedimientos orientados a evitar o reducir los factores que pueden ocasionar deterioro en los especímenes biológicos, sin intervenir directamente sus estructuras. Su aplicación permite mantener condiciones adecuadas de preservación, disminuir los riesgos asociados con el ambiente y la manipulación, y proteger el valor científico del material conservado.

    p.mb-5 En las colecciones biológicas, estas medidas deben adaptarse a las características de los organismos, los métodos de preservación empleados y los protocolos institucionales. Dentro de las principales medidas tenemos:

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-4.mb-4.mb-lg-0.col-md-8.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema1/img41.png", data-aos="zoom-in", alt="")
      .col-lg-8.order-2.order-lg-2.mb-0.mb-lg-0
        TabsA.color-acento-botones
          .tarjeta.color-acento-botones--borde.p-4(titulo="Control ambiental").align-content-center
            p.mb-0 Regular y supervisar las condiciones de temperatura, humedad relativa e iluminación de los espacios de conservación, procurando mantener parámetros estables y adecuados para cada tipo de colección. Esto permite disminuir las alteraciones causadas por factores ambientales.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Prevención y control de plagas").align-content-center
            p.mb-0 Desarrollar actividades de vigilancia, inspección y manejo preventivo para detectar oportunamente insectos, hongos u otros organismos deteriorantes. Estas medidas ayudan a evitar infestaciones, controlar posibles focos de contaminación y proteger los especímenes almacenados.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Limpieza de espacios y mobiliario").align-content-center
            p.mb-0 Mantener las superficies, estanterías, gabinetes y áreas de trabajo libres de polvo, suciedad y residuos que puedan favorecer el deterioro o atraer organismos perjudiciales. La limpieza debe realizarse mediante procedimientos compatibles con los materiales de la colección.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Manipulación segura").align-content-center
            p.mb-0 Utilizar técnicas, instrumentos y soportes apropiados para movilizar y examinar los especímenes sin ocasionar fracturas, deformaciones, desprendimientos o contaminación. Se deben considerar la fragilidad del material y las medidas de protección requeridas.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Protección y almacenamiento").align-content-center
            p.mb-0 Seleccionar recipientes, cajas, carpetas y gabinetes compatibles con las características del material biológico y su método de preservación. Estos elementos proporcionan protección frente a golpes, contaminantes, humedad y otros factores externos que podrían comprometer su estabilidad.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Inspección y seguimiento").align-content-center
            p.mb-0 Realizar revisiones programadas para comprobar el estado de los especímenes, sus recipientes y las condiciones de preservación. Los resultados deben registrarse para reconocer cambios, identificar novedades y facilitar la aplicación oportuna de medidas de control.




    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-12.col-xl-10.mb-4
        p.mb-0 La conservación preventiva contribuye a prolongar la vida útil de los especímenes y a mantener sus características de interés científico. Además, permite disminuir la necesidad de intervenciones correctivas, optimizar los recursos de la colección y reducir los riesgos de pérdida o deterioro irreversible.
      .col-lg-12.col-xl-10
        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.br-15
            .col-lg-12.p-4
              p.mb-0 Su aplicación debe comenzar desde la recepción del material biológico y mantenerse durante las actividades de preparación, almacenamiento y consulta. De esta manera, se favorece la protección del patrimonio natural y la disponibilidad de especímenes confiables para futuras investigaciones.

</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    mostrarIndicadorTarjetaAudio: true,
    mostrarIndicador: true,
  }),
}
</script>

<style lang="sass"></style>
