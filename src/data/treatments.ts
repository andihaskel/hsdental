export interface Treatment {
  id: string;
  number: string;
  name: string;
  description: string;
  reason: string;
  /** SEO title suffix focus — kept short and local. */
  seoTitle: string;
  seoDescription: string;
  /** Extra paragraph for the treatment page; grounded in clinic facts only. */
  detail: string;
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
  },
];

export function getTreatment(id: string) {
  return treatments.find((treatment) => treatment.id === id);
}
