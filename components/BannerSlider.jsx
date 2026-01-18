'use client';

import { useState, useEffect } from 'react';

const BannerSlider = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Banner data - you can update these image URLs
    const banners = [
        {
            id: 1,
            imageUrl: 'https://assets.gadgetandgear.com/upload/media/iphone-17-pro_1920x570_177.png',

        },
        {
            id: 2,
            imageUrl: 'https://assets.gadgetandgear.com/upload/media/1920x570-j304.jpeg',
            title: 'New Arrivals',
            subtitle: 'Check out our latest tech products',
            ctaText: 'Explore',
            ctaLink: '/items'
        },
        {
            id: 3,
            imageUrl: 'https://assets.gadgetandgear.com/upload/media/airpods-3_1920x570733.png',
            title: 'Free Shipping',
            subtitle: 'On orders over $100 nationwide',
            ctaText: 'Learn More',
            ctaLink: '/items'
        }
    ];

    // Auto slide functionality
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(interval);
    }, [banners.length]);

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    const goToPrevSlide = () => {
        setCurrentIndex(currentIndex === 0 ? banners.length - 1 : currentIndex - 1);
    };

    const goToNextSlide = () => {
        setCurrentIndex((currentIndex + 1) % banners.length);
    };

    return (
        <div className="relative w-full h-96 md:h-[500px] overflow-hidden rounded-lg shadow-xl">
            {/* Slides */}
            <div className="relative h-full">
                {banners.map((banner, index) => (
                    <div
                        key={banner.id}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        <div
                            className="w-full h-full bg-cover bg-center bg-no-repeat"
                            style={{ backgroundImage: `url(${banner.imageUrl})` }}
                        >

                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Arrows */}
            <button
                onClick={goToPrevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-30 hover:bg-opacity-50 text-white p-3 rounded-full transition-all duration-300 group"
                aria-label="Previous slide"
            >
                <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>

            <button
                onClick={goToNextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-30 hover:bg-opacity-50 text-white p-3 rounded-full transition-all duration-300 group"
                aria-label="Next slide"
            >
                <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {banners.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex
                            ? 'bg-white scale-125'
                            : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default BannerSlider;