import BuildMessage from "../components/chat/buildMessage";
import zelda from "../assets/zelda.jpg";
import styles from "./chat.module.css";
import TextInput from "../components/chat/inputBox";
import { useState } from "react";
import messages from "./messages";
import io from "socket.io-client";

/* Chat object structure?
chatId: number
allUsersInChat: [{
userIDs: number,
profilePic: profilePictureURL
}]
messages: [{
message: string
sender: number (userID)
}]
all senderID will be an ID in the allUsersInChat array
if it isn't (a user was removed or left) then use a default picture
you could get the profilePicture by doing the sender.getProfilePicture
*/

/* In the future, the Chat() will take in the activeChatID, retrieve the entire chat object from the database,
use buildMessage(chat.messages) to build the messages, the be allowed to read the chat object for anything else*/
const socket = io("localhost:3000");
const Chat = () => {


  //Text area input logic
  const [message, setMessage] = useState("");
  const handleInputChange = (value: string) => {
    setMessage(value);
  };

  //Maybe move handleSend() logic to a custom hook later?
  const handleSend = () => {
    if (!message.trim()) {
      return;
    }
    socket.emit("send-message", message);
    setMessage("");
  };

  return (
    <div className={styles.chatPage}>
      <h1>Relay-Chat</h1>
      <div className={styles.chatLog}>
        {/* Later this will run a for each loop of the messages array
            then run BuildMessage(message) */}
            {messages.map((msg, index) => (
              <BuildMessage
                key={index}
                message={msg.message}
                profilePic={zelda}
                isSender={index % 2 === 0}
              />
            ))}

        <BuildMessage
          message="Hello World"
          profilePic={zelda}
          isSender={false}
        />
        <BuildMessage
          message="Omg hello world! This is zelda and I am so excited to meet you all! How are you!"
          profilePic={zelda}
          isSender={true}
        />
      </div>
      <TextInput
        value={message}
        onChange={handleInputChange}
        onSend={handleSend}
      />
    </div>
  );
};

export default Chat;
