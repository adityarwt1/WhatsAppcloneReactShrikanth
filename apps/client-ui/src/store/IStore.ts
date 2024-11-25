export interface ICredentials {
  given_name: string;
}

export interface IStore {
  credentials: ICredentials;
  setCredentials: (newCredentials: any) => void;
}
