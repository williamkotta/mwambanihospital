export interface InsuranceItem {
  id: string;
  name: string;
  logo: string;
}

export const INSURANCE: InsuranceItem[] = [
  { id: 'nhif', name: 'NHIF', logo: 'assets/insurance/nhif.png' },
  { id: 'shanta', name: 'Shanta Gold', logo: 'assets/insurance/shanta-gold.png' },
  { id: 'nssf', name: 'NSSF', logo: 'assets/insurance/nssf.png' },
  { id: 'crdb', name: 'CRDB Bank', logo: 'assets/insurance/crdb.png' },
];
