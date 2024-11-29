import React from "react";
import styles from "./messages.module.scss";
import { useStore } from "../../store/store";
import Message from "../message/Message";

const Messages = () => {
  const messages = useStore((state) => state.messages);
  const credentials = useStore((state) => state.credentials);

  React.useEffect(() => {
    const el = document.querySelector(`.${styles.wrapper}`);
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  return (
    <div className={styles.wrapper}>
      {messages.map((message, index) => (
        <>
          {message.senderId === credentials?.sub ? (
            <div className={styles.sent} key={index}>
              <Message type="SENT" message={message} />
            </div>
          ) : (
            <div className={styles.received} key={index}>
              <Message type="RECEIVED" message={message} />
            </div>
          )}
        </>
      ))}
    </div>
  );
};

export default Messages;
