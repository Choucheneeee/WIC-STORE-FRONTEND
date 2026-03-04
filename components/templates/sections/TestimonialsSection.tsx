'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import Image from 'next/image';

interface Testimonial {
  quoteIcon: string;
  text: string;
  rating: number;
  author: string;
  role: string;
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  // Sécurité : s'assurer que testimonials est un tableau
  const testimonialsArray = Array.isArray(testimonials) ? testimonials : [];

  if (testimonialsArray.length === 0) {
    return (
      <section className="testimonials">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <p className="text-center">Aucun témoignage pour le moment.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="testimonials">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <Swiper modules={[Autoplay]} autoplay={{ delay: 5000 }} loop className="testimonialSwiper">
              {testimonialsArray.map((test, idx) => (
                <SwiperSlide key={idx}>
                  <div className="testimonials-content">
                    <Image src={test.quoteIcon} alt="" width={50} height={50} data-aos="fade-up" />
                    <h4 data-aos="fade-up">{test.text}</h4>
                    <p data-aos="fade-up">{test.text}</p>
                    <ul className="rating" data-aos="fade-up">
                      {Array.from({ length: test.rating }).map((_, i) => (
                        <li key={i}><i className="fa fa-star"></i></li>
                      ))}
                    </ul>
                    <h5 data-aos="fade-up">{test.author} - {test.role}</h5>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}