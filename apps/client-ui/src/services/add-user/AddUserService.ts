// import { HttpMethod } from "@common/shared";

import { ICredentials } from "../../store";

interface IUser {
  id: string;
  name: string;
  email: string;
}

const url = "http://localhost:8000";

export class AddUserService {
  async addUser(user: ICredentials): Promise<IUser> {
    const response = await fetch(`${url}/add`, {
      method: "POST",
      body: JSON.stringify({
        user,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.json();
  }
}
