import Sidebar from "../../components/layouts/Sidebar/Sidebar";
import Navbar from "../../components/layouts/Navbar/Navbar";

import styles from "./AdminLayout.module.css";

function AdminLayout({ children }) {
  return (
    <div className={styles.layout}>
      <Sidebar />

      <div className={styles.main}>
        <Navbar />

        <div className={styles.content}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;