import React from "react";
import logo from "./logo.svg";
import "./App.css";
import LoginPage from "./components/login/Login";
import { GoogleOAuthProvider } from "@react-oauth/google";

function App() {
  const GOOGLE_CLIENT_ID =
    "569156970986-0unjbeakh8u7leinuuv08git6ghv2otm.apps.googleusercontent.com";
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <LoginPage />
    </GoogleOAuthProvider>
  );
}

export default App;
