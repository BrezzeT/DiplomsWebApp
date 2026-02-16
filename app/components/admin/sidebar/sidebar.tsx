import styles from "./sidebar.module.css"
import { LayoutDashboard, Users, Package, BarChart3, Settings, Layers } from "lucide-react"

export default function Sidebar() {
    return (
        <aside className={styles.container}>
            <div className={styles.logo}>
                <Layers size={24}/>
                <span className={styles.label}>Адмін Панель</span>
            </div>
            <nav className={styles.nav}></nav>
        </aside>
    )
}