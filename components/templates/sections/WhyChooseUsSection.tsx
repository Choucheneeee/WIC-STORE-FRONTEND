'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

interface TabContent {
  title: string;
  description: string;
  features: string[];
}

interface WhyChooseUsSectionProps {
  subtitle: string;
  title: string;
  tabs: TabContent[]; // peut être un tableau ou autre chose
  images: string[];
}

export default function WhyChooseUsSection({ subtitle, title, tabs, images }: WhyChooseUsSectionProps) {
  // Sécurité : s'assurer que tabs est un tableau
  const tabsArray = Array.isArray(tabs) ? tabs : [];
  const [activeTab, setActiveTab] = useState(0);

  if (tabsArray.length === 0) {
    return (
      <section className="choose">
        <div className="shape"></div>
        <div className="container">
          <div className="row">
            <div className="col-12">
              <p className="text-center">Aucune information disponible.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="choose">
      <div className="shape"></div>
      <div className="container">
        <div className="row">
          <div className="col-xl-6 col-md-12">
            <div className="choose-content">
              <div className="block-text">
                <p className="subtitle" data-aos="fade-up">{subtitle}</p>
                <h3 className="title" data-aos="fade-up">{title}</h3>
                <div className="flat-tabs" data-aos="fade-up">
                  <ul className="menu-tab">
                    {tabsArray.map((tab, idx) => (
                      <li key={idx} className={idx === activeTab ? 'active' : ''} onClick={() => setActiveTab(idx)}>
                        <h5>{tab.title}</h5>
                      </li>
                    ))}
                  </ul>
                  <div className="content-tab">
                    <div className="content-inner">
                      <div className="container_inner">
                        <p>{tabsArray[activeTab].description}</p>
                        <ul className="list">
                          {tabsArray[activeTab].features.map((feat, i) => (
                            <li key={i}>{feat}</li>
                          ))}
                        </ul>
                        <Link href="#" className="tf-button style3">read more</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-6 col-md-12">
            <div className="choose-image" data-aos="fade-left">
              <Swiper
                modules={[Navigation]}
                navigation={{ nextEl: '.swiper-button-next' }}
                className="swiperchoose"
              >
                {images.map((src, idx) => (
                  <SwiperSlide key={idx}>
                    <Image src={src} alt="" width={600} height={400} />
                  </SwiperSlide>
                ))}
                <div className="swiper-button-next">next <br /> image</div>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}