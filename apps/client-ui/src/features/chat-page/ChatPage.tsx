import React from "react";
import { IStore } from "../../store/IStore";
import { useStore } from "../../store/store";
import DefaultChatPage from "../default-chat-page/DefaultChatPage";
import styles from "./chat-page.module.scss";
import { AddUserService } from "../../services/add-user/AddUserService";

const ChatPage = () => {
  // const credentials = useStore((state: IStore) => state.credentials);

  return (
    <>
      <div className={styles.container}>
        <DefaultChatPage />
      </div>
    </>
  );
};

export default ChatPage;
