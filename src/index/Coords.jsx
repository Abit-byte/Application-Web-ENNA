import styles from './styles.module.css'
const facebook_logo = '/svg/facebook.svg'

function Coords() {

  return(
    <>
      <div className={styles.coords}>
        <span className={styles.coords_span}>
          <address>
            <a className={styles.address} href="tel:+33149718700">+33 1 49 71 87 00</a>
            <a className={styles.address} href="mailto:ce.0932129j@ac-creteil.fr">ce.0932129j@ac-creteil.fr</a>
          </address>

          <a href="https://fr-fr.facebook.com/LyceeDapplicationDeLEnna/">
            <img className={styles.icon} src={facebook_logo} alt="Facebook de l'ENNA" />
          </a>
        </span>
      </div>
    </>
  );
}

export default Coords
