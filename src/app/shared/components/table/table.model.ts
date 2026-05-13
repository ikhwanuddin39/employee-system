export interface TableColumn {
   key: string;
   label: string;
   sortable?: boolean;
}

export type TableRow = Record<string, unknown>;