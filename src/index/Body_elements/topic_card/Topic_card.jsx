import Button from '../../../../public/button/button.jsx'
import styles from './topic.module.css'

function Topic_card(props) {
  return(
    <>
      <div className={styles.topic_card}>

        <img className={styles.topic_icon} src={props.img_path} />
        <h2 className={styles.topic_title}>{props.title}</h2>
        <span className={styles.topic_card_button}>
          <Button />
        </span>

      </div>     
    </>
  )
}

export default Topic_card