import React from "react";
import styles from "./chat-input-section.module.scss";
import { FiPlus } from "react-icons/fi";
import { BsEmojiLaughing } from "react-icons/bs";
import { FaMicrophone } from "react-icons/fa";
import { platform } from "os";

const ChatInputSection = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.plus}>
        <FiPlus color="#adbac1" size={28} />
      </div>
      <div className={styles.search}>
        <BsEmojiLaughing color="#adbac1" size={18} />
        <input type="text" placeholder="Search" />
      </div>
      <div className={styles.mic}>
        <FaMicrophone color="#adbac1" size={18} />
      </div>
    </div>
  );
};

export default ChatInputSection;
