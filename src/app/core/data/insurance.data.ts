export interface InsuranceItem {
  id: string;
  name: string;
  logo: string | null;
  icon?: string;
}

export const INSURANCE: InsuranceItem[] = [
  { id: 'nhif', name: 'NHIF', logo: 'assets/insurance/nhif.jpeg' },
  { id: 'shanta', name: 'SHANTA', logo: 'assets/insurance/shanta.png' },
  { id: 'nssf', name: 'NSSF', logo: 'assets/insurance/nssf.jpeg' },
  { id: 'cash', name: 'Cash Payment', logo: null, icon: 'payments' },
];
