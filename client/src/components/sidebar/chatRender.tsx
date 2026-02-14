import styles from "./chatRender.module.css";

//TODO: Accompany other attributes of chat object data structure

type props = {id: number,
    title: string,
    chatPictureURL: string,
    lastMessage: string
}
const ChatRender = ({id, title, chatPictureURL, lastMessage}: props) => {
    return(
        <button className={styles.container}>
            <div className={styles.title}>
            <img src={chatPictureURL} alt='profile picture' className={styles.pic} />
                <h3>{title}</h3>
            </div>
                <p className={styles.lastMessage}>{lastMessage}</p>
        </button>

    )
}

export default ChatRender;