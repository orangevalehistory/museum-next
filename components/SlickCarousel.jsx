"use client";

import Image from "next/image";
import Slider from "react-slick";

export function SlickCarousel({ items }) {
  if (!items.length) {
    return null;
  }

  const settings = {
    adaptiveHeight: true,
    centerMode: true,
    centerPadding: 0,
    dots: true,
    infinite: true,
    initialSlide: 0,
    speed: 500,
    autoplaySpeed: 5000,
    slidesToScroll: 1,
    autoplay: true,
    cssEase: "linear",
    pauseOnFocus: true,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
    slidesToShow: 2,
  };

  return (
    <div className="py-0 px-2 my-1 md:p-12 bg-gray-900">
      <Slider {...settings}>
        {items.map((item) => (
          <div key={item.image} className="testimonials__item">
            <div className="testimonials__item-inner">
              <a href={item.link}>
                <Image
                  className="w-full h-auto"
                  src={item.image}
                  alt={item.alt}
                  width={800}
                  height={500}
                />
              </a>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
