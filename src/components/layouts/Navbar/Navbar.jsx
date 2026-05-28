import styles from "./Navbar.module.css";
import { FaBell, FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <div className={styles.navbar}>
      <input
        type="text"
        placeholder="Search..."
        className={styles.search}
      />

      <div className={styles.rightSection}>
        <FaBell className={styles.icon} />
        <FaUserCircle className={styles.icon} />
      </div>
    </div>
  );
}

export default Navbar;