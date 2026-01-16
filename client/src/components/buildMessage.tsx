import styles from './buildMessage.module.css'
import MsgBubble from './msgBubble'
import ProfilePic from './profilePic'


type props = {message: string, profilePic: string, isSender: boolean}
const BuildMessage = ({message, profilePic, isSender} : props) =>{
    return(
        <div className={isSender ? styles.containerSender : styles.containerOther}>
            <div className={styles.message}>
            <MsgBubble message= {message}/>
            </div>
            <div>
            <ProfilePic profilePic={profilePic}/>
            </div>
        </div>
    )
}

export default BuildMessage;