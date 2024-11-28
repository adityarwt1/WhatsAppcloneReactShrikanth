import { create } from "zustand";
import { ICredentials, IStore } from "./IStore";

export const useStore = create<IStore>((set) => ({
  credentials: {
    name: "",
    given_name: "Shrikanth",
    email: "shrikanthsp22@gmail.com",
    sub: "100862940514861011415",
    picture:
      "https://lh3.googleusercontent.com/a/ACg8ocI3utg5ppH18592-WF3IYkBATpwsobcQw_roovCE36tIQM7QIg=s96-c",
  } as ICredentials,
  // credentials: null,

  setCredentials: (newCredentials: any) =>
    set((state: IStore) => ({ credentials: newCredentials })),

  profileView: false,
  setProfileView: (profileView: boolean) =>
    set((state: IStore) => ({ profileView })),
  users: [
    {
      _id: "67474a77fa362497c6b95643",
      aud: "569156970986-0unjbeakh8u7leinuuv08git6ghv2otm.apps.googleusercontent.com",
      azp: "569156970986-0unjbeakh8u7leinuuv08git6ghv2otm.apps.googleusercontent.com",
      email: "shrikanthsp22@gmail.com",
      email_verified: true,
      exp: 1732728966,
      family_name: "P S",
      given_name: "Shrikanth",
      iat: 1732725366,
      iss: "https://accounts.google.com",
      jti: "4b8e0696074f35a37e4e527e33ae007988e8cba2",
      name: "Shrikanth P S",
      nbf: 1732725066,
      picture:
        "https://lh3.googleusercontent.com/a/ACg8ocI3utg5ppH18592-WF3IYkBATpwsobcQw_roovCE36tIQM7QIg=s96-c",
      sub: "100862940514861011415",
      __v: 0,
    },
    {
      _id: "6747541e733a232a7319ed34",
      aud: "569156970986-a7t6oop82hn5g0b6l6kom72g999bbjt8.apps.googleusercontent.com",
      azp: "569156970986-a7t6oop82hn5g0b6l6kom72g999bbjt8.apps.googleusercontent.com",
      email: "psshrikanth221996@gmail.com",
      email_verified: true,
      exp: 1732731437,
      family_name: "PS",
      given_name: "Shrikanth",
      iat: 1732727837,
      iss: "https://accounts.google.com",
      jti: "3ab2198712dad31a26c1e01fefae4334c4cf78f7",
      name: "Shrikanth PS",
      nbf: 1732727537,
      picture:
        "https://lh3.googleusercontent.com/a/ACg8ocImm7ySakTaVaHLUFGjZul3q4rVS7SHt7C30XNw3aiOxBQmuLpw=s96-c",
      sub: "115918186544771140201",
      __v: 0,
    },
    {
      _id: "674761f1733a232a7319ed6f",
      aud: "569156970986-a7t6oop82hn5g0b6l6kom72g999bbjt8.apps.googleusercontent.com",
      azp: "569156970986-a7t6oop82hn5g0b6l6kom72g999bbjt8.apps.googleusercontent.com",
      email: "shrikanthps02@gmail.com",
      email_verified: true,
      exp: 1732734976,
      family_name: "PS",
      given_name: "Shrikanth",
      iat: 1732731376,
      iss: "https://accounts.google.com",
      jti: "632d074e1a6e7960030588b0be34257770be2961",
      name: "Shrikanth PS",
      nbf: 1732731076,
      picture:
        "https://lh3.googleusercontent.com/a/ACg8ocIQ57OENwFrF060W2EnGiMSAXasIgclYmDvnd4hjvwwlHwj-g=s96-c",
      sub: "106209473521537141253",
      __v: 0,
    },
  ],
  setUsers: (users: ICredentials[]) => set((state: IStore) => ({ users })),
  // Selected chat
  selectedChat: null,
  setSelectedChat: (selectedChat: ICredentials | null) =>
    set((state: IStore) => ({ selectedChat })),
}));
