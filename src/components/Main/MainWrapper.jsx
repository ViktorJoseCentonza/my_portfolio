import styles from "./MainWrapper.module.css";

function MainWrapper({ children }) {
    return <main className={styles.main}>{children}</main>;
}

export default MainWrapper;
