import Topic_card from './Body_elements/topic_card/Topic_card.jsx'
import Topic_list from './Body_elements/topic_card/Topic_list.jsx'
import Introduction from './Body_elements/introduction/Introduction.jsx'
import News_card from './Body_elements/news_card/News_card.jsx'
import News_list from './Body_elements/news_card/News_list.jsx'
import styles from './styles.module.css'
import { useState } from 'react'
import { useRef } from 'react'

const TopicItems = Topic_list()
const NewsItems = News_list()

function Body() {  
  return(
    <>
      <div className={styles.body}>

        <img className={styles.represent_image} src="\images\engineering.jpg" alt="Ingineering image" />
        <span className={styles.body_span}>

          <section className={styles.topic_panel}>
            {TopicItems.map(TopicItem => <Topic_card img_path={TopicItem.img_path} title={TopicItem.title}/>)}
          </section>
          <Introduction />
          <section className={styles.news_panel}>
            {NewsItems.map(NewsItem => <News_card img_path={NewsItem.img_path} writer={NewsItem.writer} title={NewsItem.title}/>)}
          </section>
          
        </span>
      </div>
    </>
  )
}

export default Body