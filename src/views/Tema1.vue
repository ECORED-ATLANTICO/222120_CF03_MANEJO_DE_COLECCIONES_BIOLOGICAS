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
          img(src="@/assets/curso/tema1/img12.png", data-aos="zoom-in", alt="").mx-auto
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

      .col-lg-4.order-2.order-lg-2.mb-0.mb-lg-0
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
















  //  
    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema1/img01.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text La información obtenida durante la recolección y manipulación de especímenes biológicos es fundamental para garantizar su identificación, seguimiento y aprovechamiento científico. Por ello, es necesario aplicar procedimientos que permitan registrar, organizar y conservar los datos relacionados con cada muestra, desde su obtención hasta su incorporación a una colección biológica. Estas actividades facilitan la consulta de los registros, fortalecen la trazabilidad y contribuyen a mantener la correspondencia entre el material recolectado y la información que documenta su procedencia, características y condiciones de manejo. 

    separador
    
    #t_1_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 1.1 Fundamentos, fuentes y criterios de gestión de información

    .bloque-texto-g.bg-color-01.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/img02.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La gestión de información de especímenes biológicos comprende los procedimientos mediante los cuales se recopilan, registran, clasifican, organizan, verifican y conservan los datos asociados al material biológico recolectado. Su finalidad es garantizar que cada espécimen mantenga información suficiente y confiable sobre su procedencia, identificación, características y condiciones de obtención, facilitando su consulta, trazabilidad y aprovechamiento científico.

    .row.align-items-center.mb-5
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema1/img03.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 En las colecciones biológicas, el valor de un espécimen no depende únicamente de sus características físicas, sino también de la información que permite relacionarlo con su entorno y con los procedimientos aplicados durante su recolección. Por esta razón, es fundamental utilizar fuentes confiables, seleccionar datos pertinentes y establecer criterios de organización que aseguren la correspondencia entre el material biológico y sus registros documentales.


    .row.mb-lg-5.mb-5.justify-content-center
      .col-lg-6.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1.h-100
        //- .container.h-100
        .bg-color-02.p-4.br-15
          p.mb-0 Un espécimen biológico no debe considerarse únicamente como un organismo o material físico. Su valor científico depende también de los datos que permiten contextualizarlo y relacionarlo con el lugar, el momento y las condiciones en las que fue recolectado. Por esta razón, la información asociada constituye un componente fundamental para la documentación y utilización de las colecciones científicas (Muñoz García et al., 2017).

      .col-lg-6.order-2.order-lg-2.mb-0.mb-lg-0
        .container.h-100
          .row.align-items-center.bg-color-03.p-3.mb-0.br-15.h-100
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema1/img04.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 De acuerdo con el Decreto 1376 de 2013, la información asociada a los especímenes comprende datos básicos inherentes al material recolectado, entre ellos la información taxonómica con el mayor nivel de detalle posible, la localidad de colecta, la altitud, las coordenadas geográficas, la fecha de recolección y los datos del colector (MADS, 2013).


    .container
      .titulo-con-imagen.mb-4(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Fundamentos de la gestión de información

    p.mb-2 La información asociada a los especímenes biológicos puede organizarse en diferentes categorías, según su naturaleza y finalidad. Esta clasificación permite reconocer los datos necesarios para documentar las muestras y facilita su posterior incorporación a los sistemas de información.

    p.mb-4 Para facilitar su organización y manejo, la información puede agruparse en las siguientes categorías:

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-4.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema1/img05.png", data-aos="zoom-in", alt="")
      .col-lg-8.order-2.order-lg-1.mb-0.mb-lg-0
        TabsA.color-acento-botones
          .tarjeta.color-acento-botones--borde.p-4(titulo="Datos taxonómicos").align-content-center
            p.mb-3 Corresponden a la información utilizada para identificar y clasificar los organismos recolectados. Incluyen el nombre científico, la familia, el género, la especie y, cuando se encuentre disponible, la identificación realizada por el especialista.
            p.mb-0 #[strong Ejemplo:] identificación científica de un anfibio recolectado.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Datos geográficos").align-content-center
            p.mb-3 Permiten establecer la ubicación del sitio de procedencia del espécimen. Comprenden el país, departamento, municipio, localidad, coordenadas geográficas y altitud.
            p.mb-0 #[strong Ejemplo:] municipio, localidad y ubicación geográfica del sitio de recolección.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Datos temporales").align-content-center
            p.mb-3 Registran el momento en que se realizó la observación o recolección. Incluyen fecha y, cuando sea necesario, hora de colecta.
            p.mb-0 #[strong Ejemplo:] fecha y hora de obtención de una muestra vegetal.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Datos biológicos").align-content-center
            p.mb-3 Describen las características del organismo o material recolectado, como grupo biológico, sexo, edad, estado de desarrollo, características morfológicas y tipo de muestra.
            p.mb-0 #[strong Ejemplo:] longitud corporal y estado reproductivo de un espécimen.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Datos ambientales").align-content-center
            p.mb-3 Permiten contextualizar las condiciones del entorno donde se obtuvo el espécimen, incluyendo características del hábitat y condiciones del sitio de muestreo.
            p.mb-0 #[strong Ejemplo:] tipo de cobertura vegetal y condiciones ambientales del sitio.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Datos de colecta y manejo").align-content-center
            p.mb-3 Documentan quién realizó la recolección, qué procedimiento utilizó, qué materiales se emplearon y cuáles fueron las condiciones de preservación, almacenamiento y transporte.
            p.mb-0 #[strong Ejemplo:] nombre del colector, método de recolección y preservante utilizado.


    .bg-full-width.bg-fondo-2
      .row.justify-content-center.mb-5
        .col-lg-10.mb-lg-0
          .cajon.bg-color-c1.px-5.py-4.h-100.align-content-center
            p.mb-0 Esta clasificación facilita la organización de los registros y permite relacionar la información documental con el material biológico conservado. La integración de estos datos es fundamental para garantizar la trazabilidad y el aprovechamiento científico de los especímenes (Villarreal et al., 2004; Muñoz García et al., 2017).


      .container
        .titulo-con-imagen.mb-5(data-aos="fade-right")
          .titulo-con-imagen__fondo
            img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
            h3.titulo-con-imagen__texto Tipos de fuentes 
      
      .container
        .row.mb-lg-4.mb-4.justify-content-center.align-items-center.bg-color-04
          .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-1.p-0
            figure
              img(src="@/assets/curso/tema1/img06.png", data-aos="zoom-in").mx-auto
          .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-04.p-lg-2.p-4
            p.mb-0 En los procesos de recolección, identificación y preservación de especímenes biológicos, la información puede proceder de diferentes fuentes. Reconocer su origen permite organizar los datos, establecer su utilidad y mantener la correspondencia entre los especímenes y los registros que documentan sus características y condiciones de colecta. 
      
      p.mb-5 Según su procedencia, pueden clasificarse en:

      .row.justify-content-center.cursor-pointer.mb-4.mb-lg-5
        .col-xl-6.col-lg-6.col-md-10.mb-4.mb-xl-0
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .indicador--hover(v-if="mostrarIndicador")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/tema1/img07.png", alt="")
            .crd_hover_txt--body
              h4.mb-3 Primaria
              p.mb-2 Proporcionan información obtenida directamente durante las actividades de observación, recolección, identificación o manipulación de especímenes biológicos. Permiten documentar las características originales del material y las condiciones en las que fue obtenido.
              p.mb-0 #[strong Ejemplo:] libretas de campo, formatos de muestreo, etiquetas, fotografías y registros de coordenadas geográficas.

        .col-xl-6.col-lg-6.col-md-10.mb-4.mb-xl-0
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/tema1/img08.png", alt="")
            .crd_hover_txt--body
              h4.mb-3 Secundaria
              p.mb-2 Reúnen información previamente documentada que puede consultarse para complementar, contrastar o contextualizar los registros de campo. Facilitan la recuperación de antecedentes y la comparación con información científica existente.
              p.mb-0 #[strong Ejemplo:] catálogos de colecciones biológicas, bases de datos institucionales, informes científicos, inventarios de biodiversidad y documentos técnicos.


     

    .row.justify-content-center.mb-4
      .col-lg-10.mb-lg-0
        .cajon.bg-color-02-degrade.px-5.py-4.h-100.align-content-center.br-15
          p.mb-0 Ambas fuentes son complementarias. Mientras las primarias permiten documentar directamente las actividades realizadas, las secundarias aportan antecedentes que contribuyen a interpretar y verificar la información obtenida. En todos los casos, es importante identificar su origen y mantener la relación con el espécimen correspondiente.
          
    .row.justify-content-center.mb-5
      .col-lg-10.mb-lg-0
        .row.align-items-center.mb-0
          .col-lg-auto.d-none.d-lg-block
            img.d-none.d-lg-flex(src="@/assets/curso/tema1/img09.svg", style="max-width: 80px").mx-auto
          .col-lg
            p.mb-0 Esta articulación contribuye a mantener la trazabilidad de la información y facilita su consulta, verificación y sistematización. Muñoz García et al. (2017) destacan la importancia de establecer sistemas de identificación y formatos de registro que permitan relacionar los datos biológicos, geográficos y contextuales con cada muestra recolectada.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Criterios de gestión de información

    p.mb-2 La gestión de información de especímenes biológicos requiere establecer criterios que permitan determinar qué datos deben recopilarse, cómo deben clasificarse y de qué manera deben organizarse para facilitar su consulta, verificación y utilización. Este proceso debe considerar las características del grupo biológico, los objetivos de la actividad de recolección y la información necesaria para documentar el espécimen y su contexto de colecta.
    p.mb-4 Para ello, se deben considerar los siguientes criterios:

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-4.mb-4.mb-lg-0.col-md-8.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema1/img10.png", data-aos="zoom-in", alt="")
      .col-lg-8.order-2.order-lg-2.col-md-12.mb-0.mb-lg-0
        SlyderF(columnas="col-lg-6 col-xl-6 col-md-12 col-sm-12 p-3")
          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img11.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Pertinencia
            p.mb-2.text-center Seleccionar información relacionada con el objetivo del estudio y las características del espécimen.
            p.mb-0.text-center #[strong Ejemplo:] registrar el tipo de tejido y el método de conservación cuando se realizan análisis genéticos.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img12.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Calidad
            p.mb-2.text-center Comprobar que los datos estén completos, organizados y correctamente registrados.
            p.mb-0.text-center #[strong Ejemplo:] verificar que los campos obligatorios del formato de colecta se encuentren diligenciados.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img13.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Confiabilidad
            p.mb-2.text-center Confirmar que la información tenga una procedencia identificable y pueda verificarse mediante registros de respaldo.
            p.mb-0.text-center #[strong Ejemplo:] identificar al responsable de la recolección y consultar la libreta de campo.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img14.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Clasificación
            p.mb-2.text-center Agrupar los datos de acuerdo con su naturaleza para facilitar su interpretación.
            p.mb-0.text-center #[strong Ejemplo:] organizar la información en categorías taxonómicas, geográficas, temporales y biológicas.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img15.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Consistencia
            p.mb-2.text-center Verificar que los datos coincidan en los diferentes documentos y sistemas utilizados.
            p.mb-0.text-center #[strong Ejemplo:] comprobar que el código de una muestra sea el mismo en su etiqueta y en la base de datos.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img16.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Trazabilidad
            p.mb-2.text-center Mantener una relación verificable entre el espécimen y sus registros durante las diferentes etapas de manejo.
            p.mb-0.text-center #[strong Ejemplo:] utilizar un código único para vincular la muestra con sus datos y documentos asociados.




    .row.justify-content-center.mb-4
      .col-lg-10.mb-lg-0
        .cajon.bg-color-c1.px-5.py-4.h-100.align-content-center
          p.mb-0 González y Arenas-Castro (2017, p. 7) establecen como información básica de registro la fecha, localidad geográfica, coordenadas, número de campo, información taxonómica, tipo de tejido, método de conservación y datos del colector. Estos elementos constituyen una referencia para seleccionar la información que debe acompañar las muestras destinadas a análisis biológicos.


    separador
    
    #t_1_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.2 Procedimientos de registro y documentación de especímenes

    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema1/img17.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text Durante las actividades de recolección y manipulación de especímenes biológicos, es fundamental garantizar que la información obtenida se mantenga organizada, sea confiable y pueda consultarse en las diferentes etapas del proceso. Para ello, se requiere aplicar prácticas que faciliten el seguimiento del material recolectado, reduzcan los errores y aseguren la correspondencia entre cada muestra y sus datos asociados. Estas acciones contribuyen a fortalecer la calidad de los registros y respaldan el manejo técnico y científico de las colecciones biológicas.


  
    .row.mb-lg-4.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema1/img18.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 La recolección y el manejo de información comprenden las actividades mediante las cuales se obtienen, registran, organizan y conservan los datos asociados a los especímenes biológicos. Estos procedimientos permiten documentar las características del material recolectado, su procedencia, las condiciones de colecta y los métodos de preservación aplicados.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-12
              p.mb-0 La información debe recopilarse de manera organizada desde el inicio de la actividad de campo y mantenerse vinculada al espécimen durante las etapas posteriores de procesamiento, almacenamiento y consulta. Para ello, es necesario disponer de formatos de registro, establecer un sistema de identificación y definir los datos que deben documentarse según el grupo biológico y el objetivo del estudio.


    .row.mb-5.justify-content-center.align-items-center
      .col-lg-10
        p.mb-0 Muñoz García et al. (2017) destacan la importancia de diseñar previamente una hoja de registro y un sistema de identificación que permitan relacionar los datos biológicos, ambientales y geográficos con las muestras recolectadas. Por su parte, González y Arenas-Castro (2017) señalan que el código asignado debe mantenerse de manera uniforme en la etiqueta del espécimen, la libreta de campo, los catálogos de colección y las bases de datos.


    .row.justify-content-center.align-items-center.z-2.mb-4.mb-lg-5
      .col-lg-12.col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5.text-bold Figura 1.
          span Secuencia general del procedimiento de registro de información
        img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema1/img19.png", alt="La figura presenta una secuencia de seis etapas relacionadas con el registro y la documentación de especímenes biológicos. La información se organiza en recuadros numerados, conectados mediante flechas que indican el orden del procedimiento. Cada etapa incorpora textos explicativos e imágenes ilustrativas que facilitan la comprensión de las actividades desarrolladas, desde la preparación inicial hasta la revisión final de la información. En conjunto, la figura destaca la importancia de mantener registros organizados, completos y confiables que permitan relacionar cada espécimen con sus datos asociados.")
        img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema1/img20.png", alt="La figura presenta una secuencia de seis etapas relacionadas con el registro y la documentación de especímenes biológicos. La información se organiza en recuadros numerados, conectados mediante flechas que indican el orden del procedimiento. Cada etapa incorpora textos explicativos e imágenes ilustrativas que facilitan la comprensión de las actividades desarrolladas, desde la preparación inicial hasta la revisión final de la información. En conjunto, la figura destaca la importancia de mantener registros organizados, completos y confiables que permitan relacionar cada espécimen con sus datos asociados.")


    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-12.col-xl-10
        .container
          .row.align-items-center.bg-color-03-degrade.mb-5.br-15
            .col-lg-auto.order-2.d-none.d-lg-flex.p-0
              img.d-none.d-lg-flex(src="@/assets/curso/tema1/img21.png", style="").mx-auto
            .col-lg.order-1.px-5.py-4
              h4 Ejemplo de aplicación
              p.mb-0 Durante una actividad de recolección de tejidos, el responsable prepara la libreta de campo y asigna un código a cada muestra. A continuación, registra la fecha, la localidad, las coordenadas, la identificación taxonómica, el tipo de tejido, el método de conservación y sus datos como colector. El mismo código se incorpora en la etiqueta del recipiente y en los registros que posteriormente se organizan en la base de datos.


        .row.align-items-center.mb-0
          .col-lg-auto.d-none.d-lg-block
            img.d-none.d-lg-flex(src="@/assets/curso/tema1/img22.svg", style="max-width: 80px").mx-auto
          .col-lg
            p.mb-0 Antes de finalizar el procedimiento, se verifica que la información de la etiqueta coincida con la libreta de campo y el registro digital. De esta manera, se mantiene la relación entre el material biológico y los datos que documentan su procedencia y manejo.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Documentación de especímenes


    .bloque-texto-g.bg-color-06.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/img23.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La documentación de especímenes biológicos es el conjunto de procedimientos mediante los cuales se registra, describe, organiza y conserva la información relacionada con los organismos, tejidos o muestras obtenidos durante las actividades de recolección. Su propósito es garantizar que cada espécimen cuente con información suficiente para reconocer su identidad, procedencia, características y condiciones de manejo, manteniendo su utilidad para estudios científicos y procesos de conservación.

    .row.align-items-center.mb-5
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema1/img24.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 Este procedimiento es fundamental en la gestión de colecciones biológicas, debido a que el valor científico de un espécimen no depende únicamente de su estado físico, sino también de la información que permite conocer dónde, cuándo, cómo y por quién fue recolectado. Por esta razón, los datos deben registrarse de manera clara, precisa y oportuna, evitando omisiones que puedan dificultar su identificación, interpretación o consulta posterior.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Información necesaria para documentar los especímenes

    p.mb-4 La documentación debe adaptarse al grupo biológico, al tipo de muestra y al objetivo del estudio. Sin embargo, existen categorías de información que permiten establecer registros organizados y verificables. 


    .bg-full-width.bg-fondo-01.p-lg-5.p-5.mb-5
      SlyderA(tipo="b").bg-color-white.p-2.p-lg-3.tarjeta
        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img25.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Identificación del espécimen
              p.mb-2 Permite diferenciar cada organismo o muestra mediante un código único.
              p.mb-0 #[strong Ejemplo:] asignar el código BIO-025 a una muestra de tejido vegetal y mantenerlo en sus registros asociados.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img26.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Información taxonómica
              p.mb-2 Registra la clasificación científica del organismo, según el nivel de identificación alcanzado.
              p.mb-0 #[strong Ejemplo:] documentar la familia, el género y la especie de un insecto recolectado.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img27.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Procedencia geográfica
              p.mb-2 Establece el lugar de origen mediante datos como departamento, municipio, localidad, coordenadas y altitud.
              p.mb-0 #[strong Ejemplo:] registrar la ubicación de una muestra obtenida en un bosque seco tropical.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img28.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Información temporal
              p.mb-2 Identifica la fecha y, cuando corresponda, la hora en la que se realizó la recolección.
              p.mb-0 #[strong Ejemplo:] registrar una muestra obtenida el 15 de noviembre de 2026 a las 8:30 a. m.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img29.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Características biológicas
              p.mb-2 Describe los atributos relevantes para reconocer el espécimen, según el grupo biológico.
              p.mb-0 #[strong Ejemplo:] registrar la longitud, coloración y estado de desarrollo de un anfibio.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img30.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Condiciones de recolección
              p.mb-2 Documenta el procedimiento utilizado, el responsable y las circunstancias de obtención del material.
              p.mb-0 #[strong Ejemplo:] indicar el método de colecta y las observaciones realizadas durante el muestreo.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img31.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Preservación y conservación
              p.mb-2 Identifica las condiciones y los materiales utilizados para mantener las características del espécimen.
              p.mb-0 #[strong Ejemplo:] registrar el preservante empleado, su concentración y la temperatura de almacenamiento, cuando corresponda.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img32.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Documentación complementaria
              p.mb-2 Incorpora evidencias que respaldan o amplían la información escrita.
              p.mb-0 #[strong Ejemplo:] asociar fotografías de las estructuras externas de un organismo con su código de identificación.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Aspectos fundamentales para una documentación adecuada

    p.mb-5 La documentación de especímenes biológicos requiere aplicar criterios que garanticen la calidad, organización y confiabilidad de los registros. La siguiente figura presenta seis aspectos fundamentales que contribuyen a conservar la información, facilitar su seguimiento y mantener su correspondencia con el material recolectado.


    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-12.col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5.text-bold Figura 2.
          span Aspectos de una documentación adecuada
        img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema1/img33.svg", alt="La figura esta compuesta por varios recuadros organizados de forma visual, acompañados de imágenes y textos breves. Presenta, de manera secuencial y ordenada, orientaciones generales para fortalecer el manejo de la información asociada a especímenes biológicos. En conjunto, muestra acciones que favorecen la claridad, la organización, la verificación y la conservación de los registros, con el fin de apoyar procesos técnicos confiables durante su gestión y seguimiento.")
        img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema1/img34.svg", alt="La figura esta compuesta por varios recuadros organizados de forma visual, acompañados de imágenes y textos breves. Presenta, de manera secuencial y ordenada, orientaciones generales para fortalecer el manejo de la información asociada a especímenes biológicos. En conjunto, muestra acciones que favorecen la claridad, la organización, la verificación y la conservación de los registros, con el fin de apoyar procesos técnicos confiables durante su gestión y seguimiento.")

    separador
    
    #t_1_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.3 Herramientas, bases de datos y estándares de información biológica
    
    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema1/img35.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-10(data-aos="fade-right")
        p.banner-text La información obtenida durante la recolección y documentación de especímenes biológicos requiere recursos que faciliten su organización, almacenamiento y consulta. En este proceso, es fundamental contar con mecanismos que permitan mantener los registros actualizados, reducir errores y garantizar la correspondencia entre cada muestra y sus datos asociados. La incorporación de recursos tecnológicos y criterios técnicos comunes favorece el manejo de grandes volúmenes de información, fortalece la trazabilidad y facilita su utilización en investigaciones científicas y procesos de conservación de la biodiversidad.
    

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Herramientas ofimáticas para la gestión de información biológica


    .row.align-items-center.mb-5
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema1/img36.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 Son aplicaciones informáticas que permiten elaborar documentos, organizar registros, procesar datos y presentar información de manera estructurada. En el manejo de especímenes biológicos, estas herramientas facilitan la sistematización de los datos obtenidos durante las actividades de campo y su posterior utilización en informes, inventarios y colecciones científicas.

    .row.mb-lg-4.mb-3.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-2.d-none.d-lg-block
        figure
          img(src="@/assets/curso/tema1/img37.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-1.mb-0.mb-lg-0
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-color-03" data-aos="zoom-in").mb-0
          .tarjeta(titulo="Procesadores de texto")
            p.mb-3 Permiten elaborar, modificar y organizar documentos relacionados con las actividades de recolección y documentación.
            p.mb-0 #[strong Ejemplo:] redactar un informe técnico que incluya las características de los especímenes, los procedimientos utilizados y las observaciones del muestreo.

          .tarjeta(titulo="Hojas de cálculo")
            p.mb-3 Facilitan el registro, la clasificación, el procesamiento y la consulta de información organizada en filas y columnas.
            p.mb-0 #[strong Ejemplo:] utilizar Excel para registrar códigos de identificación, nombres científicos, fechas y localidades de recolección.

          .tarjeta(titulo="Programas de presentaciones")
            p.mb-3 Permiten comunicar resultados mediante diapositivas que integran textos, imágenes, tablas y gráficos.
            p.mb-0 #[strong Ejemplo:] presentar los resultados de un inventario biológico mediante gráficos de distribución de especies y fotografías.

          .tarjeta(titulo="Herramientas de diagramación")
            p.mb-3 Facilitan la representación gráfica de procesos y relaciones entre actividades.
            p.mb-0 #[strong Ejemplo:] elaborar un diagrama de flujo que muestre las etapas de registro, identificación, conservación y seguimiento de una muestra.

    p.mb-5 Su aplicación contribuye a mejorar la organización de la información, facilitar su actualización y reducir los errores asociados a la transcripción manual de registros.

    
    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Técnicas de procesamiento mediante hojas de cálculo

    p.mb-5 Las hojas de cálculo constituyen uno de los recursos más utilizados para organizar y procesar información de inventarios biológicos. Su aplicación permite realizar actividades como:

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-3.mb-4.mb-lg-0.col-md-8.order-1.order-lg-1.d-none.d-lg-block
        figure
          img(src="@/assets/curso/tema1/img38.png", data-aos="zoom-in", alt="")
      .col-lg-7.order-2.order-lg-2.col-md-12.mb-0.mb-lg-0
        LineaTiempoD.color-primario
          .row(numero="1" titulo="Consolidar datos")
            .col-12
              p.mb-2 Reunir en un solo archivo los registros obtenidos en campo (etiquetas, fotografías y observaciones).
              p.mb-1 #[strong Datos de la etiqueta ilustrativa:]
              ul.lista-ul.mb-0
                li.mb-0
                  i.lista-ul__vineta
                  span #[strong Cód.:] ES-001
                li.mb-0
                  i.lista-ul__vineta
                  span #[strong Grupo:] Anfibio
                li.mb-0
                  i.lista-ul__vineta
                  span #[strong Fecha:] 12/03/2025

          .row(numero="2" titulo="Organizar información")
            .col-12
              p.mb-2 Distribuir los datos en columnas definidas (código, taxonomía, ubicación, fecha y demás variables).
              p.mb-1 #[strong Encabezados de la tabla:]
              ul.lista-ul.mb-0
                li.mb-0
                  i.lista-ul__vineta
                  span Código.
                li.mb-0
                  i.lista-ul__vineta
                  span Grupo biológico.
                li.mb-0
                  i.lista-ul__vineta
                  span Especie.
                li.mb-0
                  i.lista-ul__vineta
                  span Localidad.
                li.mb-0
                  i.lista-ul__vineta
                  span Fecha.

          .row(numero="3" titulo="Clasificar registros")
            .col-12
              p.mb-2 Ordenar la información según criterios como grupo biológico, especie, localidad o tipo de muestra.
              p.mb-1 #[strong Opciones de clasificación:]
              ul.lista-ul.mb-0
                li.mb-0
                  i.lista-ul__vineta
                  span Grupo biológico.
                li.mb-0
                  i.lista-ul__vineta
                  span Especie.
                li.mb-0
                  i.lista-ul__vineta
                  span Localidad.
                li.mb-0
                  i.lista-ul__vineta
                  span Tipo de muestra.

          .row(numero="4" titulo="Filtrar datos")
            .col-12
              p.mb-2 Localizar registros específicos que cumplan condiciones determinadas (por ejemplo, una especie o un sitio).
              p.mb-2 #[strong Filtro:] Especie: #[em Atelopus] sp.
              p.mb-2 #[strong Registro mostrado:]
              .bg-color-white.p-3.br-10
                .row.g-2
                  .col-sm-4
                    p.mb-0 #[strong Código:] ES-015
                  .col-sm-4
                    p.mb-0 #[strong Especie:] #[em Atelopus] sp.
                  .col-sm-4
                    p.mb-0 #[strong Localidad:] Vereda El Roble

          .row(numero="5" titulo="Realizar cálculos")
            .col-12
              p.mb-2 Aplicar fórmulas para obtener cantidades, promedios y otros resultados.
              p.mb-2 #[strong Fórmula:] =PROMEDIO(E2:E6)
              p.mb-1 #[strong Resultados:]
              ul.lista-ul.mb-0
                li.mb-0
                  i.lista-ul__vineta
                  span N.º de registros: 5.
                li.mb-0
                  i.lista-ul__vineta
                  span Promedio de altura (m): 1.450,2.

          .row(numero="6" titulo="Resumir información")
            .col-12
              p.mb-2 Utilizar tablas dinámicas para agrupar y sintetizar los registros.
              p.mb-2 #[strong Resumen por grupo biológico:]
              .bg-color-white.p-3.br-10
                .row.g-2.align-items-center
                  .col-6.col-md-4
                    .bg-color-02.p-2.br-10.text-center
                      p.mb-0 #[strong Anfibio:] 1
                  .col-6.col-md-4
                    .bg-color-02.p-2.br-10.text-center
                      p.mb-0 #[strong Reptil:] 1
                  .col-6.col-md-4
                    .bg-color-02.p-2.br-10.text-center
                      p.mb-0 #[strong Ave:] 1
                  .col-6.col-md-4
                    .bg-color-02.p-2.br-10.text-center
                      p.mb-0 #[strong Mamífero:] 1
                  .col-6.col-md-4
                    .bg-color-02.p-2.br-10.text-center
                      p.mb-0 #[strong Planta:] 1
                  .col-6.col-md-4
                    .bg-color-03.p-2.br-10.text-center
                      p.mb-0 #[strong Total: 5]

          .row(numero="7" titulo="Representar resultados")
            .col-12
              p.mb-2 Elaborar gráficos que faciliten la interpretación de la información recopilada.
              p.mb-1 #[strong Gráficos ilustrativos:]
              ul.lista-ul.mb-3
                li.mb-0
                  i.lista-ul__vineta
                  span Registros por grupo biológico: Anfibio, Reptil, Ave, Mamífero y Planta.
                li.mb-0
                  i.lista-ul__vineta
                  span Tipos de muestra: Fotografía (40 %), Muestra (20 %), Observación (20 %) y Huellas (20 %).

              p.text-bold.mb-2 Información complementaria de la hoja de cálculo central
              p.mb-1 #[strong Encabezados:] Código, Grupo biológico, Especie, Localidad, Fecha, Coordenadas, Colector y Observaciones.
              p.mb-1 #[strong Grupos biológicos registrados:] Anfibio, Reptil, Ave, Mamífero y Planta.
              p.mb-0 #[strong Total de registros:] 5.


    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-12.col-xl-10
        .container
          .row.align-items-center.bg-color-03-degrade.mb-0.br-15
            .col-lg-auto.order-2.d-none.d-lg-flex.p-0
              img.d-none.d-lg-flex(src="@/assets/curso/tema1/img21.png", style="").mx-auto
            .col-lg.order-1.px-5.py-4
              h4 Ejemplo de aplicación
              p.mb-0 Después de una jornada de recolección en un bosque seco tropical, el equipo técnico consolida los datos de los especímenes en una hoja de cálculo. Posteriormente, utiliza filtros para consultar los registros de una familia taxonómica y organiza la información por localidades, facilitando la elaboración del informe de muestreo. 

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Bases de datos

    .container
      .row.mb-lg-4.mb-4.justify-content-center.align-items-center.bg-color-01
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-2.p-0
          figure
            img(src="@/assets/curso/tema1/img39.png", data-aos="zoom-in").mx-auto
        .col-lg-7.order-2.order-lg-1.mb-0.mb-lg-0.bg-color-01.px-5.py-4
          p.mb-0 Las bases de datos de información biológica son sistemas organizados que permiten almacenar, actualizar, consultar y recuperar registros relacionados con los especímenes, las colecciones científicas y las actividades de investigación. Su utilización facilita la integración de información procedente de diferentes fuentes y contribuye a mantener la disponibilidad y confiabilidad de los datos. 

    p.mb-5 En las colecciones biológicas, estos sistemas permiten reunir información taxonómica, geográfica, temporal y documental, relacionándola mediante identificadores que facilitan la consulta y el seguimiento de cada espécimen. Entre las más importantes tenemos:

    
    .bg-full-width.bg-fondo-02.px-5.py-4.mb-5
      .row.justify-content-center.align-items-center.mb-0
        .col-lg-3.mb-4.mb-lg-0.col-md-8.order-1.order-lg-1
          figure
            img(src="@/assets/curso/tema1/img40.png", data-aos="zoom-in", alt="").w-md-75.mx-auto
        .col-lg-9.order-2.order-lg-2.col-md-12.mb-0.mb-lg-0
          SlyderF(columnas="col-lg-12 p-3").bg-color-white.br-15
            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Bases de datos de colecciones biológicas
              p.mb-2 Almacenan información de los especímenes depositados en colecciones científicas, incluyendo su identificación, procedencia y características.
              p.mb-0 #[strong Ejemplo:] consultar el catálogo digital de una colección zoológica para localizar un ejemplar mediante su código.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Bases de datos digitales públicas
              p.mb-2 Facilitan el acceso y el intercambio de registros biológicos entre investigadores, instituciones y otros usuarios.
              p.mb-0 #[strong Ejemplo:] consultar los registros disponibles en el Sistema de Información sobre Biodiversidad de Colombia (SiB Colombia).

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Bases de datos vinculadas con Sistemas de Información Geográfica (SIG)
              p.mb-2 Integran información espacial y descriptiva para analizar la ubicación y distribución de organismos.
              p.mb-0 #[strong Ejemplo:] consultar registros georreferenciados de anfibios para visualizar su distribución en diferentes localidades.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Técnicas de manejo de bases de datos

    p.mb-5 Para garantizar una gestión adecuada de los registros biológicos, es necesario aplicar procedimientos que permitan conservar su organización y facilitar su consulta. 


    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        SlyderF(columnas="col-lg-6 col-xl-4 col-md-12 col-sm-12 p-3")
          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img42.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Ingreso de datos
            p.mb-0.text-center Incorporar la información obtenida de libretas, formatos de campo, etiquetas y otros documentos.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img43.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Clasificación y organización
            p.mb-0.text-center Agrupar los registros mediante campos relacionados con la identificación, procedencia y características de los especímenes.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img41.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Consulta y recuperación
            p.mb-0.text-center Localizar información utilizando criterios como código de identificación, especie o localidad.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img44.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Actualización de registros
            p.mb-0.text-center Incorporar nuevos datos o modificaciones verificadas, conservando la referencia de la información original.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img45.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Validación de información
            p.mb-0.text-center Comprobar que los datos sean completos, coherentes y correspondan al espécimen documentado.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img54.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Respaldo y conservación
            p.mb-0.text-center Mantener copias protegidas de los registros para reducir el riesgo de pérdida de información.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Estándares de información biológica

    .bloque-texto-g.bloque-texto-g--inverso.bg-color-06.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/img46.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Los estándares de información biológica son conjuntos de términos, criterios y estructuras comunes que permiten registrar, describir, organizar e intercambiar datos sobre biodiversidad. Su aplicación facilita que la información generada por diferentes investigadores e instituciones pueda comprenderse, compararse y utilizarse de manera consistente.

    p.mb-5 Estos estándares son especialmente importantes cuando los registros de especímenes deben incorporarse a sistemas institucionales, repositorios científicos o plataformas destinadas a compartir información sobre biodiversidad.


    .row.mb-4.justify-content-center.align-items-center
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 1.
          span Principales estándares utilizados
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th Estándar
                th Descripción y ejemplo de aplicación
            tbody
              tr
                td Darwin Core (DwC)
                td
                  p.mb-1 Establece términos comunes para describir registros de biodiversidad.
                  p.mb-0 Ejemplo: utilizar campos estandarizados para identificar el nombre científico, la fecha de recolección y la localidad de un espécimen.
              tr
                td ABCD (#[em Access to Biological Collection Data])
                td
                  p.mb-1 Facilita la estructuración y el intercambio de información relacionada con colecciones biológicas.
                  p.mb-0 Ejemplo: organizar datos curatoriales y de especímenes para compartirlos entre instituciones.
              tr
                td Dublin Core
                td
                  p.mb-1 Proporciona elementos para describir recursos de información mediante metadatos.
                  p.mb-0 Ejemplo: documentar el título, autor, fecha y descripción de un archivo científico.
              tr
                td GGBN (#[em Global Genome Biodiversity Network])
                td
                  p.mb-1 Incluye estructuras de información relacionadas con muestras biológicas y recursos genómicos.
                  p.mb-0 Ejemplo: documentar muestras de tejido destinadas a estudios genéticos.
              tr
                td Audubon Core
                td
                  p.mb-1 Permite describir e intercambiar información asociada a recursos multimedia sobre biodiversidad.
                  p.mb-0 Ejemplo: registrar los metadatos de una fotografía utilizada para documentar un espécimen.
              tr
                td EML (#[em Ecological Metadata Language])
                td
                  p.mb-1 Facilita la descripción de conjuntos de datos ecológicos y sus características.
                  p.mb-0 Ejemplo: documentar la metodología, cobertura temporal y responsables de un inventario de biodiversidad.




    separador
    
    #t_1_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.4 Trazabilidad y retroalimentación de la información

    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema1/img47.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text Durante la gestión de especímenes biológicos, es fundamental garantizar que la información asociada a cada muestra se mantenga organizada, confiable y disponible durante las diferentes etapas de manejo. Para ello, se requiere aplicar procedimientos que permitan verificar la correspondencia entre los registros, identificar posibles inconsistencias y atender oportunamente las novedades que puedan presentarse. Estas acciones contribuyen a fortalecer la calidad de los datos, facilitar el seguimiento del material recolectado y respaldar su adecuada conservación y aprovechamiento científico. 


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Trazabilidad de la información

    .container
      .row.mb-lg-5.mb-4.justify-content-center.align-items-center.bg-color-04
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-1.p-0
          figure
            img(src="@/assets/curso/tema1/img48.png", data-aos="zoom-in").mx-auto
        .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-04.p-lg-2.p-4
          p.mb-0 La trazabilidad de la información es la capacidad de identificar, relacionar y realizar el seguimiento de los datos asociados a un espécimen biológico durante las diferentes etapas de su manejo, desde la recolección hasta su recepción, preservación, almacenamiento o incorporación a una colección científica. Su finalidad es garantizar que cada muestra conserve información verificable sobre su procedencia, identificación, características y procedimientos aplicados.

    p.mb-2 Además, constituye un elemento fundamental para evitar confusiones entre muestras, pérdidas de información y errores de identificación. Para ello, es necesario utilizar códigos únicos, mantener registros consistentes y documentar los responsables, las condiciones y los movimientos del material biológico. 
    p.mb-4 La trazabilidad requiere integrar diferentes elementos que permitan reconocer el espécimen y consultar la información relacionada con las actividades desarrolladas durante su manejo.



    .row.justify-content-center.align-items-center.mb-5
      .col-lg-4.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema1/img49.png", data-aos="zoom-in", alt="")
      .col-lg-8.order-2.order-lg-1.mb-0.mb-lg-0
        TabsA.color-acento-botones
          .tarjeta.color-acento-botones--borde.p-4(titulo="Identificación única").align-content-center
            p.mb-3 Permite diferenciar cada espécimen mediante un código que debe mantenerse en los registros asociados.
            p.mb-0 #[strong Ejemplo:] asignar el código ANF-025 a una muestra de tejido de anfibio.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Procedencia del espécimen").align-content-center
            p.mb-3 Documenta el lugar, la fecha y las condiciones en las que se obtuvo el material biológico.
            p.mb-0 #[strong Ejemplo:] registrar la localidad, coordenadas geográficas y fecha de recolección.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Correspondencia documental").align-content-center
            p.mb-3 Garantiza la relación entre los datos de la etiqueta, la libreta de campo, los formatos y la base de datos.
            p.mb-0 #[strong Ejemplo:] comprobar que el código ANF-025 aparezca correctamente en todos los soportes.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Responsables del manejo").align-content-center
            p.mb-3 Identifica a las personas que intervienen en la recolección, manipulación, identificación y recepción del espécimen.
            p.mb-0 #[strong Ejemplo:] registrar el nombre del colector y del responsable de recibir la muestra.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Condiciones de conservación").align-content-center
            p.mb-3 Permite consultar los procedimientos y las condiciones aplicadas para mantener la integridad del material.
            p.mb-0 #[strong Ejemplo:] documentar el preservante utilizado y la temperatura de almacenamiento, cuando corresponda.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Movimientos del espécimen").align-content-center
            p.mb-3 Registra los cambios de ubicación, las entregas y las recepciones durante su manejo.
            p.mb-0 #[strong Ejemplo:] documentar el traslado de una muestra desde el laboratorio hasta la colección biológica.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Historial de modificaciones").align-content-center
            p.mb-3 Conserva los cambios efectuados en la información, sus motivos y los responsables.
            p.mb-0 #[strong Ejemplo:] registrar una actualización taxonómica sin eliminar la identificación anterior.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Procedimiento de retroalimentación


    .row.align-items-center.mb-5
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema1/img50.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 La atención de novedades debe desarrollarse mediante actividades organizadas que permitan revisar la información, verificar los cambios y conservar los antecedentes documentales. La siguiente figura presenta, las acciones necesarias para mantener la correspondencia entre el espécimen biológico y la información asociada a su manejo. Su propósito es facilitar la comprensión del seguimiento documental que permite conservar la identificación, el control y la continuidad del registro.


    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-12.col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5.text-bold Figura 3.
          span Proceso de retroalimentación
        img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema1/img51.png", alt="La figura presenta una secuencia de siete etapas que permiten garantizar la trazabilidad de los especímenes biológicos, desde su identificación inicial hasta la conservación de su historial documental. Mediante imágenes y explicaciones breves, muestra cómo mantener la correspondencia entre cada muestra y sus registros, documentar las actividades realizadas y verificar la información durante su manejo. En conjunto, destaca la importancia de un seguimiento continuo para prevenir errores, conservar la identidad del material recolectado y garantizar la confiabilidad de los datos asociados.")
        img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema1/img52.png", alt="La figura presenta una secuencia de siete etapas que permiten garantizar la trazabilidad de los especímenes biológicos, desde su identificación inicial hasta la conservación de su historial documental. Mediante imágenes y explicaciones breves, muestra cómo mantener la correspondencia entre cada muestra y sus registros, documentar las actividades realizadas y verificar la información durante su manejo. En conjunto, destaca la importancia de un seguimiento continuo para prevenir errores, conservar la identidad del material recolectado y garantizar la confiabilidad de los datos asociados.")

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Retroalimentación de la información de especímenes biológicos

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema1/img53.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-3 La retroalimentación de la información es el proceso mediante el cual se identifican, comunican, revisan y atienden las novedades encontradas en los registros asociados a los especímenes biológicos. Su propósito es mantener la información actualizada, corregir inconsistencias verificadas y garantizar que los datos correspondan con las características, la identificación y las condiciones de manejo del material conservado.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-12
              p.mb-0 En las colecciones biológicas, este proceso permite mejorar continuamente la calidad de los registros, facilitar la comunicación entre los responsables y prevenir errores que puedan afectar la identificación, conservación o aprovechamiento científico de los especímenes.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Situaciones que requieren retroalimentación

    p.mb-4 Durante las actividades de documentación, recepción y conservación pueden presentarse novedades que requieren revisión o actualización de la información. A continuación, se muestran las situaciones más comunes: 

    .row.mb-3.justify-content-center.align-items-center
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 2.
          span Novedades en las actividades de documentación
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th Situación
                th Descripción
            tbody
              tr
                td Información incompleta
                td
                  p.mb-1 Se presenta cuando faltan datos necesarios para documentar un espécimen.
                  p.mb-0 Ejemplo: identificar una muestra sin fecha de recolección.
              tr
                td Errores de transcripción
                td
                  p.mb-1 Ocurren cuando se incorporan datos incorrectos en los registros físicos o digitales.
                  p.mb-0 Ejemplo: ingresar coordenadas diferentes a las consignadas en la libreta de campo.
              tr
                td Inconsistencias documentales
                td
                  p.mb-1 Corresponden a diferencias entre los datos de identificación registrados en distintos soportes.
                  p.mb-0 Ejemplo: encontrar códigos diferentes en la etiqueta y la base de datos.
              tr
                td Actualizaciones taxonómicas
                td
                  p.mb-1 Se presentan cuando una revisión especializada modifica o complementa la identificación científica.
                  p.mb-0 Ejemplo: registrar una nueva determinación del género o especie de un organismo.
              tr
                td Cambios en las condiciones de manejo
                td
                  p.mb-1 Requieren actualizar los datos relacionados con la conservación o ubicación de un espécimen.
                  p.mb-0 Ejemplo: documentar el traslado de una muestra a otro espacio de almacenamiento.
              tr
                td Información complementaria
                td
                  p.mb-1 Se incorpora cuando se obtienen nuevos datos que amplían la documentación existente.
                  p.mb-0 Ejemplo: agregar fotografías o resultados de una revisión morfológica.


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
