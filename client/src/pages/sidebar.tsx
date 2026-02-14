import DisplayUser from "../components/sidebar/displayUser";
import styles from "./sidebar.module.css";
import chats from "../components/sidebar/chatListFakeData";
import ChatRender from "../components/sidebar/chatRender";

/* Sidebar format:
User profile picture and name
Search in chats?
Break line-
List of chats */

const Sidebar = () => {
  
    return (
    <div className={styles.chatSidebar}>
        <div className={styles.details}>
        <DisplayUser/>
        <input type="text" placeholder="Search chats..." />
        <hr />
        <h2>Conversations</h2>
        </div>
        <div className={styles.chatList}>
        {chats.map((chat, index) => (
            <ChatRender
            key={index}
            id={chat.id}
            title={chat.title}
            chatPictureURL={chat.chatPictureURL}
            lastMessage={chat.lastMessage}
            />
        ))}
        </div>
    </div>
    
)}

export default Sidebar;
