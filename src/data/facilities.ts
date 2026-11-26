export interface FacilityImage {
  id: 'consultorio-rojo' | 'sala-atencion' | 'esterilizacion';
  tone: 'slate-light' | 'mist' | 'slate' | 'gray';
}

export const facilityRow: FacilityImage[] = [
  { id: 'sala-atencion', tone: 'slate' },
  { id: 'consultorio-rojo', tone: 'gray' },
  { id: 'esterilizacion', tone: 'slate-light' },
];
