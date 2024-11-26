import { create } from "zustand";
import { IStore } from "./IStore";

export const useStore = create<IStore>((set) => ({
  credentials: null,
  setCredentials: (newCredentials: any) =>
    set((state: IStore) => ({ credentials: newCredentials })),
}));
