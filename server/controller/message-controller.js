import Message from "../model/Message.js";
import Conversation from "../model/Conversation.js";

export const addNewMessage = async (request, response) => {
  try {
    const newMessage = request.body?.message;
    
    if (!newMessage || !newMessage.conversationId || !newMessage.senderId || !newMessage.receiverId || !newMessage.text) {
      return response.status(400).json({ error: "Missing required message fields" });
    }

    const message = new Message(newMessage);
    await message.save();

    await Conversation.findByIdAndUpdate(newMessage.conversationId, {
      message: newMessage.text,
    });

    return response.status(200).json({ message: "Message added successfully", data: message });
  } catch (error) {
    console.error("Error adding message:", error);
    return response.status(500).json(error);
  }
};

export const getMessages = async (request, response) => {
  try {
    const conversationId = request.params.id;
    
    if (!conversationId) {
      return response.status(400).json({ error: "Conversation ID is required" });
    }

    const messages = await Message.find({ conversationId }).sort({ createdAt: 1 });

    return response.status(200).json(messages);
  } catch (error) {
    console.error("Error getting messages:", error);
    return response.status(500).json(error);
  }
};
