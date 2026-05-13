import { Employee } from '@models/employee.model';
import { GROUPS_DATA } from './groups.data';

const FIRST_NAMES = [
   'Andi', 'Budi', 'Citra', 'Dewi', 'Eko',
   'Fajar', 'Gita', 'Hendra', 'Indah', 'Joko',
   'Kartika', 'Lina', 'Murti', 'Nina', 'Oki',
   'Putri', 'Rizky', 'Sari', 'Tono', 'Umi',
];

const LAST_NAMES = [
   'Santoso', 'Wijaya', 'Kusuma', 'Pratama', 'Hidayat',
   'Rahayu', 'Susanto', 'Utama', 'Wibowo', 'Nugroho',
];

const STATUSES: Array<'Active' | 'Inactive'> = ['Active', 'Inactive'];

function randomDate(start: Date, end: Date): Date {
   return new Date(
      start.getTime() + Math.random() * (end.getTime() - start.getTime())
   );
}

function generateEmployees(count: number): Employee[] {
   return Array.from({ length: count }, (_, i) => {
      const firstName = FIRST_NAMES[i % FIRST_NAMES.length];
      const lastName = LAST_NAMES[i % LAST_NAMES.length];
      const index = i + 1;

      return {
         id: `emp-${String(index).padStart(3, '0')}`,
         username: `${firstName.toLowerCase()}${index}`,
         firstName,
         lastName,
         email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${index}@company.com`,
         birthDate: randomDate(new Date(1970, 0, 1), new Date(2000, 11, 31)),
         basicSalary: Math.floor(Math.random() * 15_000_000) + 3_000_000,
         status: STATUSES[i % 2],
         group: GROUPS_DATA[i % GROUPS_DATA.length],
         description: `Employee ${firstName} ${lastName} — position ${index}`,
      };
   });
}

export const EMPLOYEES_DATA: Employee[] = generateEmployees(100);