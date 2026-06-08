import type { FieldValue } from "firebase/firestore";

export interface StandardFields {
  created_on: FieldValue;
  modified_on: FieldValue | Date;
  deleted: boolean;
}

export interface Customer extends StandardFields {
  id: string;
  name: string;
  email: string;
  status: string;
}

export type NewCustomer = Omit<Customer, "id" | keyof StandardFields>;
