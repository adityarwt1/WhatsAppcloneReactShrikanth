import { create } from "zustand";
import { ICredentials, IStore } from "./IStore";

export const useStore = create<IStore>((set) => ({
  credentials: null,
  /*

  {
    name: "",
    given_name: "Shrikanth",
    email: "shrikanthsp22@gmail.com",
    picture:
      "https://lh3.googleusercontent.com/a/ACg8ocI3utg5ppH18592-WF3IYkBATpwsobcQw_roovCE36tIQM7QIg=s96-c",
  } as ICredentials,

  */
  setCredentials: (newCredentials: any) =>
    set((state: IStore) => ({ credentials: newCredentials })),

  profileView: false,
  setProfileView: (profileView: boolean) =>
    set((state: IStore) => ({ profileView })),
  users: [],
  setUsers: (users: ICredentials[]) => set((state: IStore) => ({ users })),
}));
