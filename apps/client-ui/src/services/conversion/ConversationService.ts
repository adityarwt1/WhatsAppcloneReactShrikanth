import { Api } from "@common/shared";
import { IConversation, IMessage } from "../../store";

const url = "http://localhost:8000";

export interface IConversationResponse {
  createdAt: string;
  updatedAt: string;
  __v: number;
  _id: string;
  members: string[];
  message: string;
}

class ConversationService extends Api {
  async createConversation(data: {
    senderId: string;
    receiverId: string;
  }): Promise<void> {
    try {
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
    } catch (error) {
      console.error("Error creating conversation:", error);
      throw error;
    }
  }

  async getConversation(data: {
    senderId: string;
    receiverId: string;
  }): Promise<IConversationResponse> {
    try {
      const response = await fetch(`${url}/conversation/get`, {
        method: "POST",
        body: JSON.stringify({
          data,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.json();
    } catch (error) {
      throw error;
    }
  }

  async getAllConversations(data: {
    senderId: string;
    receiverId: string;
  }): Promise<IConversationResponse[]> {
    try {
      const response = await fetch(`${url}/conversation/all`, {
        method: "POST",
        body: JSON.stringify({
          data,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.json();
    } catch (error) {
      throw error;
    }
  }

  // Add message

  addNewMessage = async (message: IMessage) => {
    try {
      const response = await fetch(`${url}/message/add`, {
        method: "POST",
        body: JSON.stringify({
          message,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.json();
    } catch (error) {
      console.error("Error adding message:", error);
      throw error;
    }
  };

  // Get messages of a conversation
  getMessages = async (conversationId: string) => {
    try {
      let response = await fetch(`${url}/message/${conversationId}`);
      const data = await response.json();
      return data || [];
    } catch (error) {
      console.error("Error getting messages:", error);
      throw error;
    }
  };
}

const conversationService = new ConversationService();
export { conversationService };
