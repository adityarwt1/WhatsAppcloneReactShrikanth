import { create } from "zustand";
import { IStore } from "./IStore";

export const useStore = create<IStore>((set) => ({
  credentials: { given_name: "" },
  setCredentials: (newCredentials: any) =>
    set((state: IStore) => ({ credentials: newCredentials })),
}));
