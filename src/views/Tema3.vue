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
      .row.mb-lg-5.mb-5.justify-content-center.align-items-center.bg-color-04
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

    p.mb-4 A continuación, se describen los procedimientos de preparación más utilizados según el grupo biológico, considerando sus características y los requerimientos de conservación.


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
