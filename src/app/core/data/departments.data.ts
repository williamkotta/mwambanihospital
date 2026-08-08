export interface DepartmentItem {
  id: string;
  icon: string;
  nameKey: string;
  subtitleKey: string;
  descKey: string;
  color: string;
  image: string;
  subServices: string[];
}

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'opd-ipd',
    icon: 'stethoscope',
    nameKey: 'departments.opdipd.name',
    subtitleKey: 'departments.opdipd.subtitle',
    descKey: 'departments.opdipd.desc',
    color: '#0B5FA5',
    image: 'assets/images/departments/outpatient.jpg',
    subServices: ['General Consultation', 'Ward Admission', 'Nursing Care', 'Follow-up Treatment'],
  },
  {
    id: 'radiology',
    icon: 'radiology',
    nameKey: 'departments.radiology.name',
    subtitleKey: 'departments.radiology.subtitle',
    descKey: 'departments.radiology.desc',
    color: '#6C5CE7',
    image: 'assets/images/departments/radiology.jpg',
    subServices: ['X-Ray Imaging', 'Ultrasound Scanning'],
  },
  {
    id: 'laboratory',
    icon: 'biotech',
    nameKey: 'departments.laboratory.name',
    subtitleKey: 'departments.laboratory.subtitle',
    descKey: 'departments.laboratory.desc',
    color: '#16A34A',
    image: 'assets/images/departments/laboratory.jpg',
    subServices: ['Chemistry', 'Microbiology', 'Histopathology', 'Parasitology'],
  },
  {
    id: 'rch',
    icon: 'family_restroom',
    nameKey: 'departments.rch.name',
    subtitleKey: 'departments.rch.subtitle',
    descKey: 'departments.rch.desc',
    color: '#F2B705',
    image: 'assets/images/departments/rch.jpg',
    subServices: ['Antenatal & Postnatal Care', 'Safe Delivery', 'Child Health & Growth Monitoring'],
  },
];
