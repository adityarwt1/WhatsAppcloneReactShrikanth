import styles from "./chat-list.module.scss";
import { RiChatNewFill } from "react-icons/ri";
import { IoEllipsisVertical } from "react-icons/io5";
import { IoSearchOutline } from "react-icons/io5";
import React from "react";
import { ICredentials, useStore } from "../../store";
import { IoMdArrowBack } from "react-icons/io";

const ChatList = () => {
  const [showDialog, setShowDialog] = React.useState(false);

  const isProfileView = useStore((state) => state.profileView);
  const setProfileView = useStore((state) => state.setProfileView);
  const credentials = useStore((state) => state.credentials);

  const handleOptionClick = () => {
    console.log("Option clicked");
    setShowDialog(!showDialog);
  };

  const handleBackClick = () => {
    setProfileView(false);
  };

  // Set the position of the option dialog based on the button position using ref
  const optionRef = React.useRef<HTMLDivElement>(null);
  const optionButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (showDialog) {
      const optionDialog = optionRef.current;
      const optionButton = optionButtonRef.current;

      const rect = optionButton?.getBoundingClientRect()!;
      if (optionDialog) {
        optionDialog.style.left = rect.left + "px";
        optionDialog.style.top = rect.bottom + "px";
      }
    }
  }, [showDialog]);

  return (
    <div className={styles.wrapper}>
      {!isProfileView ? (
        <>
          {/* Header */}
          <div className={styles.header}>
            <div className={styles.chats}>
              <h2>Chats</h2>
            </div>
            <div className={styles.tools}>
              <button className={styles.button}>
                <RiChatNewFill color="#adbac1" size={20} />
              </button>
              <button
                ref={optionButtonRef}
                onClick={handleOptionClick}
                className={styles.button}
              >
                <IoEllipsisVertical color="#adbac1" size={20} />
              </button>
              {showDialog && <OptionDialog ref={optionRef} />}
            </div>
          </div>
          {/* Search and filters */}
          <div className={styles.search}>
            <IoSearchOutline color="#adbac1" size={18} />{" "}
            <input type="text" placeholder="Search" />
          </div>
        </>
      ) : (
        <ProfileView
          handleBackClick={handleBackClick}
          credentials={credentials}
        />
      )}
    </div>
  );
};

const ProfileView = (props: {
  handleBackClick: () => void;
  credentials: ICredentials | null;
}) => {
  return (
    <div className={styles.profileView}>
      <div className={styles.headerWrapper}>
        <h2 className={styles.profile}>Profile</h2>
        <button className={styles.backButton} onClick={props.handleBackClick}>
          <IoMdArrowBack color="#adbac1" size={22} />
        </button>
      </div>
      <div className={styles.profilePicture}>
        {props.credentials?.picture && (
          <img
            // src={credentials?.picture}
            src={`https://lh3.googleusercontent.com/a/ACg8ocI3utg5ppH18592-WF3IYkBATpwsobcQw_roovCE36tIQM7QIg=s96-c`}
            alt="profile picture"
          />
        )}
      </div>
      <div className={styles.profileDetails}>
        <caption>Your name</caption>
        <h3>{props.credentials?.given_name}</h3>
        <p>{props.credentials?.email}</p>
        <p>
          This is not your username or PIN. This name will be visible to your
          WhatsApp contacts.
        </p>
      </div>
    </div>
  );
};

const OptionDialog = React.forwardRef<HTMLDivElement, {}>((props, ref) => {
  return (
    <div ref={ref} className={styles.optionDialog}>
      <button className={styles.optionButton}>Option 1</button>
      <button className={styles.optionButton}>Option 2</button>
      <button className={styles.optionButton}>Option 3</button>
    </div>
  );
});

export default ChatList;
