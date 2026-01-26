import BuildMessage from "../components/chat/buildMessage";
import zelda from "../assets/zelda.jpg";
import wattson from "../assets/wattson.jpg";
import styles from "./chat.module.css";
import TextInput from "../components/chat/inputBox";
import { useState, useEffect, useRef } from "react";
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
you could get the profilePicture finding the userID that matches senderID in allUsersInChat array
then getting the profile pic property
*/

/* In the future, the Chat() will take in the activeChatID, retrieve the entire chat object from the database,
use buildMessage(chat.messages) to build the messages, the be allowed to read the chat object for anything else*/
const socket = io("localhost:3000");
const Chat = () => {
  //Text area input logic
  const [chatMessages, setChatMessages] = useState([
    { message: "Hello World", sender: "server" },
  ]);
  const [message, setMessage] = useState("");
  const handleInputChange = (value: string) => {
    setMessage(value);
  };

  //Maybe move handleSend() logic to a custom hook later?
  const handleSend = () => {
    if (!message.trim()) {
      return;
    }
    const newMessage = {
      message: message,
      sender: socket.id,
    };
    socket.emit("send-message", newMessage);
    setMessage("");
  };

  useEffect(() => {
    socket.on(
      "received-message",
      (data: { message: string; sender: string }) => {
        setChatMessages((prev) => [...prev, data]);
      },
    );
    return () => {
      socket.off("received-message");
    };
  }, [socket]);
  
  //Auto scroll to bottom when new message is added
  const chatLogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!chatLogRef.current) return;
    chatLogRef.current.scrollTop = chatLogRef.current.scrollHeight;
  });

  return (
    <div className={styles.chatPage}>
      <h1>Relay-Chat</h1>
      <div className={styles.chatLog} ref={chatLogRef}>
        {/* Later this will run a for each loop of the messages array
            then run BuildMessage(message) */}
        <BuildMessage
          message="Test message 1."
          profilePic={zelda}
          isSender={false}
        />
        <BuildMessage
          message="Omg hello world! This is Wattson and I am so excited to meet you all! How are you!"
          profilePic={wattson}
          isSender={true}
        />
        {chatMessages.map((msg, index) => (
          <BuildMessage
            key={index}
            message={msg.message}
            profilePic={msg.sender === socket.id ? wattson : zelda}
            isSender={msg.sender === socket.id ? true : false}
          />
        ))}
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
