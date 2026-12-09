<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Técnicas de preparación y montaje de especímenes biológicos
    
    

    .row.mb-lg-3.mb-4.justify-content-center.align-items-center
      .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
        .container.h-100
          .row.align-items-center.bg-color-02-degrade.p-4.mb-0.br-15.h-100
            .col-lg-12
              p.mb-0 Cada grupo biológico presenta características particulares que requieren cuidados específicos para mantener su integridad y valor científico. Por ello, es fundamental considerar la fragilidad de sus estructuras, el estado del material recolectado y los objetivos de la colección antes de realizar cualquier intervención. Estas consideraciones permiten desarrollar procedimientos ordenados y seguros, reducir el riesgo de alteraciones y favorecer que los ejemplares conserven los atributos necesarios para su identificación, estudio y consulta en futuras investigaciones.

      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema3/img01.png", data-aos="zoom-in", alt="").mx-auto


    separador
    
    #t_3_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.1 Limpieza, acondicionamiento y manipulación de estructuras biológicas


      
    .bloque-texto-g.bloque-texto-g--inverso.bg-color-01.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/img02.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El trabajo con especímenes biológicos requiere especial atención a las características particulares de cada organismo, así como a las condiciones en las que se encuentra el material recolectado. Durante las actividades desarrolladas en laboratorios y colecciones científicas, es fundamental aplicar procedimientos técnicos que permitan preservar la integridad de las muestras, evitar alteraciones en sus características y garantizar su utilidad en posteriores análisis. Para ello, se deben considerar las propiedades físicas y biológicas de los ejemplares, los materiales disponibles y las medidas de seguridad necesarias, favoreciendo su adecuada preparación para los procesos de conservación, identificación y estudio científico.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Limpieza de estructuras biológicas

    p.mb-4 La limpieza de especímenes biológicos es un procedimiento técnico que permite retirar, cuando resulta necesario, partículas de suelo, sedimentos, residuos superficiales y otros materiales ajenos al ejemplar que puedan interferir con su preparación, montaje, identificación o conservación. Su aplicación requiere considerar las características del organismo, la fragilidad de sus estructuras, el estado del material recolectado y los objetivos científicos de la colección.

    .row.mb-5.justify-content-center.align-items-center
      .col-lg-12.col-xl-12
        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema3/img03.svg", style="max-width: 90px", alt="").mx-auto
            .col-lg
              p.mb-0 Esta actividad debe realizarse de manera controlada, utilizando instrumentos y métodos compatibles con cada tipo de espécimen. No todos los ejemplares requieren limpieza, ya que algunas partículas o materiales adheridos pueden aportar información relevante sobre su procedencia, hábitat o características biológicas. Por ello, antes de intervenir, es necesario evaluar las condiciones del material y determinar si el procedimiento puede efectuarse sin alterar estructuras de interés científico.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Métodos de limpieza

    p.mb-4 La selección del método de limpieza depende de la naturaleza del espécimen, su resistencia física, la sensibilidad de sus estructuras y el procedimiento de preparación previsto. Se deben priorizar técnicas que permitan controlar la intervención y reducir el riesgo de daños.

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1.d-none.d-lg-block
        figure
          img(src="@/assets/curso/tema3/img04.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-color-03" data-aos="zoom-in").mb-0
          .tarjeta(titulo="Limpieza mecánica superficial")
            p.mb-0 Permite retirar partículas sueltas mediante pinceles de cerdas suaves, brochas de precisión u otras herramientas especializadas. Se aplica cuando la condición del ejemplar permite un contacto seguro, evitando la fricción sobre tejidos delicados, superficies inestables o estructuras que puedan desprenderse.

          .tarjeta(titulo="Limpieza mediante líquidos compatibles")
            p.mb-0 En determinados especímenes frescos y resistentes, pueden utilizarse medios líquidos apropiados para retirar materiales externos. Antes de su aplicación, es necesario verificar la compatibilidad del líquido con el material biológico y con los análisis previstos. No debe emplearse agua ni otras soluciones de forma indiscriminada.

          .tarjeta(titulo="Limpieza localizada de precisión")
            p.mb-0 Se utiliza cuando es necesario intervenir una zona específica del ejemplar. Puede requerir lupas, estereomicroscopios e instrumentos finos para controlar el contacto con el material y proteger las estructuras cercanas. Su aplicación exige evaluar previamente la estabilidad del espécimen.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Acondicionamiento y manipulación de estructuras biológicas


    .row.mb-lg-4.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema3/img05.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-9.order-2.order-lg-1.mb-0.mb-lg-0
        .container
          .row.align-items-center.bg-color-02.mb-3.p-4.br-15
            .col-lg-12
              p.mb-0 El acondicionamiento de estructuras biológicas corresponde al conjunto de procedimientos destinados a preparar los especímenes para su posterior montaje, conservación o análisis, mediante la adecuación de sus condiciones físicas y la disposición del material según sus características. Su aplicación depende del grupo biológico, el estado de la muestra, la sensibilidad de sus estructuras y los objetivos de la colección científica.
        
        p.mb-0 Durante este proceso pueden requerirse actividades como la eliminación controlada de humedad, la estabilización de tejidos, la organización de estructuras anatómicas y la selección de soportes apropiados. Estos procedimientos deben realizarse siguiendo protocolos técnicos que permitan mantener las características originales del ejemplar y evitar modificaciones que dificulten su identificación o estudio.


    .row.mb-5.justify-content-center.align-items-center
      .col-lg-12.col-xl-10
        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema3/img06.svg", style="max-width: 90px", alt="").mx-auto
            .col-lg
              p.mb-0 A continuación, se presentan los principales aspectos que intervienen en este proceso, tomando como referencia un espécimen vegetal para ilustrar las consideraciones necesarias durante su acondicionamiento.



    .row.justify-content-center.align-items-center.z-2.mb-3.mb-lg-4
      .col-lg-12.col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5.text-bold Figura 6.
          span Aspectos del proceso de acondicionamiento
        img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema3/img07.png", alt="La figura muestra el acondicionamiento de especímenes biológicos, utilizando como elemento central una muestra vegetal con hojas, flores, tallo y raíces, dispuesta sobre una superficie de laboratorio. La composición utiliza tonalidades verdes y fondos claros para facilitar la identificación de la información y mostrar, de manera organizada, las consideraciones necesarias para preparar y conservar el material biológico.")
        img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema3/img08.png", alt="La figura muestra el acondicionamiento de especímenes biológicos, utilizando como elemento central una muestra vegetal con hojas, flores, tallo y raíces, dispuesta sobre una superficie de laboratorio. La composición utiliza tonalidades verdes y fondos claros para facilitar la identificación de la información y mostrar, de manera organizada, las consideraciones necesarias para preparar y conservar el material biológico.")

    .row.mb-lg-4.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema3/img09.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-3 Es importante señalar que no todos los especímenes requieren el mismo acondicionamiento. En muestras destinadas a análisis genéticos o de biología molecular, por ejemplo, la selección del medio de preservación, el control de temperatura y la prevención de contaminación pueden ser más relevantes que la disposición morfológica del material.
        p.mb-0 La manipulación de especímenes biológicos requiere aplicar procedimientos que permitan sujetar, trasladar, posicionar y examinar las muestras sin comprometer su integridad. La selección de cada técnica depende de las características físicas del organismo, la fragilidad de sus estructuras, el estado de conservación y los objetivos científicos de la colección. A continuación, se presentan las seis técnicas principales:

    .row.justify-content-center.align-items-center.mb-3
      .col-lg-12
        SlyderF(columnas="col-lg-6 col-xl-4 col-md-12 col-sm-12 p-3")
          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img10.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Sujeción controlada
            p.mb-2.text-center Sostener el espécimen mediante instrumentos adecuados, evitando presiones que puedan deformar o desprender sus estructuras.
            p.mb-0.text-center #[strong Ejemplo:] sujetar delicadamente un insecto con pinzas apropiadas durante su preparación.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img11.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Movilización segura
            p.mb-2.text-center Trasladar las muestras utilizando recipientes, bandejas o soportes que eviten golpes, caídas y desplazamientos bruscos.
            p.mb-0.text-center #[strong Ejemplo:] transportar especímenes vegetales en bandejas identificadas hacia el área de preparación.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img12.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Posicionamiento de estructuras
            p.mb-2.text-center Acomodar las partes anatómicas del ejemplar para facilitar su observación y montaje, sin alterar sus características naturales.
            p.mb-0.text-center #[strong Ejemplo:] extender cuidadosamente las alas de una mariposa sobre una tabla de montaje entomológico.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img13.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Separación de estructuras
            p.mb-2.text-center Separar partes del espécimen cuando el protocolo lo requiera, utilizando instrumentos apropiados y conservando la identificación del material.
            p.mb-0.text-center #[strong Ejemplo:] obtener una pequeña porción de tejido vegetal para su análisis, manteniendo su relación con el ejemplar original.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img14.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Manipulación bajo aumento
            p.mb-2.text-center Utilizar lupas o estereomicroscopios para observar y manipular estructuras pequeñas que requieren mayor precisión.
            p.mb-0.text-center #[strong Ejemplo:] examinar y acomodar estructuras anatómicas de un insecto bajo un estereomicroscopio.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img15.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Control de contaminación
            p.mb-2.text-center Aplicar medidas de limpieza, bioseguridad y separación de muestras para evitar la transferencia de contaminantes entre especímenes.
            p.mb-0.text-center #[strong Ejemplo:] utilizar instrumentos descontaminados y material de protección al preparar tejidos destinados a análisis moleculares.

    separador
    
    #t_3_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.2 Métodos de preservación y preparación según el grupo biológico
    
    .container
      .row.mb-lg-5.mb-4.justify-content-center.align-items-center.bg-color-04
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-1.p-0
          figure
            img(src="@/assets/curso/tema3/img16.png", data-aos="zoom-in", alt="").mx-auto
        .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-04.p-lg-2.p-4
          p.mb-0 La diversidad de organismos presentes en las colecciones biológicas exige considerar sus características morfológicas, estructurales y fisiológicas, así como las condiciones en las que fueron recolectados y los objetivos de su estudio. Estas particularidades influyen en las decisiones técnicas que deben adoptarse para mantener la integridad de los ejemplares y evitar alteraciones que comprometan su valor científico. Por ello, es fundamental reconocer las necesidades específicas de cada grupo biológico, seleccionar materiales e instrumentos apropiados y aplicar procedimientos acordes con la naturaleza de las muestras, favoreciendo su adecuada incorporación a las colecciones y su disponibilidad para futuras investigaciones.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Métodos de preservación




    .row.mb-lg-4.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema3/img17.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-9.order-2.order-lg-1.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Los métodos de preservación de especímenes biológicos comprenden el conjunto de técnicas y procedimientos empleados para mantener las características físicas, morfológicas, estructurales y, cuando corresponda, moleculares de los organismos recolectados, con el propósito de evitar su deterioro y garantizar su utilidad en procesos de identificación, clasificación, investigación y consulta científica.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema3/img18.svg", style="max-width: 90px", alt="").mx-auto
            .col-lg
              p.mb-0 En las colecciones biológicas pueden emplearse métodos físicos, químicos y de conservación a bajas temperaturas. Su aplicación requiere instrumentos, materiales y condiciones controladas, además de protocolos que permitan preservar la integridad del espécimen y mantener la trazabilidad de la información asociada a su recolección.

    p.mb-5 Los métodos de preservación permiten mantener las características físicas, morfológicas, estructurales y moleculares de los especímenes biológicos, según su naturaleza y los objetivos de estudio. Su selección depende del grupo biológico, las condiciones del material recolectado y el tiempo de conservación requerido. A continuación, se describen los principales procedimientos:


    .bg-full-width.bg-fondo-02.p-lg-5.p-4.mb-5
      SlyderA(tipo="b").bg-color-white.p-2.p-lg-3.tarjeta
        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema3/img19.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Secado o deshidratación
              p.mb-0 Técnica que reduce el contenido de humedad del espécimen mediante ventilación, materiales absorbentes o equipos especializados, disminuyendo el riesgo de deterioro y favoreciendo su conservación.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema3/img20.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Preservación en medios líquidos
              p.mb-0 Procedimiento que utiliza soluciones conservantes compatibles con el material biológico para reducir su descomposición y mantener determinadas características anatómicas y estructurales.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema3/img21.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Congelación
              p.mb-0 Método que emplea bajas temperaturas para disminuir los procesos de degradación de tejidos y componentes biológicos, especialmente en muestras destinadas a estudios genéticos y moleculares.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema3/img22.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Liofilización
              p.mb-0 Técnica que elimina el agua de muestras previamente congeladas mediante sublimación, bajo condiciones controladas de presión y temperatura, favoreciendo su estabilidad durante el almacenamiento.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema3/img23.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Agentes desecantes
              p.mb-0 Método que utiliza sustancias absorbentes, como el gel de sílice, para retirar la humedad de determinadas muestras y favorecer la conservación de componentes biológicos, incluido el ADN.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema3/img24.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Almacenamiento en seco
              p.mb-0 Procedimiento que mantiene especímenes previamente preparados en espacios y recipientes adecuados, bajo condiciones ambientales controladas que reducen el deterioro causado por humedad, luz y plagas.


    .row.justify-content-center.mb-5
      .col-lg-10.mb-lg-0
        p.mb-0 Los métodos de preservación deben seleccionarse según las características de cada espécimen. Algunos pueden aplicarse de manera complementaria, como el secado y el almacenamiento en seco, mientras que otros requieren condiciones especializadas para conservar tejidos o material genético.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Preparación según el grupo biológico

    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema3/img25.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-3
      .col-lg-10(data-aos="fade-right")
        p.banner-text Las diferencias entre los organismos determinan la manera en que deben prepararse para su incorporación a las colecciones científicas. Una planta, un insecto o un vertebrado presentan estructuras y características que exigen tratamientos particulares para conservar su valor científico. Por esta razón, los procedimientos deben adaptarse a las condiciones del material recolectado y a los requerimientos de cada colección, procurando mantener los atributos necesarios para su identificación y estudio. La aplicación de técnicas apropiadas también facilita el montaje, el almacenamiento y la consulta de los ejemplares, al tiempo que reduce el riesgo de alteraciones durante su preparación.

    p.mb-4 A continuación, se muestran los procedimientos de preparación más utilizados según el grupo biológico, considerando sus características y los requerimientos de conservación:


    .row.justify-content-center.align-items-center.mb-3
      .col-lg-12
        SlyderF(columnas="col-lg-6 col-xl-4 col-md-12 col-sm-12 p-3")
          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img26.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Preparación de especímenes vegetales
            p.mb-0.text-center Disponer, prensar, secar y montar muestras botánicas, procurando conservar hojas, tallos, flores y estructuras reproductivas necesarias para su identificación.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img27.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Preparación de especímenes entomológicos
            p.mb-0.text-center Posicionar y fijar insectos mediante alfileres, soportes o técnicas especializadas que permitan conservar sus estructuras externas y facilitar su estudio taxonómico.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img28.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Preparación de especímenes de hongos
            p.mb-0.text-center Registrar las características del material fresco y aplicar procedimientos de secado o preservación que permitan conservar sus estructuras morfológicas y reproductivas.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img29.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Preparación de especímenes de moluscos
            p.mb-0.text-center Acondicionar conchas y tejidos blandos mediante procedimientos específicos que protejan sus características anatómicas y permitan su conservación y estudio.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img30.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Preparación de especímenes de vertebrados
            p.mb-0.text-center Aplicar técnicas anatómicas o de preservación especializadas para conservar estructuras externas, elementos óseos, órganos o tejidos, según el objetivo científico.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img31.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Preparación de tejidos para estudios genéticos y moleculares
            p.mb-0.text-center Obtener, identificar y preservar muestras de tejido mediante procedimientos que reduzcan la contaminación y favorezcan la integridad del material genético.


    separador
    
    #t_3_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.3 Técnicas de montaje, fijación y presentación de especímenes

    .bloque-texto-g.bloque-texto-g--inverso.bg-color-06.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/img32.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La adecuada incorporación de los especímenes a las colecciones biológicas requiere prestar especial atención a sus características morfológicas, la fragilidad de sus estructuras y las condiciones necesarias para mantener su integridad a lo largo del tiempo. Durante esta etapa, es fundamental seleccionar materiales, instrumentos y procedimientos acordes con la naturaleza de cada ejemplar, procurando evitar deformaciones, desprendimientos o alteraciones que comprometan su valor científico. Asimismo, se deben considerar las necesidades de identificación, organización y conservación del material, de manera que los ejemplares puedan examinarse, manipularse y consultarse de forma segura en futuras actividades académicas y de investigación.



    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Técnicas de montaje


    .row.mb-lg-4.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema3/img33.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-3 El montaje de especímenes biológicos es una actividad especializada mediante la cual los ejemplares previamente preparados se ubican y sujetan en superficies, estructuras o dispositivos diseñados para su conservación y estudio. Este proceso permite establecer una disposición estable del material, respetando su conformación anatómica y procurando que las partes de interés científico permanezcan accesibles para su observación.
        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-12
              p.mb-0 Durante el montaje, es necesario prestar especial atención a la posición de las estructuras, los puntos de sujeción y la compatibilidad de los materiales utilizados; por esta razón, se deben aplicar técnicas que proporcionen estabilidad al ejemplar sin modificar innecesariamente su forma ni comprometer sus características originales.


    p.mb-4 A continuación, se describen las principales modalidades utilizadas según las características del material:

    
    .row.justify-content-center.align-items-center.z-2.mb-3.mb-lg-4
      .col-lg-12.col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5.text-bold Figura 7.
          span Técnicas de montaje
        img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema3/img34.png", alt="La figura muestra los procedimientos empleados en la preparación de ejemplares destinados a colecciones biológicas. Se observan muestras vegetales, insectos, estructuras microscópicas y organismos marinos, dispuestos en diversos entornos científicos.")
        img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema3/img35.png", alt="La figura muestra los procedimientos empleados en la preparación de ejemplares destinados a colecciones biológicas. Se observan muestras vegetales, insectos, estructuras microscópicas y organismos marinos, dispuestos en diversos entornos científicos.")





    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Presentación de especímenes


    .container
      .row.mb-lg-5.mb-4.justify-content-center.align-items-center.bg-color-01
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-2.p-0
          figure
            img(src="@/assets/curso/tema3/img36.png", data-aos="zoom-in", alt="").mx-auto
        .col-lg-7.order-2.order-lg-1.mb-0.mb-lg-0.bg-color-01.p-lg-4.p-4
          p.mb-0 Una vez finalizados los procedimientos de preparación y montaje, los ejemplares deben organizarse de manera que sus características puedan examinarse sin comprometer su integridad. La presentación de especímenes biológicos corresponde a la disposición física y documental del material dentro de las colecciones científicas, utilizando sistemas de identificación, soportes y espacios que faciliten su reconocimiento, consulta y conservación.


    .row.align-items-center.mb-4
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema3/img37.svg", style="max-width: 80px", alt="").mx-auto
      .col-lg
        p.mb-0 Esta actividad no se limita a la apariencia de los ejemplares, sino que busca garantizar que la información asociada a cada organismo permanezca accesible y vinculada al material. Para ello, se consideran aspectos como la orientación de las estructuras, la ubicación de las etiquetas, la distribución de los especímenes y las condiciones del entorno. Una presentación adecuada permite realizar comparaciones taxonómicas, actividades académicas e investigaciones, reduciendo la necesidad de manipular directamente los ejemplares.

    p.mb-5 La presentación del material debe responder a criterios técnicos que permitan organizar los ejemplares, mantener sus datos de procedencia y facilitar su utilización en diferentes actividades científicas:


    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        SlyderF(columnas="col-lg-6 col-xl-4 col-md-12 col-sm-12 p-3")
          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img38.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Orientación del espécimen
            p.mb-0.text-center Ubicar el ejemplar en una posición que permita observar sus principales características morfológicas.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img39.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Identificación y etiquetado
            p.mb-2.text-center Incorporar información clara y permanente del espécimen, como nombre científico, procedencia, fecha de recolección y código.
            p.mb-0.text-center #[strong Ejemplo de etiqueta:] #[em Chelonoidis carbonarius] | Bolívar, Colombia | 12/03/2024 | Colector: J. P. Gómez | Código: MCB-0421.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img40.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Distribución del material
            p.mb-0.text-center Organizar los especímenes según criterios taxonómicos o institucionales, facilitando su localización y evitando daños.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img41.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Selección de elementos de presentación
            p.mb-0.text-center Utilizar soportes, cajas, bandejas o láminas compatibles con las características del espécimen y sus necesidades de conservación.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img42.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Visibilidad de estructuras
            p.mb-0.text-center Disponer el ejemplar de forma que sus estructuras más importantes permanezcan accesibles para su observación y estudio.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img43.svg', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Protección durante la consulta
            p.mb-0.text-center Mantener condiciones que reduzcan el deterioro del ejemplar, como soportes adecuados, cubierta protectora y manipulación controlada.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Formas de presentación según el tipo de espécimen



    .row.align-items-center.mb-4
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema3/img44.svg", style="max-width: 80px", alt="").mx-auto
      .col-lg
        p.mb-0 La presentación de los especímenes biológicos debe responder a las características de cada organismo y a las condiciones establecidas para su conservación. A continuación, se describen las principales formas de presentación utilizadas en las colecciones científicas, acompañadas de ejemplos de aplicación:


    .row.mb-lg-3.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1.d-none.d-lg-block
        figure
          img(src="@/assets/curso/tema3/img45.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-color-03" data-aos="zoom-in").mb-0
          .tarjeta(titulo="Presentación de especímenes vegetales")
            p.mb-3 Los ejemplares de herbario suelen organizarse sobre láminas de papel de calidad archivística, acompañadas de etiquetas que contienen la información de recolección e identificación. La disposición del material debe permitir observar hojas, tallos y estructuras reproductivas, procurando mantener visibles las características utilizadas en estudios taxonómicos.
            p.mb-0 #[strong Ejemplo:] presentar una muestra de helecho seco sobre una lámina de herbario, dejando visibles algunas estructuras reproductivas y la etiqueta correspondiente.

          .tarjeta(titulo="Presentación de especímenes entomológicos")
            p.mb-3 Los insectos preparados pueden organizarse en cajas o gavetas entomológicas, utilizando soportes que mantengan la posición del ejemplar y permitan observar sus características externas. La distribución debe evitar el contacto entre especímenes y facilitar la lectura de las etiquetas asociadas.
            p.mb-0 #[strong Ejemplo:] disponer ejemplares de escarabajos en una caja entomológica, organizados por grupos taxonómicos y acompañados de sus respectivos datos de identificación.

          .tarjeta(titulo="Presentación de especímenes conservados en líquidos")
            p.mb-3 Los organismos preservados en medios líquidos se presentan en recipientes compatibles con las soluciones utilizadas, procurando mantenerlos protegidos y correctamente identificados. Su disposición debe permitir examinar el ejemplar y verificar las condiciones del medio conservante sin ocasionar manipulaciones innecesarias.
            p.mb-0 #[strong Ejemplo:] presentar un espécimen de anfibio en un recipiente transparente, cerrado e identificado, utilizando el medio de preservación establecido por el protocolo de la colección.

          .tarjeta(titulo="Presentación de especímenes malacológicos")
            p.mb-3 Las conchas de moluscos pueden organizarse en bandejas, gavetas o compartimentos individuales que permitan observar sus formas, ornamentaciones y características superficiales. Es importante mantener la relación entre cada ejemplar y sus datos de procedencia.
            p.mb-0 #[strong Ejemplo:] distribuir conchas de diferentes especies en compartimentos acolchados, conservando sus etiquetas y evitando el contacto entre superficies frágiles.

          .tarjeta(titulo="Presentación de preparaciones microscópicas")
            p.mb-3 Las muestras montadas en portaobjetos requieren sistemas de identificación y almacenamiento que faciliten su localización y protejan las láminas de vidrio. Su presentación debe permitir reconocer el material y acceder a él para su observación mediante equipos de aumento.
            p.mb-0 #[strong Ejemplo:] organizar preparaciones microscópicas de tejidos vegetales en cajas para portaobjetos, utilizando códigos que permitan relacionarlas con las muestras originales.








































  //  


    .container
      .row.mb-lg-5.mb-4.justify-content-center.align-items-center.bg-color-04
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-1.p-0
          figure
            img(src="@/assets/curso/tema3/img01.png", data-aos="zoom-in").mx-auto
        .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-04.p-lg-2.p-4
          p.mb-0 El manejo de especímenes biológicos requiere mantener condiciones adecuadas durante las diferentes etapas posteriores a su recolección, considerando las características de cada organismo, su estado de preservación y los objetivos del estudio. Para ello, es fundamental aplicar procedimientos organizados que permitan prevenir daños, alteraciones o pérdidas de información, garantizando la integridad del material, la seguridad del personal y el cumplimiento de los protocolos técnicos establecidos por las colecciones biológicas.

    separador
    
    #t_3_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.1 Materiales y protocolos de embalaje de especímenes


  
    .row.align-items-center.mb-5
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema3/img02.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 Para mantener los especímenes biológicos en condiciones adecuadas, es necesario disponer de materiales que faciliten su organización, protección y conservación durante el tiempo previsto de almacenamiento. La elección de estos recursos depende de las características del organismo, el método de preservación aplicado y los requerimientos técnicos de la colección científica. Su utilización permite reducir riesgos de deterioro, contaminación, daños físicos y pérdida de información. Los principales materiales utilizados se presentan a continuación:

    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-12.col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5.text-bold Figura 6.
          span Materiales de embalaje de especímenes
        img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema3/img03.png", alt="La figura presenta los principales materiales utilizados para el almacenamiento de especímenes biológicos, organizados en ocho recuadros alrededor de una imagen central que representa una colección científica. Mediante ilustraciones y descripciones breves, muestra los recursos necesarios para proteger, organizar, identificar y mantener las muestras en condiciones adecuadas. En conjunto, destaca la importancia de utilizar materiales apropiados que permitan prevenir daños, facilitar el seguimiento documental y controlar las condiciones ambientales, contribuyendo a preservar la integridad y el valor científico de los especímenes recolectados.")
        img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema3/img04.png", alt="La figura presenta los principales materiales utilizados para el almacenamiento de especímenes biológicos, organizados en ocho recuadros alrededor de una imagen central que representa una colección científica. Mediante ilustraciones y descripciones breves, muestra los recursos necesarios para proteger, organizar, identificar y mantener las muestras en condiciones adecuadas. En conjunto, destaca la importancia de utilizar materiales apropiados que permitan prevenir daños, facilitar el seguimiento documental y controlar las condiciones ambientales, contribuyendo a preservar la integridad y el valor científico de los especímenes recolectados.")

    .row.mb-lg-5.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-0.mb-lg-0.order-2.order-lg-2
        figure
          img(src="@/assets/curso/tema3/img05.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-1.order-lg-1.mb-4.mb-lg-0
        p.mb-3 Una vez preparados para su conservación, los especímenes biológicos requieren medidas de protección que permitan mantener su integridad durante la manipulación, movilización y entrega a las colecciones científicas. En esta etapa, los protocolos de embalaje establecen las condiciones técnicas que deben cumplirse para seleccionar los materiales, acondicionar las muestras y asegurar su protección frente a golpes, vibraciones, derrames, contaminación o variaciones ambientales.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema3/img06.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 Estos protocolos deben adaptarse a las características de cada grupo biológico, el método de preservación utilizado, el tiempo de traslado y las condiciones de recepción. Su aplicación permite reducir los riesgos de deterioro, mantener la correspondencia entre los especímenes y sus registros, y facilitar una entrega segura y organizada.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Tipos de embalaje utilizados para especímenes biológicos

    p.mb-4 La elección del embalaje depende de la naturaleza del material y de los riesgos asociados a su manipulación y transporte. A continuación, se presentan las principales alternativas utilizadas en las colecciones biológicas.


    .bg-full-width.bg-fondo-2
      .row.justify-content-center.align-items-center.mb-4
        .col-lg-3.mb-4.mb-lg-0.col-md-8.order-1.order-lg-1
          figure
            img(src="@/assets/curso/tema3/img07.png", data-aos="zoom-in", alt="").w-md-75.mx-auto
        .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
          TabsA.color-acento-botones
            .tarjeta.color-acento-botones--borde.p-4(titulo="Embalaje rígido").align-content-center
              .row.align-items-center.justify-content-center.mb-0
                .col-lg-7.col-md-8.mb-0.mb-lg-0.order-2.order-lg-2
                  figure
                    img(src="@/assets/curso/tema3/img08.png", data-aos="zoom-in", alt="", style="max-width: 150px").mx-auto
                .col-lg-5.order-1.order-lg-1.mb-3.mb-lg-0
                  p.mb-2 Utilizar cajas resistentes que protejan los especímenes frente a golpes, presión y movimientos.
                  p.mb-0 #[strong Ejemplo:] transportar insectos montados en cajas entomológicas aseguradas dentro de un contenedor rígido.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Embalaje con material amortiguador").align-content-center
              .row.align-items-center.justify-content-center.mb-0
                .col-lg-7.col-md-8.mb-0.mb-lg-0.order-2.order-lg-2
                  figure
                    img(src="@/assets/curso/tema3/img09.png", data-aos="zoom-in", alt="", style="max-width: 150px").mx-auto
                .col-lg-5.order-1.order-lg-1.mb-3.mb-lg-0
                  p.mb-2 Incorporar elementos que reduzcan las vibraciones y eviten el contacto entre recipientes.
                  p.mb-0 #[strong Ejemplo:] colocar separadores de espuma apropiada entre frascos con especímenes.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Embalaje hermético").align-content-center
              .row.align-items-center.justify-content-center.mb-0
                .col-lg-7.col-md-8.mb-0.mb-lg-0.order-2.order-lg-2
                  figure
                    img(src="@/assets/curso/tema3/img10.png", data-aos="zoom-in", alt="", style="max-width: 150px").mx-auto
                .col-lg-5.order-1.order-lg-1.mb-3.mb-lg-0
                  p.mb-2 Emplear recipientes con cierres seguros y compatibles con el contenido, para prevenir fugas o contaminación.
                  p.mb-0 #[strong Ejemplo:] acondicionar muestras conservadas en medio líquido utilizando frascos correctamente sellados.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Embalaje con control térmico").align-content-center
              .row.align-items-center.justify-content-center.mb-0
                .col-lg-7.col-md-8.mb-0.mb-lg-0.order-2.order-lg-2
                  figure
                    img(src="@/assets/curso/tema3/img11.png", data-aos="zoom-in", alt="", style="max-width: 150px").mx-auto
                .col-lg-5.order-1.order-lg-1.mb-3.mb-lg-0
                  p.mb-2 Utilizar contenedores aislantes y sistemas de refrigeración cuando el material requiera mantener condiciones específicas.
                  p.mb-0 #[strong Ejemplo:] trasladar muestras de tejido en una nevera portátil acondicionada conforme al protocolo.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Embalaje para material botánico").align-content-center
              .row.align-items-center.justify-content-center.mb-0
                .col-lg-7.col-md-8.mb-0.mb-lg-0.order-2.order-lg-2
                  figure
                    img(src="@/assets/curso/tema3/img12.png", data-aos="zoom-in", alt="", style="max-width: 150px").mx-auto
                .col-lg-5.order-1.order-lg-1.mb-3.mb-lg-0
                  p.mb-2 Proteger ejemplares vegetales prensados y secos mediante carpetas, soportes y cajas que eviten deformaciones.
                  p.mb-0 #[strong Ejemplo:] transportar láminas de herbario entre superficies rígidas y materiales protectores.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Embalaje de contención múltiple").align-content-center
              .row.align-items-center.justify-content-center.mb-0
                .col-lg-7.col-md-8.mb-0.mb-lg-0.order-2.order-lg-2
                  figure
                    img(src="@/assets/curso/tema3/img13.png", data-aos="zoom-in", alt="", style="max-width: 150px").mx-auto
                .col-lg-5.order-1.order-lg-1.mb-3.mb-lg-0
                  p.mb-2 Disponer una o varias barreras de protección para reducir el riesgo de fugas o exposición al contenido.
                  p.mb-0 #[strong Ejemplo:] colocar un recipiente primario cerrado dentro de un envase secundario estanco y un embalaje exterior resistente, cuando el protocolo lo requiera.


      separador
      
      #t_3_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 3.2 Condiciones de almacenamiento y transporte

      .bg-full-width.bg-fondo-00.px-5.py-4
        img(src="@/assets/curso/tema3/img14.png", alt="")
      .row.justify-content-center.align-items-center.z-2.mb-4
        .col-lg-10(data-aos="fade-right")
          p.banner-text Durante el manejo de especímenes biológicos, es fundamental garantizar que el material recolectado mantenga su integridad y características de interés científico en las diferentes etapas posteriores a su preservación. Para ello, se requiere considerar las particularidades de cada grupo biológico, los procedimientos aplicados y los posibles factores que puedan afectar su estabilidad. Estas acciones contribuyen a prevenir alteraciones, reducir riesgos de deterioro y asegurar que los especímenes lleguen en condiciones adecuadas para su identificación, análisis e incorporación a las colecciones biológicas.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Condiciones de almacenamiento de especímenes biológicos

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema3/img15.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-3 Una vez finalizadas las actividades de recolección y preservación, los especímenes biológicos deben permanecer en espacios que favorezcan su estabilidad y permitan mantener sus características para futuras investigaciones. El almacenamiento representa una etapa esencial en la gestión de las colecciones biológicas, porque permite proteger el material frente a factores ambientales, físicos y biológicos que podrían ocasionar su deterioro.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema3/img16.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 Para desarrollar esta actividad, es necesario considerar las particularidades de los organismos, los tratamientos aplicados y el tiempo durante el cual permanecerán bajo custodia. Asimismo, resulta fundamental mantener una organización que facilite su localización, consulta y seguimiento, garantizando la correspondencia entre cada espécimen y la información registrada.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Modalidades de almacenamiento de especímenes biológicos

    
    p.mb-4 Las colecciones científicas utilizan diferentes modalidades de almacenamiento para responder a las necesidades de los materiales recolectados. Su elección depende de las características del espécimen, el método de preservación aplicado y los requerimientos del estudio, procurando mantener condiciones que reduzcan los riesgos de deterioro.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-4.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema3/img17.png", data-aos="zoom-in", alt="")
      .col-lg-8.order-2.order-lg-1.mb-0.mb-lg-0
        TabsA.color-acento-botones
          .tarjeta.color-acento-botones--borde.p-4(titulo="Almacenamiento de ejemplares secos").align-content-center
            p.mb-3 Se utiliza para especímenes que han sido preparados mediante procedimientos de secado o montaje. Requiere espacios protegidos de la humedad, la luz excesiva y las plagas.
            p.mb-0 #[strong Ejemplo:] conservar escarabajos montados en cajas entomológicas dentro de gabinetes especializados.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Almacenamiento de colecciones húmedas").align-content-center
            p.mb-3 Permite mantener especímenes en recipientes con soluciones preservantes apropiadas, evitando la evaporación, las fugas y las alteraciones del material.
            p.mb-0 #[strong Ejemplo:] ubicar determinados invertebrados conservados en etanol en estanterías destinadas a colecciones húmedas.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Almacenamiento de material botánico").align-content-center
            p.mb-3 Se emplea principalmente para ejemplares vegetales preparados mediante prensado y secado, organizados en soportes que facilitan su consulta.
            p.mb-0 #[strong Ejemplo:] conservar plantas montadas en láminas de herbario, clasificadas dentro de carpetas y gabinetes.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Almacenamiento de muestras refrigeradas").align-content-center
            p.mb-3 Se aplica a materiales que necesitan temperaturas controladas durante periodos determinados, especialmente antes de su procesamiento posterior.
            p.mb-0 #[strong Ejemplo:] mantener temporalmente muestras de tejido en un refrigerador de laboratorio, conforme al protocolo.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Almacenamiento de material congelado").align-content-center
            p.mb-3 Se utiliza cuando los objetivos del estudio requieren mantener determinadas muestras a temperaturas inferiores al punto de congelación.
            p.mb-0 #[strong Ejemplo:] conservar tejidos destinados a análisis genéticos en congeladores especializados.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Almacenamiento transitorio").align-content-center
            p.mb-3 Se establece para materiales que permanecen temporalmente bajo custodia mientras se completa su revisión, preparación o incorporación a la colección.
            p.mb-0 #[strong Ejemplo:] ubicar especímenes recién recibidos en contenedores identificados, dentro de un área de recepción acondicionada.



    .row.justify-content-center.mb-5
      .col-lg-10.mb-lg-0
        .cajon.bg-color-c1.px-5.py-4.h-100.align-content-center
          p.mb-0 Estas modalidades no son necesariamente excluyentes. Por ejemplo, una muestra de tejido puede conservarse inicialmente bajo refrigeración y posteriormente trasladarse a congelación, siempre que el protocolo lo permita. De igual manera, el almacenamiento transitorio puede aplicarse a diferentes grupos biológicos antes de su ubicación definitiva.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Transporte de especímenes biológicos

    .bloque-texto-g.bg-color-08.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/img18.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El traslado de especímenes biológicos desde los lugares de recolección hasta laboratorios, centros de investigación o colecciones científicas constituye una etapa fundamental para mantener la calidad del material obtenido. Durante este recorrido, las muestras pueden estar expuestas a movimientos, golpes, cambios de temperatura y otros factores que comprometen sus características físicas, químicas o biológicas.

    .row.mb-lg-5.mb-5.justify-content-center
      .col-lg-7.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1.h-100
        //- .container.h-100
        //- .bg-color-02.p-4.br-15
        p.mb-0 El transporte de especímenes biológicos comprende las actividades de preparación, movilización, seguimiento y entrega del material recolectado, mediante procedimientos que permiten mantener su integridad y las condiciones de conservación requeridas. Para desarrollarlo adecuadamente, es necesario considerar el grupo biológico, el método de preservación, el tiempo de desplazamiento, los riesgos asociados y los requisitos establecidos por la institución receptora.

      .col-lg-5.order-2.order-lg-2.mb-0.mb-lg-0
        .container.h-100
          .row.align-items-center.bg-color-02.p-2.mb-0.br-15.h-100
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema3/img19.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 La movilización del material puede realizarse mediante diferentes modalidades, seleccionadas según las características de los especímenes, las condiciones del recorrido y los requerimientos técnicos del estudio.


    .row.mb-5.justify-content-center.align-items-center
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 4.
          span Modalidades de transporte
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th Modalidad
                th Descripción y ejemplo de aplicación
            tbody
              tr
                td Transporte terrestre
                td
                  p.mb-1 Permite movilizar especímenes mediante vehículos acondicionados para protegerlos de golpes, vibraciones y condiciones ambientales desfavorables.
                  p.mb-0 Ejemplo: trasladar muestras botánicas desde una estación de campo hasta un herbario universitario.
              tr
                td Transporte aéreo
                td
                  p.mb-1 Facilita el desplazamiento de material biológico entre lugares distantes, sujeto a los requisitos de la aerolínea y las regulaciones aplicables.
                  p.mb-0 Ejemplo: enviar ejemplares científicos a una institución especializada ubicada en otra región del país.
              tr
                td Transporte fluvial
                td
                  p.mb-1 Se utiliza en territorios donde los ríos constituyen una vía principal de desplazamiento. Requiere proteger las muestras frente a humedad, movimientos y posibles salpicaduras.
                  p.mb-0 Ejemplo: movilizar especímenes desde una zona de muestreo en la Amazonía colombiana hasta una estación de investigación.
              tr
                td Transporte con control térmico
                td
                  p.mb-1 Permite mantener las temperaturas requeridas por determinadas muestras mediante contenedores aislantes y sistemas de refrigeración apropiados.
                  p.mb-0 Ejemplo: trasladar tejidos destinados a estudios genéticos en una nevera portátil con control de temperatura.
              tr
                td Transporte interno
                td
                  p.mb-1 Comprende el desplazamiento de especímenes entre áreas de una misma institución, manteniendo las medidas de protección y registro correspondientes.
                  p.mb-0 Ejemplo: trasladar ejemplares desde el laboratorio de preparación hasta el área de almacenamiento de una colección biológica.


    p.mb-4 Estas modalidades pueden combinarse. Por ejemplo, una muestra puede movilizarse por vía terrestre y aérea, manteniendo el control térmico durante todo el recorrido cuando el protocolo lo requiera.



    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Condiciones necesarias para el transporte

    p.mb-4 Antes de iniciar el desplazamiento, se deben evaluar los factores que pueden afectar la estabilidad de los especímenes y establecer las medidas necesarias para protegerlos.
    
    .bg-full-width.bg-fondo-02.px-5.py-4.mb-5
      .row.justify-content-center.align-items-center.mb-0
        .col-lg-3.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
          figure
            img(src="@/assets/curso/tema3/img20.png", data-aos="zoom-in", alt="").w-md-75.mx-auto
        .col-lg-9.order-2.order-lg-1.col-md-12.mb-0.mb-lg-0
          SlyderF(columnas="col-lg-12 p-3").bg-color-white.br-15
            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Temperatura
              p.mb-2 Mantener las condiciones térmicas establecidas para el material, evitando variaciones que puedan afectar su integridad.
              p.mb-0 #[strong Ejemplo:] verificar la temperatura de una nevera portátil durante el traslado de muestras refrigeradas.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Protección física
              p.mb-2 Evitar golpes, presión y vibraciones mediante recipientes y materiales de embalaje adecuados.
              p.mb-0 #[strong Ejemplo:] utilizar separadores para impedir el contacto entre frascos de vidrio.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Control de humedad
              p.mb-2 Proteger los especímenes frente a la exposición excesiva o la pérdida de humedad, según sus características.
              p.mb-0 #[strong Ejemplo:] mantener ejemplares botánicos secos dentro de embalajes protegidos de la lluvia.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Estabilidad del embalaje
              p.mb-2 Asegurar los recipientes para evitar desplazamientos, aperturas accidentales o derrames.
              p.mb-0 #[strong Ejemplo:] inmovilizar cajas de muestras dentro del vehículo.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Tiempo de desplazamiento
              p.mb-2 Planificar el recorrido considerando la estabilidad del material y las condiciones que deben mantenerse.
              p.mb-0 #[strong Ejemplo:] organizar la entrega oportuna de muestras que requieren procesamiento inmediato.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Identificación y documentación
              p.mb-2 Mantener los códigos, registros y documentos correspondientes a los especímenes transportados.
              p.mb-0 #[strong Ejemplo:] acompañar el envío con una relación de las muestras y sus códigos de identificación.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Seguridad
              p.mb-2 Aplicar medidas de prevención acordes con los riesgos biológicos, químicos y físicos del material.
              p.mb-0 #[strong Ejemplo:] verificar las restricciones de transporte aplicables a soluciones preservantes inflamables.


    separador
    
    #t_3_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.3 Requisitos normativos, control ambiental y estabilidad del material biológico


    .container
      .row.mb-lg-5.mb-5.justify-content-center.align-items-center.bg-color-01
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-1.p-0
          figure
            img(src="@/assets/curso/tema3/img21.png", data-aos="zoom-in").mx-auto
        .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-01.p-lg-2.p-4
          p.mb-0 El manejo adecuado de los especímenes biológicos requiere adoptar prácticas responsables que garanticen la calidad del material recolectado durante las diferentes etapas de su conservación. Para ello, es fundamental considerar las características de cada organismo, los procedimientos técnicos establecidos y los posibles factores que puedan afectar su integridad. Estas acciones permiten prevenir alteraciones, reducir riesgos durante la manipulación y favorecer la disponibilidad de muestras confiables para su identificación, análisis e incorporación a las colecciones científicas.

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema3/img22.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-1.mb-0.mb-lg-0
        p.mb-3 En Colombia, el manejo de especímenes biológicos está sujeto a disposiciones ambientales, técnicas y de seguridad que buscan proteger la biodiversidad, garantizar la procedencia legal del material recolectado y prevenir riesgos durante su conservación y movilización. Su cumplimiento permite que las actividades desarrolladas por laboratorios, centros de investigación y colecciones científicas se realicen de manera responsable, organizada y conforme a las autorizaciones correspondientes.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema3/img23.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 Los requisitos aplicables varían según el grupo biológico, la finalidad de la recolección, la procedencia del espécimen, el método de preservación y el medio de transporte utilizado. Por esta razón, antes de almacenar o movilizar una muestra, es necesario verificar las condiciones establecidas por la autoridad competente y los protocolos de la institución responsable.



    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Marco normativo aplicable en Colombia

    p.mb-4 La siguiente tabla presenta las principales disposiciones relacionadas con el almacenamiento, la documentación y el transporte de especímenes biológicos, así como su aplicación en las actividades técnicas de las colecciones científicas.

    .row.mb-5.justify-content-center.align-items-center
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 5.
          span Marco normativo en Colombia
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th Norma
                th Aspecto regulado
                th Aplicación en el manejo de especímenes biológicos
            tbody
              tr
                td Decreto 1076 de 2015 — sector Ambiente y Desarrollo Sostenible
                td Compila, entre otras disposiciones, las relacionadas con permisos de recolección, movilización y colecciones biológicas.
                td Verificar que los especímenes tengan una procedencia autorizada y que su manejo corresponda a las condiciones del permiso aplicable.
              tr
                td Decreto 1076 de 2015
                td Regula la recolección de especímenes silvestres para investigación científica no comercial.
                td Consultar el permiso, mantener los registros de procedencia y cumplir las condiciones de movilización autorizadas.
              tr
                td Resolución 1909 de 2017
                td Establece el Salvoconducto Único Nacional en Línea (SUNL) para la movilización de especímenes en los casos comprendidos en su ámbito de aplicación.
                td Verificar si el traslado requiere salvoconducto o se encuentra amparado por otra autorización legal.
              tr
                td Decreto 1079 de 2015 — sector Transporte
                td Establece requisitos técnicos y de seguridad para el transporte terrestre de mercancías peligrosas.
                td Aplicar las exigencias correspondientes cuando se transporten preservantes o materiales clasificados como mercancías peligrosas.
              tr
                td Decreto 1496 de 2018
                td Adopta el Sistema Globalmente Armonizado de Clasificación y Etiquetado de Productos Químicos (SGA).
                td Identificar los peligros asociados a sustancias preservantes y consultar su etiquetado y fichas de datos de seguridad.
              tr
                td Resolución 773 de 2021
                td Establece acciones para aplicar el SGA en los lugares de trabajo.
                td Implementar medidas de información, identificación y prevención cuando se manipulen sustancias químicas peligrosas.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Control ambiental y estabilidad del material biológico

    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema3/img24.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text Las condiciones del entorno influyen directamente en la conservación de los especímenes biológicos, especialmente cuando deben permanecer almacenados durante periodos prolongados. Las variaciones de temperatura, humedad, iluminación y otros factores pueden provocar alteraciones en sus estructuras, afectar sus características originales y disminuir su utilidad para posteriores investigaciones.


    .row.align-items-center.mb-5
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema3/img25.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 El control ambiental comprende las actividades de vigilancia, medición y regulación de las condiciones del espacio donde se almacenan o manipulan los especímenes, con el propósito de prevenir su deterioro. Por su parte, la estabilidad del material biológico hace referencia a la capacidad de los especímenes para mantener las características físicas, químicas, morfológicas o moleculares de interés científico durante su conservación, de acuerdo con el método de preservación aplicado.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Instrumentos utilizados para el control ambiental

    p.mb-4 Para verificar las condiciones de conservación, las colecciones biológicas emplean equipos e instrumentos que permiten obtener información sobre los factores que pueden afectar el material.
    
    
    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        SlyderF(columnas="col-lg-6 col-xl-4 col-md-12 col-sm-12 p-3")
          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img31.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Termómetro
            p.mb-2.text-center Medir la temperatura del ambiente o de los equipos de conservación.
            p.mb-0.text-center #[strong Ejemplo de lectura:] 25.3 °C.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img30.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Higrómetro
            p.mb-2.text-center Medir la humedad relativa del aire.
            p.mb-0.text-center #[strong Unidad:] % HR.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img29.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Termohigrómetro
            p.mb-2.text-center Medir simultáneamente la temperatura y la humedad relativa.
            p.mb-0.text-center #[strong Ejemplo de lectura:] 22.6 °C / 54 % HR.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img27.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Registrador de datos (#[em data logger])
            p.mb-2.text-center Registrar automáticamente las variaciones de las condiciones ambientales durante un periodo.
            p.mb-0.text-center #[strong Ejemplo de lectura:] #[em Data Logger] −20.0 °C.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img26.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Luxómetro
            p.mb-2.text-center Medir la intensidad de iluminación de un espacio.
            p.mb-0.text-center #[strong Ejemplo de lectura:] 520 lx.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img28.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Sistemas de alarma y monitoreo
            p.mb-0.text-center Detectar variaciones que superan los límites establecidos y generar avisos al personal responsable.



    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Estabilidad del material biológico

    .bloque-texto-g.bg-color-06.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/img32.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La estabilidad de los especímenes depende tanto de las características del organismo como de los procedimientos utilizados durante su preservación y almacenamiento. Un material puede conservar adecuadamente su apariencia externa y, al mismo tiempo, presentar alteraciones en componentes internos importantes para determinados análisis científicos.

    p.mb-5 Por esta razón, la valoración de la estabilidad debe considerar las características que se pretende mantener y el objetivo de la investigación.

    .row.mb-3.justify-content-center.align-items-center
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 6.
          span Principales aspectos de la estabilidad del material biológico
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th Aspectos
                th Descripción
            tbody
              tr
                td Estabilidad física
                td Mantener la forma, estructura y condiciones generales del espécimen, evitando fracturas, deformaciones o desprendimientos.
              tr
                td Estabilidad morfológica
                td Preservar las características externas e internas necesarias para reconocer y comparar organismos.
              tr
                td Estabilidad química
                td Reducir las alteraciones de los componentes químicos relevantes para el estudio.
              tr
                td Estabilidad molecular
                td Mantener la integridad de moléculas de interés científico, como el ADN o el ARN, según el análisis previsto.
              tr
                td Estabilidad del medio preservante
                td Mantener las condiciones adecuadas de las sustancias utilizadas para proteger determinados especímenes.
</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    mostrarIndicadorTarjetaAudio: true,
  }),
}
</script>

<style lang="sass"></style>
