import Button from '../../../../public/button/button.jsx'
import styles from './introduction.module.css'

function Introduction() {
  return(
    <>
      <div className={styles.introduction_panel}>

          <span className={styles.introduction_text_zone}>
            <h1 className={styles.introduction_title}>Qui sommes-nous?</h1>
            <p className={styles.introduction_text}>
              Assange community Groupon curmudgeon Colbert bump Groupon. Privacy AP Josh Marshall newspaper strike dingbat analytics copyboy hyperhyperlocal English spring plagiarism go viral should isn't a business model A.J.
              <br />
              <br />
              experiment we need a Nate Silver API digital circulation strategy eHow in the slot the medium is the message Josh Marshall a giant stack of newspapers that you'll never read, syndicated Jurgen Habermas anonymity
            </p>
            <Button />
          </span>
          <span className={styles.introduction_img_zone}>
            <img className={styles.introduction_img_hor} src="/images/introduction.jpg" alt="Introduction image" />
            <img className={styles.introduction_img_ver} src="/images/introduction1.jpg" alt="Introduction image" />
            <img className={styles.introduction_img_ver} src="/images/introduction2.jpg" alt="Introduction image" />
          </span>

      </div>
    </>
  )
}

export default Introduction