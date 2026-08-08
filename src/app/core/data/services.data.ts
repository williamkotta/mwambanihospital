export interface ServiceItem {
  id: string;
  icon: string;
  nameKey: string;
  descKey: string;
  color: string;
}

export const SERVICES: ServiceItem[] = [
  { id: 'outpatient', icon: 'clinical_notes', nameKey: 'services.outpatient.name', descKey: 'services.outpatient.desc', color: '#0B5FA5' },
  { id: 'inpatient', icon: 'bed', nameKey: 'services.inpatient.name', descKey: 'services.inpatient.desc', color: '#063A66' },
  { id: 'laboratory', icon: 'biotech', nameKey: 'services.laboratory.name', descKey: 'services.laboratory.desc', color: '#16A34A' },
  { id: 'radiology', icon: 'radiology', nameKey: 'services.radiology.name', descKey: 'services.radiology.desc', color: '#6C5CE7' },
  { id: 'rch', icon: 'family_restroom', nameKey: 'services.rch.name', descKey: 'services.rch.desc', color: '#F2B705' },
  { id: 'pharmacy', icon: 'pill', nameKey: 'services.pharmacy.name', descKey: 'services.pharmacy.desc', color: '#E63946' },
];
