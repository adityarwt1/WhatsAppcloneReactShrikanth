import React from "react";
import { useStore } from "../../store/store";
import { IStore } from "../../store/IStore";
import LoginPage from "../login/Login";
import ChatContainer from "../chat/ChatContainer";

const ChatWrapper = () => {
  const credentials = useStore((state: IStore) => state.credentials);

  return <>{credentials ? <ChatContainer /> : <LoginPage />}</>;
};

export default ChatWrapper;
