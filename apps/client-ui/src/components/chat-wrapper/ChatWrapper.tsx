import React from "react";
import { useStore } from "../../store/store";
import { IStore } from "../../store/IStore";
import LoginPage from "../login/Login";
import Chat from "../chat/Chat";

const ChatWrapper = () => {
  const credentials = useStore((state: IStore) => state.credentials);

  return <>{!credentials ? <Chat /> : <LoginPage />}</>;
};

export default ChatWrapper;
