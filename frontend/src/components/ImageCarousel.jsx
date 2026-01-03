/*
    File: frontend/src/components/ImageCarousel.jsx
    Author: Andrei Glushenko
    Email: glushenko2030@yandex.ru
    Date: 14.09.2025
    Description: A React component that renders an image carousel using react-resposive-carousel,
    dynamically showing navigation arrows and enabling infinite loop only when multiple images are provided
*/


import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";


const ImageCarousel = ({ images }) => {
    const imageArray = Array.isArray(images) ? images : [images];

    if (!imageArray || imageArray.length === 0) {
        return null;
    }

    const hasMultipleImages = imageArray.length > 1;

    return (
        <Carousel
            showThumbs={false}
            showStatus={false}
            infiniteLoop={hasMultipleImages}
            showArrows={hasMultipleImages}
            emulateTouch={true}
        >
            {imageArray.map((image, index) => (
                <div key={index}>
                    <img src={image} alt={'News image ${index + 1}'}
                    style={{ borderRadius: '8px', maxHeight: '500px', objectFit: 'cover' }} />
                </div>
            ))}
        </Carousel>
    )
}

export default ImageCarousel;