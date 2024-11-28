import ChatInputSection from "../chat-input-section/ChatInputSection";
import Header from "../header/Header";
import Messages from "../messages/Messages";

import styles from "./selected-chat.module.scss";
// import { Thing, Header } from "@common/shared";

const SelectedChat = () => {
  return (
    <div>
      <Header />
      <Messages />
      <ChatInputSection />
    </div>
  );
};

export default SelectedChat;
