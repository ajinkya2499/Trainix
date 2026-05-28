import styles from "./Sidebar.module.css";
import {
  FaHome,
  FaUsers,
  FaDumbbell,
  FaBoxOpen,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className={styles.sidebar}>
      <h2 className={styles.logo}>FIT ADMIN</h2>

      <ul className={styles.menu}>
        <li>
          <FaHome />
          Dashboard
        </li>

        <li>
          <FaUsers />
          Members
        </li>

        <li>
          <FaDumbbell />
          Trainers
        </li>

        <li>
          <FaBoxOpen />
          Products
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;