export interface DoctorItem {
  id: string;
  name: string;
  role: string;
  image: string;
  leadership?: boolean;
}

export const DOCTORS: DoctorItem[] = [
  { id: 'sanga', name: 'Dr. Fr. Gilbert Sanga', role: 'General Surgeon — Medical Officer-in-Charge', image: 'assets/team/sanga.jpg', leadership: true },
  { id: 'mpeli', name: 'Dr. Sr. Mpeli Mwakyelu', role: 'Obstetrics & Gynaecology', image: 'assets/team/mpeli.jpg', leadership: true },
  { id: 'denis', name: 'Dr. Imani Denis', role: 'Medical Doctor', image: 'assets/team/denis.jpg' },
  { id: 'hamadi', name: 'Dr. Hamadi Reli', role: 'Medical Doctor', image: 'assets/team/hamadi.jpg' },
  { id: 'vasco', name: 'Vasco Lupembe', role: 'Medical Doctor', image: 'assets/team/vasco.jpg' },
  { id: 'kalindu', name: 'Japhet Kalindu', role: 'Administrator', image: 'assets/team/kalindu.jpg' },
  { id: 'leonard', name: 'Leonard Mkulila', role: 'Accountant', image: 'assets/team/leonard.jpg' },
  { id: 'kalinga', name: 'Musa Kalinga', role: 'Pharmacist', image: 'assets/team/kalinga.jpg' },
  { id: 'ntyuki', name: 'Ferdinand Ntyuki', role: 'Patron', image: 'assets/team/ntyuki.jpg' },
  { id: 'deus', name: 'Deus Adili Ngogo', role: 'IT Officer', image: 'assets/team/deus.jpg' },
];
