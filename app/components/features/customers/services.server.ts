import { collection, query, getDocs, addDoc, updateDoc, doc, where } from "firebase/firestore";
import { db, standardFields } from "~/lib/firebase";
import type { Customer, NewCustomer } from "./types";

const COLLECTION = "customers";

export const CustomerService = {
  async getAll(): Promise<Customer[]> {
    const q = query(collection(db, COLLECTION), where("deleted", "==", false));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Customer));
  },

  async create(data: NewCustomer) {
    return await addDoc(collection(db, COLLECTION), {
      ...data,
      ...standardFields(),
    });
  },

  async update(id: string, data: Partial<NewCustomer>) {
    const ref = doc(db, COLLECTION, id);
    return await updateDoc(ref, {
      ...data,
      modified_on: new Date(),
    });
  },

  async softDelete(id: string) {
    const ref = doc(db, COLLECTION, id);
    return await updateDoc(ref, { deleted: true });
  }
};
