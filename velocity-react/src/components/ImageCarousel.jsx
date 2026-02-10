import { useState, useEffect } from 'react';

const ImageCarousel = ({ images, interval = 3000 }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (images.length <= 1) return;
        
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, interval);
        return () => clearInterval(timer);
    }, [images.length, interval]);

    return (
        <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '300px', overflow: 'hidden', borderRadius: '5px' }}>
            <div
                style={{
                    display: 'flex',
                    width: '100%',
                    height: '100%',
                    transform: `translateX(-${currentIndex * 100}%)`,
                    transition: 'transform 0.5s ease-in-out',
                }}
            >
                {images.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt={`Slide ${index + 1}`}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            flexShrink: 0,
                            borderRadius: '5px'
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default ImageCarousel;
