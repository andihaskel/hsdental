export interface TreatmentFaq {
  question: string;
  answer: string;
}

export interface Treatment {
  id: string;
  number: string;
  name: string;
  /** One-liner shown on listings and at the top of the treatment page. */
  description: string;
  reason: string;
  /** SEO title suffix focus — kept short and local. */
  seoTitle: string;
  seoDescription: string;
  /** Extra paragraph for the treatment page; grounded in clinic facts only. */
  detail: string;
  faqs: TreatmentFaq[];
  /** Optional team member id when a named professional covers the area. */
  professionalId?: string;
}

export const treatments: Treatment[] = [
  {
    id: 'odontologia-general',
    number: '01',
    name: 'Odontología general',
    description:
      'Controles periódicos, limpiezas y prevención. La base para conservar la salud bucal a largo plazo.',
    reason: 'Odontología general',
    seoTitle: 'Odontología general en Montevideo',
    seoDescription:
      'Controles, limpiezas y prevención en Haskel Socolovsky Odontología, Av. Sarmiento 2553, Pocitos. Coordiná tu consulta.',
    detail:
      'La atención general incluye el seguimiento periódico del paciente y la coordinación con el resto del equipo cuando el caso requiere otra especialidad.',
    faqs: [
      {
        question: '¿Cada cuánto debo realizarme un control odontológico?',
        answer:
          'El intervalo entre controles se define según el estado de sus dientes y encías, sus antecedentes y su riesgo de desarrollar problemas como caries o enfermedad periodontal. En la consulta le indicaremos cuándo conviene realizar el próximo control.',
      },
      {
        question: '¿Necesito una limpieza en cada control?',
        answer:
          'La indicación depende de lo que observemos en el examen, como la presencia de sarro, inflamación de las encías o antecedentes de enfermedad periodontal. La frecuencia y el tipo de limpieza se ajustan a las necesidades de cada paciente.',
      },
      {
        question: '¿Es necesario tomar radiografías en la primera consulta?',
        answer:
          'Las radiografías se indican cuando aportan información relevante para el diagnóstico o la planificación del tratamiento. La decisión se toma después de revisar sus antecedentes y realizar el examen clínico. Si cuenta con radiografías recientes, puede traerlas a la consulta.',
      },
      {
        question: '¿Puedo tener una caries aunque no me duela?',
        answer:
          'Sí. Una caries puede avanzar sin causar dolor, especialmente en sus etapas iniciales. Los controles permiten detectarla y determinar si requiere medidas preventivas, seguimiento o una restauración.',
      },
    ],
    professionalId: 'stephanie-ramos',
  },
  {
    id: 'ortodoncia',
    number: '02',
    name: 'Ortodoncia',
    description:
      'Corrección de la posición dental en niños, adolescentes y adultos, mediante alineadores o brackets.',
    reason: 'Ortodoncia',
    seoTitle: 'Ortodoncia en Montevideo',
    seoDescription:
      'Ortodoncia y ortopedia para niños, adolescentes y adultos en Pocitos. Alineadores o brackets según el caso.',
    detail:
      'Evaluamos cada caso para indicar la alternativa más adecuada —alineadores o brackets— y acompañamos el tratamiento con controles periódicos.',
    professionalId: 'beatriz-socolovsky',
    faqs: [
      {
        question: '¿Puedo realizarme un tratamiento de ortodoncia en la adultez?',
        answer:
          'Sí. La ortodoncia puede realizarse en pacientes adultos. Antes de comenzar, evaluamos la mordida y el estado de los dientes, las encías y el hueso que los sostiene. Si hay caries o enfermedad periodontal activa, será necesario tratarlas antes de iniciar la ortodoncia.',
      },
      {
        question: '¿Qué diferencia hay entre los brackets y los alineadores transparentes?',
        answer:
          'Los brackets se fijan a los dientes. Los alineadores son removibles y requieren constancia para cumplir con el tiempo de uso indicado. La elección depende de los movimientos que deben realizarse, de la mordida y de qué alternativa se adapta mejor a su caso.',
      },
      {
        question: '¿Cuánto dura un tratamiento de ortodoncia?',
        answer:
          'La duración depende de la complejidad del caso, los objetivos del tratamiento y el cumplimiento de los controles y de las indicaciones. Después de realizar los estudios, podemos darle una estimación.',
      },
      {
        question: '¿Voy a necesitar retenedores al finalizar el tratamiento?',
        answer:
          'Sí. Los retenedores ayudan a mantener la posición de los dientes después de la ortodoncia. Pueden ser fijos o removibles. El profesional le indicará cuál utilizar y cómo cuidarlo.',
      },
    ],
  },
  {
    id: 'implantes-dentales',
    number: '03',
    name: 'Implantes dentales',
    description: 'Reposición de piezas perdidas con una planificación previa detallada.',
    reason: 'Implantes dentales',
    seoTitle: 'Implantes dentales en Montevideo',
    seoDescription:
      'Implantes dentales con planificación previa en Haskel Socolovsky Odontología, Av. Sarmiento 2553, Montevideo.',
    detail:
      'La reposición con implantes se planifica junto con el área de rehabilitación, para recuperar función y estabilidad a largo plazo.',
    professionalId: 'carlos-haskel',
    faqs: [
      {
        question: '¿Se puede colocar un implante para reemplazar un solo diente?',
        answer:
          'Sí. Un implante puede servir de soporte para una corona que reemplaza un diente ausente. Para determinar si es una alternativa adecuada, evaluamos el espacio disponible, el hueso, la salud de las encías y la mordida.',
      },
      {
        question: '¿Puedo colocarme un implante si tengo poco hueso?',
        answer:
          'En algunos casos es posible aumentar el volumen de hueso mediante un injerto. La evaluación clínica y los estudios de imagen permiten determinar si hace falta, en qué momento conviene realizarlo y qué otras opciones existen.',
      },
      {
        question: '¿Pueden colocarme el implante y el diente el mismo día?',
        answer:
          'En casos seleccionados, el implante puede recibir una corona provisoria el día de la cirugía. La decisión depende de factores como su estabilidad al colocarlo, las características del sitio y la mordida. La restauración definitiva se planifica según la evolución del caso.',
      },
      {
        question: '¿Los implantes necesitan controles después del tratamiento?',
        answer:
          'Sí. La higiene diaria y los controles profesionales ayudan a cuidar los tejidos que rodean el implante. En esos controles también se revisa la corona o prótesis y se ajusta la frecuencia de seguimiento según el riesgo de cada paciente.',
      },
    ],
  },
  {
    id: 'blanqueamiento',
    number: '04',
    name: 'Blanqueamiento',
    description:
      'Aclaramiento del tono dental bajo supervisión profesional, preservando la salud del esmalte.',
    reason: 'Blanqueamiento',
    seoTitle: 'Blanqueamiento dental en Montevideo',
    seoDescription:
      'Blanqueamiento dental bajo supervisión profesional en la clínica de Av. Sarmiento 2553, Pocitos, Montevideo.',
    detail:
      'El blanqueamiento se indica tras una evaluación clínica, para aclarar el tono dental cuidando la salud del esmalte.',
    faqs: [
      {
        question: '¿El blanqueamiento puede causar sensibilidad?',
        answer:
          'Sí. Puede aparecer sensibilidad dental transitoria durante el tratamiento o poco después. Si ya tiene sensibilidad, conviene evaluar su causa antes de comenzar. El odontólogo puede ajustar el protocolo según su respuesta.',
      },
      {
        question: '¿El blanqueamiento aclara las coronas, las carillas o las restauraciones?',
        answer:
          'El blanqueamiento aclara los dientes naturales. Las coronas, las carillas y las restauraciones conservan su color. Si alguna es visible al sonreír, conviene tenerla en cuenta al planificar el tratamiento.',
      },
      {
        question: '¿Cuánto dura el resultado del blanqueamiento?',
        answer:
          'La duración varía según el tipo de mancha, la respuesta al tratamiento y los hábitos de cada persona. En la consulta le explicaremos qué resultado es razonable esperar y cómo mantenerlo.',
      },
      {
        question: '¿Se puede realizar el blanqueamiento en casa?',
        answer:
          'Sí. Una opción es el blanqueamiento domiciliario supervisado por el odontólogo. Se realiza con cubetas y un gel indicado para su caso. Antes de comenzar, le explicaremos cómo aplicarlo, durante cuánto tiempo y qué hacer si aparece sensibilidad.',
      },
    ],
  },
  {
    id: 'rehabilitacion-oral',
    number: '05',
    name: 'Rehabilitación oral',
    description: 'Planes integrales para recuperar la función y la estética.',
    reason: 'Rehabilitación oral',
    seoTitle: 'Rehabilitación oral en Montevideo',
    seoDescription:
      'Planes de rehabilitación oral e implantes en Haskel Socolovsky Odontología, clínica en Pocitos, Montevideo.',
    detail:
      'Cuando el caso involucra varias especialidades, el equipo elabora un plan conjunto con un profesional de referencia.',
    professionalId: 'carlos-haskel',
    faqs: [
      {
        question: '¿Cuál es la diferencia entre una corona y un puente?',
        answer:
          'Una corona cubre un diente que necesita recuperar su forma o función. También puede colocarse sobre un implante para reemplazar un diente. Un puente repone uno o más dientes ausentes y puede apoyarse en dientes vecinos o en implantes.',
      },
      {
        question: '¿Qué opciones existen si me faltan varios dientes?',
        answer:
          'Según el caso, pueden considerarse puentes fijos, prótesis removibles o rehabilitaciones sobre implantes. En la consulta le explicaremos qué alternativas son viables y qué cuidados requiere cada una.',
      },
      {
        question: '¿Voy a necesitar una restauración provisoria?',
        answer:
          'Cuando la rehabilitación se realiza en etapas, puede indicarse una restauración provisoria para proteger los dientes preparados o mantener la estética y la función durante el tratamiento.',
      },
    ],
  },
  {
    id: 'endodoncia',
    number: '06',
    name: 'Endodoncia',
    description: 'Tratamientos de conducto orientados a conservar la pieza dental propia.',
    reason: 'Endodoncia',
    seoTitle: 'Endodoncia en Montevideo',
    seoDescription:
      'Tratamientos de conducto en Haskel Socolovsky Odontología. Conservamos la pieza propia siempre que sea posible.',
    detail:
      'La endodoncia forma parte del enfoque integral de la clínica: conservar la pieza propia cuando el diagnóstico lo permite.',
    professionalId: 'adriana-gaspar',
    faqs: [
      {
        question: '¿Cómo sé si necesito un tratamiento de conducto?',
        answer:
          'El dolor espontáneo, la sensibilidad al frío o al calor que persiste después del estímulo y la molestia al morder son motivos de consulta. Un diente también puede necesitar tratamiento sin causar dolor. La indicación se determina mediante el examen clínico, las pruebas del diente y las radiografías que correspondan.',
      },
      {
        question: '¿El tratamiento de conducto es doloroso?',
        answer:
          'Habitualmente se realiza con anestesia local para que el procedimiento sea más cómodo. Después puede aparecer sensibilidad al morder durante algunos días. El equipo le explicará qué puede esperar y cuándo conviene consultar.',
      },
      {
        question: '¿Cuántas sesiones requiere una endodoncia?',
        answer:
          'Puede realizarse en una o más sesiones. El número depende del diente, de la complejidad de sus conductos y de si se trata de un primer tratamiento o de la repetición de uno anterior.',
      },
      {
        question: '¿Siempre es necesario colocar una corona después de una endodoncia?',
        answer:
          'La restauración definitiva se elige según el diente y la cantidad de estructura sana que queda. En algunas piezas puede ser suficiente una restauración directa. En otras, una restauración que cubra la superficie de masticación ayuda a proteger el diente frente a las fuerzas de la mordida.',
      },
    ],
  },
  {
    id: 'periodoncia',
    number: '07',
    name: 'Periodoncia',
    description: 'Diagnóstico y tratamiento de las encías y de los tejidos que sostienen los dientes.',
    reason: 'Periodoncia',
    seoTitle: 'Periodoncia en Montevideo',
    seoDescription:
      'Diagnóstico y tratamiento de encías en Haskel Socolovsky Odontología, Av. Sarmiento 2553, Montevideo.',
    detail:
      'El cuidado de las encías es la base de cualquier tratamiento duradero; por eso la periodoncia se coordina con el resto del plan clínico.',
    professionalId: 'denise-haskel',
    faqs: [
      {
        question: '¿Es normal que me sangren las encías al cepillarme?',
        answer:
          'El sangrado frecuente al cepillarse o al limpiarse entre los dientes puede ser un signo de inflamación de las encías. Si ocurre conviene realizar una evaluación periodontal, aunque no haya dolor.',
      },
      {
        question: '¿Cuál es la diferencia entre gingivitis y periodontitis?',
        answer:
          'En la gingivitis, la encía está inflamada sin que esa inflamación haya causado pérdida del soporte del diente. En la periodontitis, la enfermedad afecta los tejidos que sostienen el diente y puede producir pérdida de hueso. El examen periodontal permite distinguirlas.',
      },
      {
        question: '¿Una limpieza dental de rutina sirve para tratar la periodontitis?',
        answer:
          'La periodontitis suele requerir un tratamiento por etapas. Este incluye mejorar la higiene diaria, controlar los factores de riesgo y eliminar los depósitos bacterianos por debajo de la encía. Después se reevalúa la respuesta para definir si hace falta tratamiento adicional y planificar los controles.',
      },
      {
        question: '¿Por qué se me están retrayendo las encías?',
        answer:
          'La retracción puede tener distintas causas y dejar expuesta parte de la raíz del diente. En la consulta evaluamos el estado de la encía, su grosor, la posición del diente y los hábitos de higiene para identificar qué factores pueden estar influyendo y qué opciones existen.',
      },
      {
        question: '¿Se puede tratar la periodontitis si ya perdí hueso?',
        answer:
          'Sí. El tratamiento busca controlar la inflamación, limitar la pérdida adicional de soporte y conservar los dientes cuando es posible. En ciertos defectos puede considerarse un tratamiento regenerativo. La indicación y el pronóstico se establecen después de evaluar cada diente.',
      },
    ],
  },
  {
    id: 'cirugia-maxilofacial',
    number: '08',
    name: 'Cirugía maxilofacial',
    description: 'Extracciones complejas, terceros molares y procedimientos de cirugía oral.',
    reason: 'Cirugía maxilofacial',
    seoTitle: 'Cirugía maxilofacial en Montevideo',
    seoDescription:
      'Cirugía oral y maxilofacial en Pocitos: extracciones complejas, terceros molares y procedimientos quirúrgicos.',
    detail:
      'Los procedimientos quirúrgicos se indican con claridad antes y después de cada intervención, en coordinación con el equipo tratante.',
    professionalId: 'ramiro-betancor',
    faqs: [
      {
        question: '¿Es necesario extraer todas las muelas de juicio?',
        answer:
          'La indicación se define según la posición de la muela y si hay problemas como infecciones repetidas, caries o daño al diente vecino. Una muela de juicio sana y sin signos de enfermedad puede mantenerse bajo control.',
      },
      {
        question: '¿Qué estudios pueden ser necesarios antes de una extracción?',
        answer:
          'Según el examen, puede indicarse una radiografía para evaluar la posición del diente y su relación con las estructuras cercanas. Se solicitan estudios adicionales cuando esa información puede cambiar la planificación.',
      },
      {
        question: '¿Cuánto demora la recuperación después de extraer una muela de juicio?',
        answer:
          'La recuperación depende de la complejidad de la extracción. Durante los primeros días puede haber molestias, inflamación o dificultad para abrir completamente la boca. Antes de la cirugía, el equipo le explicará cuándo podrá retomar sus actividades y qué signos requieren una consulta.',
      },
      {
        question: '¿Qué debo informar antes de una cirugía?',
        answer:
          'Informe qué medicamentos toma, incluidas las medicaciones de venta libre y los suplementos. También es importante mencionar alergias, enfermedades y antecedentes de sangrado o reacciones a la anestesia. Con esa información, el profesional puede planificar el procedimiento y las indicaciones previas.',
      },
    ],
  },
];

export function getTreatment(id: string) {
  return treatments.find((treatment) => treatment.id === id);
}
