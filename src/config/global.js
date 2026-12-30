export default {
  global: {
    Name: 'Métodos para la preservación de especímenes',
    Description:
      'El componente formativo aborda de manera integral los fundamentos teóricos, procedimientos físico-químicos y estándares curatoriales para la fijación, preservación (en seco, húmedo y criopreservación) y montaje de especímenes biológicos. Integra criterios de conservación preventiva, protocolos de cuarentena por congelación acelerada, control de agentes biodeteriorantes, bioseguridad en el manejo de reactivos e inocuos, rotulado en papel neutro con tinta de carbón y gestión de bases de datos estructuradas bajo el estándar <em>Darwin Core</em> para garantizar la trazabilidad y la integridad del patrimonio natural.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Preparación de condiciones para la preservación',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo:
              'Fundamentos, objetivos y criterios de preservación de especímenes',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo:
              'Recepción, evaluación de integridad y documentación del material biológico',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Protocolos de cuarentena y conservación preventiva',
            hash: 't_1_3',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Materiales, equipos y condiciones de preservación',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Selección de materiales, insumos y medios preservantes',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo:
              'Preparación de soluciones y criterios de compatibilidad fisicoquímica',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo:
              'Equipos, parametrización y condiciones técnicas de conservación',
            hash: 't_2_3',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Técnicas de preparación y montaje de especímenes biológicos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo:
              'Limpieza, acondicionamiento y manipulación de estructuras biológicas',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo:
              'Métodos de preservación y preparación según el grupo biológico',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo:
              'Técnicas de montaje, fijación y presentación de especímenes',
            hash: 't_3_3',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Gestión y conservación de colecciones biológicas',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo:
              'Organización, ubicación y seguimiento de especímenes preparados',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo:
              'Bioseguridad, manejo de residuos y buenas prácticas ambientales',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo:
              'Normativa aplicable, políticas de manejo y criterios de disponibilidad',
            hash: 't_4_3',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/222120_CF03_CFA.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Báculo',
      significado:
        'Estructura ósea presente en el pene de diversos órdenes de mamíferos, cuya morfología constituye un carácter diagnóstico irremplazable para la identificación taxonómica a nivel de especie.',
    },
    {
      termino: 'Bórax (borato de sodio)',
      significado:
        'Sal alcalina en polvo empleada durante el desollado de mamíferos y aves para desecar la dermis, desnaturalizar enzimas lipolíticas y actuar como fungicida y repelente de plagas.',
    },
    {
      termino: 'Conservación preventiva',
      significado:
        'Conjunto de estrategias operativas y de control ambiental (temperatura, humedad relativa, radiación UV) destinadas a retardar el deterioro físico y químico de los especímenes antes de que ocurra la degradación.',
    },
    {
      termino: 'Cross-linking (entrecruzamiento)',
      terminoHtml: '<em>Cross-linking</em> (entrecruzamiento)',
      significado:
        'Mecanismo químico mediante el cual el formaldehído reacciona con los grupos amino de las proteínas estructurales, creando puentes metilénicos que inmovilizan la matriz celular y detienen la autólisis.',
    },
    {
      termino: 'Cuarentena curatorial',
      significado:
        'Protocolo de aislamiento temporal e inspección de especímenes de nuevo ingreso o retorno de préstamo para detectar y erradicar plagas mediante congelación acelerada antes de su incorporación al depósito general.',
    },
    {
      termino: 'Darwin Core (DwC)',
      terminoHtml: '<em>Darwin Core</em> (DwC)',
      significado:
        'Estándar internacional de metadatos diseñado para facilitar la interoperabilidad, intercambio y publicación digital de información sobre biodiversidad en plataformas globales como SiB Colombia y GBIF.',
    },
    {
      termino: 'Derméstidos',
      significado:
        'Coleópteros de la familia Dermestidae (ej. <em>Dermestes maculatus</em>) cuyas larvas se alimentan de materia orgánica seca. Se utilizan para la limpieza osteológica fina, pero constituyen la principal plaga en colecciones secas.',
    },
    {
      termino: 'Enranciamiento oxidativo',
      significado:
        'Degradación química de las grasas residuales no extraídas de la dermis o del tejido esponjoso óseo, la cual genera ácidos grasos libres que destruyen folículos pilosos y debilitan las estructuras óseas.',
    },
    {
      termino: 'Exsicada',
      significado:
        'Espécimen vegetal que ha sido prensado, secado mediante flujo de aire tibio y montado sobre cartulina de gramaje especial neutro para su archivo definitivo en un herbario.',
    },
    {
      termino: 'Fijación celular',
      significado:
        'Proceso químico rápido mediante el cual se detiene la autólisis celular y la descomposición bacteriana, preservando la morfología celular y la arquitectura tisular lo más cercana posible al estado vivo.',
    },
    {
      termino: 'Formaldehído tamponado',
      significado:
        'Solución acuosa de formaldehído al 10 % v/v (3.7 %–4.0 % de formaldehído libre) neutralizada a un pH de 6.8 a 7.2 mediante sales fosfato o bórax para evitar la formación de ácido fórmico.',
    },
    {
      termino: 'Gel de sílice',
      significado:
        'Polímero inorgánico poroso de alta capacidad higroscópica utilizado en gabinetes herméticos para absorber la humedad ambiental y mantener la humedad relativa por debajo del 50 %.',
    },
    {
      termino: 'Holotipo',
      significado:
        'Espécimen único designado explícitamente por el autor en la descripción original de una nueva especie para actuar como el patrón nominal y de referencia definitivo del taxón.',
    },
    {
      termino: 'Paratipo',
      significado:
        'Cada uno de los especímenes adicionales de la serie tipo original utilizados y citados formalmente en la descripción original de una especie, excluyendo el holotipo.',
    },
    {
      termino: 'Piel de estudio (en huso)',
      significado:
        'Preparación estándar de mamíferos y aves donde la piel se desuella, desgrasa, cura químicamente y se rellenará formando un cilindro o huso simétrico asistido con guata y alambres inoxidables.',
    },
    {
      termino: 'Preservación en líquido',
      significado:
        'Mantenimiento a largo plazo de especímenes completos o sus partes en un fluido conservante (habitualmente etanol al 70 %-90 % o isopropanol al 40 %-50 %) tras una fijación previa.',
    },
    {
      termino: 'Residuo patológico peligroso',
      significado:
        'Desecho biológico (tejidos, vísceras, sangre) derivado del procesamiento de especímenes que representa riesgo de transmisión zoonótica o contaminación biológica, requiriendo disposición en bolsa roja.',
    },
    {
      termino: 'Tinta china a base de carbón',
      significado:
        'Insumo de rotulado indeleble compuesto por partículas de carbón inerte suspendidas en agua, resistente a la luz UV, agua y solventes orgánicos como alcohol y formaldehído.',
    },
    {
      termino: 'Transparentación y tinción',
      significado:
        'Técnica histológica en la que el tejido muscular se digiere enzimáticamente con tripsina hasta volverse translúcido, mientras el hueso y el cartílago se tiñen diferencialmente con Alizarina Roja S y Azul de Alcián.',
    },
    {
      termino: 'Voucher',
      terminoHtml: '<em>Voucher</em>',
      significado:
        'Ejemplar depositado permanentemente en una colección biológica que actúa como prueba física y verificable de la identidad taxonómica de un organismo estudiado en publicaciones científicas.',
    },
  ],
  referencias: [
    {
      referencia:
        'Arbeláez, E., Criales-Hernández, M. I., Ramírez, M. P., Serrano, V. H., Miranda, D. R., Fuentes Lorenzo, J. L., Marchant, S. A., & Castaño, A. F. (2019). Protocolo de manejo de las colecciones biológicas de la Universidad Industrial de Santander. Escuela de Biología, Facultad de Ciencias, Universidad Industrial de Santander.',
      link: 'https://bio.uis.edu.co/eisi/images/ArchivosEditor/20190930145219-protocolo_de_colecciones_uis_v30.pdf',
    },
    {
      referencia:
        'Ávila-García, A. M., Martínez-Medina, D., Buitrago-Cardona, A., Ulloa, J. S., Mejía-Cepeda, N., Barona-Cortés, E., Mendoza-Henao, A. M., & Pantoja-Sánchez, H. (2024). Protocolo de monitoreo, procesamiento y etiquetado manual para grabaciones pasivas. Instituto de Investigación de Recursos Biológicos Alexander von Humboldt.',
      link: 'https://www.researchgate.net/publication/381251350_Protocolo_de_monitoreo_procesamiento_y_etiquetado_manual_para_grabaciones_pasivas',
    },
    {
      referencia:
        'Bandala López, A. Y. (2022). Procedimientos para el manejo, preservación y computarización de ejemplares de mamíferos para las colecciones científicas (Tesis de licenciatura). Universidad Autónoma Metropolitana, Unidad Xochimilco.',
      link: 'https://repositorio.xoc.uam.mx/jspui/bitstream/123456789/26479/1/250095.pdf',
    },
    {
      referencia:
        'Borja Sanchíz, B. (Ed.). (1994). Manual de catalogación y gestión de las colecciones científicas de historia natural. Museo Nacional de Ciencias Naturales, Consejo Superior de Investigaciones Científicas (CSIC).',
      link: '',
    },
    {
      referencia:
        'Damborenea, C. (s. f.). Implementación de un plan de colecciones biológicas. Museo de La Plata, Facultad de Ciencias Naturales y Museo, Universidad Nacional de La Plata.',
      link: '',
    },
    {
      referencia:
        'Fundación de Historia Natural Félix de Azara. (s. f.). Reglamento para el manejo de las colecciones científicas.',
      link: '',
    },
    {
      referencia:
        'González Alonso, H., Silva Taboada, G., García Rodríguez, N., & Pérez González, A. (2008). Procedimiento curatorial para colecciones zoológicas. Acta Botánica Cubana, 202, 13–29.',
      link: '',
    },
    {
      referencia:
        'Instituto de Investigación de Recursos Biológicos Alexander von Humboldt. (2022, marzo). Términos de referencia para la elaboración de los protocolos de manejo de colecciones biológicas: Propuesta para estudio del Ministerio de Ambiente y Desarrollo Sostenible.',
      link: '',
    },
    {
      referencia:
        'Instituto de Investigación de Recursos Biológicos Alexander von Humboldt. (s. f.). Protocolo para el depósito de especímenes: Colecciones de especímenes y de sonidos ambientales (Villa de Leyva, Boyacá & Bogotá D. C.).',
      link: '',
    },
    {
      referencia:
        'Instituto Nacional de Biodiversidad (INBio). (2008). Protocolo de manejo de colecciones de plantas vasculares. Instituto Nacional de Biodiversidad.',
      link: '',
    },
    {
      referencia:
        'Instituto Nacional de Salud. (2015). Manual para el manejo de la colección de insectos con importancia en salud pública del Instituto Nacional de Salud (Versión 01).',
      link: 'https://www.ins.gov.co/Transparencia/Manuales/MANUAL%20PARA%20EL%20MANEJO%20DE%20LA%20COLECCI%C3%93N%20DE%20INSECTOS%20MNL-R03.3110-001.pdf',
    },
    {
      referencia:
        'Marinoni, L., Gasper, A. L., Chiquito, E. A., Glienke, C., Fonseca, C. B., Juarez, K. E. M., … Vicente, V. A. (2024). <em>Introdução e orientações às boas práticas para as coleções biológicas científicas brasileiras</em>. Sociedade Brasileira de Zoologia.',
      link: 'https://doi.org/10.7476/9786587590042',
    },
    {
      referencia:
        'Mesa Ramírez, D. P., & Bernal, A. A. (2006). Protocolos para la preservación y manejo de colecciones biológicas. Boletín Científico – Centro de Museos – Museo de Historia Natural, 10, 117–148.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Ambiente y Desarrollo Sostenible. (2013). Decreto 1375 de 2013, por el cual se reglamentan las colecciones biológicas. Gobierno de Colombia.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Salud y Protección Social & Ministerio de Ambiente y Desarrollo Sostenible. (2024, 4 de abril). Resolución 591 de 2024. Por la cual se adopta el Manual para la Gestión Integral de Residuos Generados en la Atención en Salud y Otras Actividades.',
      link: 'https://www.minsalud.gov.co/Normatividad_Nuevo/Resoluci%C3%B3n%20No%20591%20de%202024.pdf',
    },
    {
      referencia:
        'Pérez, S. (2020). Manual de uso y manejo de colecciones zoológicas. Universidad de San Carlos de Guatemala, Escuela de Biología.',
      link: 'https://cbm-ccqqfar.usac.edu.gt/wp-content/uploads/2020/10/Manual-de-uso-y-manejo-de-colecciones-zool%C3%B3gicas-2020.pdf',
    },
    {
      referencia:
        'Presidencia de la República de Colombia. (2013, 27 de junio). Decreto 1375 de 2013. Por el cual se reglamentan las colecciones biológicas.',
      link: 'https://www.minambiente.gov.co/wp-content/uploads/2021/10/Decreto-1375-de-2013.pdf',
    },
    {
      referencia:
        'Reyes-Amaya, N., Castaño-Rivera, A., Lozano-Flores, J., Cifuentes-Acevedo, S., Reyes, A., Moreno Niño, N., Murillo, N. L., Pantoja, Y., <em>et al.</em> (s. f.). Protocolos para el funcionamiento y curaduría de la colección de mamíferos del Instituto de Investigación de Recursos Naturales Alexander von Humboldt (IAvH-M).',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Miguel De Jesús Paredes Maestre',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Diana Zuleyi Cruz Gonzáles',
          cargo: 'Instructora G20',
          centro: 'Centro Biotecnológico del Caribe - Regional Cesar',
        },
        {
          nombre: 'Margarita Inés Viloria Villegas',
          cargo: 'Profesional G04',
          centro: 'Centro Biotecnológico del Caribe - Regional Cesar',
        },
        {
          nombre: 'Jhon Cesar Neita',
          cargo: 'Curador',
          centro: 'Instituto Alexander Von Humboldt',
        },
        {
          nombre: 'Daniel Jara Hurtado',
          cargo: 'Curador',
          centro: 'Instituto Alexander Von Humboldt',
        },
        {
          nombre: 'Jair Coll Gallardo',
          cargo: 'Evaluador instruccional',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Carmen Alicia Martínez Torres',
          cargo: 'Diseñadora de contenidos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Álvaro Guillermo Araújo Angarita',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Zuleidy María Ruiz Torres',
          cargo: 'Guionista',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
        {
          nombre: 'Juan Felipe Cuenca Chacón',
          cargo: 'Guionista',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
        {
          nombre: 'María Carolina Tamayo López',
          cargo: 'Locutora',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramo',
          cargo: 'Locutor',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
        {
          nombre: 'José Eduardo Solano Rivero',
          cargo: 'Animador y productor audiovisual',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Laura Daniela Burgos Rueda',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Karine Isabel Ospino Fritz',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Luz Karime Amaya Cabra',
          cargo: 'Validadora y vinculadora de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Luis Gabriel Urueta',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia <em>Creative Commons</em> CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
