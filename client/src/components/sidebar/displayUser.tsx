import wattson from "../../assets/wattson.jpg";
import styles from "./displayUser.module.css";
/* Receive the profile picture from sidebar.tsx */

const DisplayUser = () => {
  return (
  <div className={styles.dispUserContainer}>
    <img
    className={styles.profilePic}
      src={wattson}
      alt="Profile Picture"/>
    <h3>*Username Here*</h3>
  </div>

)};

export default DisplayUser;