import styles from './profilePic.module.css'

type props = {profilePic: string}

const ProfilePic = ({profilePic}: props)=>{
    return(
            <img src={profilePic} alt='profile picture' className={styles.pic} />
    )
}

export default ProfilePic;