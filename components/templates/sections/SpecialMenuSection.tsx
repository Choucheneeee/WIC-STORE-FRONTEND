'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface MenuItem {
  name: string;
  description: string;
  price: string;
}

interface MenuCategory {
  name: string;
  items: MenuItem[];
  leftImage?: string;
  rightImage?: string;
}

interface SpecialMenuSectionProps {
  subtitle: string;
  title: string;
  description: string;
  categories: MenuCategory[];
  viewAllLink?: string;
}

export default function SpecialMenuSection({
  subtitle,
  title,
  description,
  categories,
  viewAllLink = '/menu_list',
}: SpecialMenuSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCat = categories[activeIndex];

  return (
    <section className="s-menu">
      <div className="shape" data-aos="fade-right">
        <Image src="/assets/images/section/shape-menu.png" alt="" width={200} height={200} />
      </div>
      <div className="container">
        <div className="row">
          <div className="menu-content">
            <div className="block-text center style-2">
              <p className="subtitle" data-aos="fade-up">{subtitle}</p>
              <h3 className="title" data-aos="fade-up">{title}</h3>
              <p className="text" data-aos="fade-up">{description}</p>
            </div>
            <div className="flat-tabs" data-aos="fade-up">
              <ul className="menu-tab">
                {categories.map((cat, idx) => (
                  <li key={idx} className={idx === activeIndex ? 'active' : ''} onClick={() => setActiveIndex(idx)}>
                    <h5>{cat.name}</h5>
                  </li>
                ))}
              </ul>
              <div className="content-tab">
                <div className="content-inner">
                  <div className="container_inner">
                    {activeCat.leftImage && (
                      <div className="left-img">
                        <Image src={activeCat.leftImage} alt="" width={300} height={400} />
                      </div>
                    )}
                    {activeCat.rightImage && (
                      <div className="right-img">
                        <Image src={activeCat.rightImage} alt="" width={300} height={400} />
                      </div>
                    )}
                    <ul className="menu-list">
                      {activeCat.items.map((item, idx) => (
                        <li key={idx}>
                          <h5 className="name">
                            <span className="txt">{item.name}</span>
                            <span className="price">{item.price}</span>
                          </h5>
                          <p>{item.description}</p>
                        </li>
                      ))}
                      <Link href={viewAllLink} className="tf-button style1 mt-39">view all menu</Link>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}