import React from "react";
import styles from "./messages.module.scss";
import { useStore } from "../../store/store";
import Message from "../message/Message";
import { IMessage } from "../../store";

const Messages = () => {
  const messages = useStore((state) => state.messages);

  const [newMessage, setNewMessage] = React.useState<IMessage>();
  const setMessages = useStore((state) => state.setMessages);
  const credentials = useStore((state) => state.credentials);
  const conversation = useStore((state) => state.conversation);
  const socket = useStore((state) => state.socket);

  React.useEffect(() => {
    socket?.current?.on("getMessage", (data: IMessage) => {
      setNewMessage(data);
    });
  }, []);

  React.useEffect(() => {
    const el = document.querySelector(`.${styles.wrapper}`);
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  React.useEffect(() => {
    if (newMessage) {
      if (
        newMessage.receiverId === credentials?.sub &&
        newMessage.conversationId === conversation?.conversationId
      ) {
        setMessages([...messages, newMessage]);
        setNewMessage(undefined);
      }
    }
  }, [newMessage, credentials?.sub, conversation?.conversationId, messages, setMessages]);

  return (
    <div className={styles.wrapper}>
      {messages.map((message, index) => (
        <React.Fragment key={index}>
          {message.senderId === credentials?.sub ? (
            <div className={styles.sent}>
              <Message type="SENT" message={message} />
            </div>
          ) : (
            <div className={styles.received}>
              <Message type="RECEIVED" message={message} />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Messages;
