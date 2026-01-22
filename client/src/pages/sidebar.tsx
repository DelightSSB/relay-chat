import DisplayUser from "../components/sidebar/displayUser";
import styles from "./sidebar.module.css";

/* Sidebar format:
User profile picture and name
Search in chats?
Break line-
List of chats */

const Sidebar = () => {
  
    return (
    <div className={styles.chatSidebar}>
        <DisplayUser/>
        <input type="text" placeholder="Search chats..." />
        <hr />
        <p>List of chats will be rendered here</p>
    </div>
    
)}

export default Sidebar;
