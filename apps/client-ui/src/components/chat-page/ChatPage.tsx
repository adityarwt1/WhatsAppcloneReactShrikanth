import { IStore } from "../../store/IStore";
import { useStore } from "../../store/store";
import styles from "./chat-page.module.scss";

const ChatPage = () => {
  const credentials = useStore((state: IStore) => state.credentials);
  return (
    <>
      <div className={styles.container}>ChatPage</div>
    </>
  );
};

export default ChatPage;
