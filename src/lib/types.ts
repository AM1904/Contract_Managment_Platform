export type FieldType = 'text' | 'date' | 'signature' | 'checkbox';

export interface Field {
  id: string;
  type: FieldType;
  label: string;
  position: { x: number; y: number };
  required?: boolean;
  placeholder?: string;
}

export interface Blueprint {
  id: string;
  name: string;
  description?: string;
  fields: Field[];
  createdAt: string;
  updatedAt: string;
}

export type ContractStatus = 'created' | 'approved' | 'sent' | 'signed' | 'locked' | 'revoked';

export interface StatusChange {
  status: ContractStatus;
  timestamp: string;
  note?: string;
}

export interface Contract {
  id: string;
  name: string;
  blueprintId: string;
  blueprintName: string;
  status: ContractStatus;
  fieldValues: Record<string, string | boolean>;
  createdAt: string;
  updatedAt: string;
  statusHistory: StatusChange[];
}
