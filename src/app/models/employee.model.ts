export interface Employee {
   id: string;
   username: string;
   firstName: string;
   lastName: string;
   email: string;
   birthDate: Date;
   basicSalary: number;
   status: 'Active' | 'Inactive';
   group: string;
   description: string;
}

export interface SearchState {
   name: string;
   group: string;
}

export interface SortState {
   column: keyof Employee | null;
   direction: 'asc' | 'desc';
}

export interface PaginationState {
   currentPage: number;
   pageSize: number;
}