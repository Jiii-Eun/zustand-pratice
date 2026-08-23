import { create } from "zustand";

export interface Contact {
  id: string;
  name: string;
  subName?: string;
  email?: string;
  phoneNumber: string;
  isFavorite: boolean;
  address?: string;
  note?: string;
}

function trimStrings<T extends object>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [
      key,
      typeof value === "string" ? value.trim() : value,
    ]),
  ) as T;
}

export const usePhoneBookStore = create<{
  phoneBook: Contact[];
  addPhoneBook: (contact: Contact, id: string) => void;
  updatePhoneBook: (contact: Contact, id: string) => void;
  deletePhoneBook: (id: string) => void;
}>((set) => ({
  phoneBook: [
    {
      id: "demo-1",
      name: "김지은",
      subName: "지은",
      phoneNumber: "010-1234-5678",
      email: "jieun@example.com",
      address: "서울시 강남구",
      note: "주말에만 연락",
      isFavorite: true,
    },
    {
      id: "demo-2",
      name: "박민수",
      subName: "",
      phoneNumber: "010-5555-1212",
      email: "minsu@example.com",
      address: "부산시 해운대구",
      note: "",
      isFavorite: false,
    },
  ],
  addPhoneBook: (contact: Contact, id: string) => {
    const trimmed = trimStrings({ ...contact, id });
    if (!trimmed.name.trim() || !trimmed.phoneNumber.trim()) return;
    set((state) => ({ phoneBook: [...state.phoneBook, trimmed] }));
  },
  updatePhoneBook: (contact: Contact, id: string) => {
    const trimmed = trimStrings({ ...contact, id });
    if (!trimmed.name.trim() || !trimmed.phoneNumber.trim()) return;

    set((state) => ({
      phoneBook: state.phoneBook.map((c) => (c.id === id ? trimmed : c)),
    }));
  },
  deletePhoneBook: (id: string) => {
    if (!id.trim()) return;

    set((state) => ({
      phoneBook: state.phoneBook.filter((c) => c.id !== id),
    }));
  },
}));
