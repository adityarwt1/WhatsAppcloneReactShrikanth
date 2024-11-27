// import { HttpMethod } from "@common/shared";

interface IUser {
  id: string;
  name: string;
  email: string;
}

export class AddUserService {
  async addUser(user: IUser): Promise<IUser> {
    const response = await fetch("http://localhost:3333/api/users", {
      method: "POST",
      body: JSON.stringify(user),
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.json();
  }
}
