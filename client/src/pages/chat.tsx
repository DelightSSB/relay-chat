import BuildMessage from "../components/chat/buildMessage";
import zelda from "../assets/zelda.jpg";
import wattson from "../assets/wattson.jpg";
import styles from "./chat.module.css";
import TextInput from "../components/chat/inputBox";
import { useState, useEffect, useRef } from "react";
import io from "socket.io-client";

/* Data Structure:
Chats, messages, and users will be stored in their own collections in MongoDB. 
This allows for optimization especially with storing larger chats and not having to store a lot of the same avatarURL

Chat{
members: [array of user references],],
chatPictureURL: string , <-- in 1to1 displays other persons avatar, in groups dispays selected group pic or default
lastMessage: string, <-- for sidebar preview
lastMessageAt: Date, <-- for sorting chats be most recent
}

Users{
displayName: string, <-- required
avatarURL: string, <-- starts as null
}

Messages{
chatId: reference to chatID. Use .populate to match this ID with chat object
senderId: reference to userID. Use .populate to match this ID with user object
messageText: string, <-- the individual message itself
}

Chats, Users, and Messages will are mongoose models with timestamps enabled
*/

/* In the future, the Chat() will take in the activeChatID and use it to retrieve the chat and messages object with their users.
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
      sender: socket.id, //TODO: change later to senderID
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
