import Conversation from "../model/Conversation.js";

export const createConversation = async (request, response) => {
  try {
    const senderId = request.body.senderId;
    const receiverId = request.body.receiverId;

    const doesConversationExist = await Conversation.findOne({
      members: { $all: [senderId, receiverId] },
    });

    if (doesConversationExist) {
      response.status(200).json("Conversation already exists");
      return;
    }

    const newConversation = new Conversation({
      members: [senderId, receiverId],
    });
    await newConversation.save();

    response.status(200).json("Conversation created successfully");
  } catch (error) {
    return response.status(500).json(error);
  }
};
