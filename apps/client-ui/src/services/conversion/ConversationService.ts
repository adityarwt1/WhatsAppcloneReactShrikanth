import { IConversation } from "../../store";

const url = "http://localhost:8000";

class ConversationService {
  async setConversation(data: IConversation): Promise<void> {
    const response = await fetch(`${url}/conversation/add`, {
      method: "POST",
      body: JSON.stringify({
        data,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.json();
  }
}

const conversationService = new ConversationService();
export { conversationService };
