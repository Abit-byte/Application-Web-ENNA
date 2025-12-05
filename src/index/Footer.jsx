import styles from './styles.module.css'

function Footer() {
    return(
        <>
            <div className={styles.footer}>
                <span className={styles.footer_span}>
                    <span>
                        <h3 className={styles.coordonees}>Nos Coordonées</h3>
                        <p className={styles.coordo}>
                            place du 8 mai 1945<br />
                            BP 85<br />
                            93200 Saint-Denis
                        </p>
                        <address>
                            <a className={styles.coordo} href="tel:+33149718700">Tél: +33 1 49 71 87 00</a>
                            <p className={styles.coordo}>Fax: +33 1 48 22 68 54</p>
                            <a className={styles.coordo} href="mailto:ce.0932129j@ac-creteil.fr">Mél: ce.0932129j@ac-creteil.fr</a>
                        </address>
                    </span>
                </span>
            </div>
        </>
    );
}

export default Footer