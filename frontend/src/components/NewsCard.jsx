/*
    File: frontend/src/components/NewsCard.jsx
    Author: Andrei Glushenko
    Email: glushenko2030@yandex.ru
    Date: 14.09.2025
    Description: A React component that renders a stylized card for one piece of news. It displays a headline,
    a formatted publication date, a body,and embeds an Image Carousel component to show all related images.
*/


import ImageCarousel from "./ImageCarousel";


const NewsCard = ({ newsItem }) => {
    const formattedDate = new Date(newsItem.publish_date).toLocaleDateString('ru-Ru', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="news-card">
            <h2>{newsItem.title}</h2>
            <small>{formattedDate}</small>

           <ImageCarousel images={newsItem.images} />
            
            <p>{newsItem.body}</p>
        </div>
    );
};

export default NewsCard;