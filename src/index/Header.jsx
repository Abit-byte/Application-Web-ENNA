import styles from './styles.module.css'

function Header() {
  return(
    <>
      <div className={styles.header}>
        <span className={styles.header_span}>
          <span>
            <h1 className={styles.name}>Lycée d'application de l'ENNA</h1>
            <h4 className={styles.subName}>Lycée des métiers de l'efficience énergetique</h4>
          </span>
          
          <a className={styles.vie_lu_lycee} href="vie-du-lycee.html">Vie du lycée</a>
        </span>
      </div>
    </>
  );
}

export default Header
