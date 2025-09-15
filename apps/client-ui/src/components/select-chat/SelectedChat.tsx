import { useEffect } from "react";
import ChatInputSection from "../chat-input-section/ChatInputSection";
import Header from "../header/Header";
import Messages from "../messages/Messages";

import styles from "./selected-chat.module.scss";
import { useStore } from "../../store/store";
import { IMessage, IStore } from "../../store/IStore";
import { conversationService } from "../../services/conversion/ConversationService";
import React from "react";
// import { Thing, Header } from "@common/shared";

const SelectedChat = () => {
  const [allMessages, setAllMessages] = React.useState<IMessage[]>([]);
  const currentConversation = useStore((state: IStore) => state.conversation);
  const setConversation = useStore((state: IStore) => state.setConversation);

  const setMessages = useStore((state: IStore) => state.setMessages);

  /**
   * LIFECYCLE
   */
  useEffect(() => {
    const getMessages = async () => {
      if (currentConversation?.conversationId) {
        let messages = await conversationService.getMessages(
          currentConversation.conversationId
        );

        setMessages(messages || []);
      }
    };

    const getConversation = async () => {
      if (currentConversation) {
        let conversation = await conversationService.getConversation(
          currentConversation
        );

        let updatedConversation = {
          senderId: currentConversation.senderId,
          receiverId: currentConversation.receiverId,
          conversationId: conversation?._id || null,
        };

        setConversation(updatedConversation);
        if (conversation?._id) {
          updatedConversation.conversationId = conversation._id;
          setConversation(updatedConversation);
          await getMessages();
        }
      }
    };

    if (currentConversation) {
      getConversation();
    }
  }, [currentConversation, setConversation, setMessages]);

  return (
    <div>
      <Header />
      <Messages />
      <ChatInputSection />
    </div>
  );
};

export default SelectedChat;
