import styles from './news.module.css'

function News_card(props) {
  return(
    <>
      <div className={styles.news_card}>

        <img className={styles.news_image} src={props.img_path} alt="News image" />
        <p className={styles.news_writer}>{props.writer}</p>
        <h2 className={styles.news_title}>{props.title}</h2>

      </div>
    </>
  )
}

News_card.defaultProps = {
  img_path: '/images/candles.jpg',
  writer: "Unknown",
  title: "Title here",
}

export default News_card