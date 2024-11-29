import { useEffect } from "react";
import ChatInputSection from "../chat-input-section/ChatInputSection";
import Header from "../header/Header";
import Messages from "../messages/Messages";

import styles from "./selected-chat.module.scss";
import { useStore } from "../../store/store";
import { IStore } from "../../store/IStore";
import { conversationService } from "../../services/conversion/ConversationService";
// import { Thing, Header } from "@common/shared";

const SelectedChat = () => {
  const currentConversation = useStore((state: IStore) => state.conversation);
  const setConversation = useStore((state: IStore) => state.setConversation);

  const setMessages = useStore((state: IStore) => state.setMessages);

  /**
   * LIFECYCLE
   */
  useEffect(() => {
    const getMessages = async () => {
      let messages = await conversationService.getMessages(
        currentConversation!.conversationId!
      );

      setMessages(messages);
      console.log("Messages===>", messages);
    };

    const getConversation = async () => {
      let conversation = await conversationService.getConversation(
        currentConversation!
      );

      let updatedConversation = {
        senderId: currentConversation?.senderId!,
        receiverId: currentConversation?.receiverId!,
        conversationId: conversation?._id,
      };

      // console.log("Updated Conversation===>", updatedConversation);

      setConversation(updatedConversation);
      // console.log("Conversation===>", conversation);
      // console.log("currentConversation===>", currentConversation);
      if (currentConversation?.conversationId) await getMessages();
    };

    setTimeout(() => {
      getConversation();
    }, 100);
  }, [currentConversation?.conversationId]);

  return (
    <div>
      <Header />
      <Messages />
      <ChatInputSection />
    </div>
  );
};

export default SelectedChat;
