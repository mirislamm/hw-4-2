import { useState } from 'react';
import './App.css'; 

function App() {
 
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [showMore, setShowMore] = useState(false);

 
  function handleSubscribe() {
    setIsSubscribed(!isSubscribed);
  }

  function handleLike() {
    setIsLiked(!isLiked);
  }

  function handleMore() {
    setShowMore(!showMore);
  }

   
  let subText = 'Подписаться';
  if (isSubscribed === true) {
    subText = 'Вы подписаны ✓';
  }

  let likeIcon = '🤍';
  if (isLiked === true) {
    likeIcon = '❤️';
  }

  let moreText = 'Показать больше ';
  if (showMore === true) {
    moreText = 'Скрыть подробности ';
  }

  
  return (
    <div className="card">
      <div className="avatar">М</div>

      <h2>Мирислам Долотбаев</h2>
      <p>
        Frontend-разработчик на старте пути. Люблю программирование и гулять под дождем.
      </p>

      
      <div className="actions">
        <button onClick={handleSubscribe}>
          {subText}
        </button>

        <button onClick={handleLike}>
          {likeIcon}
        </button>
      </div>

      
      <button onClick={handleMore}>
        {moreText}
      </button>

      
      {showMore && (
        <div className="extra-info">
          <p><b>Город:</b> Ош</p>
          <p><b>Хобби:</b> Бильярд, волейбол, программирование.</p>
        </div>
      )}
    </div>
  );
}

export default App;
