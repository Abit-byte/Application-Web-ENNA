import styles from './button.module.css'

function Button(props) {
  return(
    <>
      <a className={styles.button} href={props.Href}>Savoir plus</a>
    </>
  )
}

export default Button