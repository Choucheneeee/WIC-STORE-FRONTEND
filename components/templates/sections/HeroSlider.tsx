'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
interface Slide {
  image: string;
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaLink?: string;
  phone?: string;
  phoneLabel?: string;
}

interface HeroSliderProps {
  slides: Slide[];
}

export default function HeroSlider({ slides }: HeroSliderProps) {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true, el: '.pagination-swiper1' }}
      autoplay={{ delay: 5000 }}
      loop
      className="mySwiper"
    >
      {slides.map((slide, idx) => (
        <SwiperSlide key={idx}>
          <div className="overlay">
            <Image src={slide.image} alt="" width={1920} height={800} />
          </div>
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="box-slider">
                  <div className="content-box">
                    <h2 className="title">{slide.title}</h2>
                    <p className="sub-title">{slide.subtitle}</p>
                    <div className="wrap-btn">
                      <a href={slide.ctaLink || '/menu'} className="tf-button style2">
                        {slide.ctaText || 'discovery menu'}
                      </a>
                    </div>
                  </div>
                  <div className="contact-info">
                    <div className="icon">
                      <svg /* ... icône téléphone ... */></svg>
                    </div>
                    <div className="left">
                      <h6>{slide.phoneLabel || 'call us book a table & delivery'}</h6>
                      <h4>{slide.phone || '978-212-8600'}</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
      <div className="swiper-pagination pagination-swiper1"></div>
    </Swiper>
  );
}