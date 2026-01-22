import styles from './msgBubble.module.css'

type props = {message: string}
const MsgBubble =({message}: props) => {
    return (
        <>
        <p className={styles.msg}>{message}</p>
    </>
    )
}

export default MsgBubble;