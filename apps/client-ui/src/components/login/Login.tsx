import React from "react";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import styles from "./login.module.scss";
import icon from "../../assets/whatsApp.svg";
const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID";

const LoginPage: React.FC = () => {
  const handleLoginSuccess = (credentialResponse: any) => {
    console.log("Login Success:", credentialResponse);
  };

  const handleLoginFailure = () => {
    console.log("Login Failed");
  };

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div className={styles.container}>
        <div className={styles.box}>
          <img className={styles.logo} src={icon} alt="WhatsApp" />
          <h1>Log into WhatsApp Web</h1>
          <div>
            Message privately with friends and family using WhatsApp on your
            browser.
          </div>
          <hr />
          <GoogleLogin
            onSuccess={handleLoginSuccess}
            onError={handleLoginFailure}
          />
        </div>
      </div>
    </GoogleOAuthProvider>
  );
};

export default LoginPage;
