import "./App.css";
import { GoogleOAuthProvider } from "@react-oauth/google";
import ChatWrapper from "./features/chat-wrapper/ChatWrapper";
import { Thing } from "@common/shared";

function App() {
  const GOOGLE_CLIENT_ID =
    "569156970986-0unjbeakh8u7leinuuv08git6ghv2otm.apps.googleusercontent.com";
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <ChatWrapper />
    </GoogleOAuthProvider>
  );
}

export default App;
