import styles from './profilePic.module.css'

type props = {profilePic: string}

const ProfilePic = ({profilePic}: props)=>{
    return(
            <img src={profilePic} alt="zelda" className={styles.pic} />
    )
}

export default ProfilePic;