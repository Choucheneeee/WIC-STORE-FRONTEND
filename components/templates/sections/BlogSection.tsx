'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import Image from 'next/image';
import Link from 'next/link';

interface BlogPost {
  image: string;
  day: string;
  month: string;
  title: string;
  author: string;
  category: string;
  excerpt: string;
  link: string;
}

interface BlogSectionProps {
  subtitle: string;
  title: string;
  description: string;
  posts: BlogPost[];
}

export default function BlogSection({ subtitle, title, description, posts }: BlogSectionProps) {
  // Sécurité : s'assurer que posts est un tableau
  const postsArray = Array.isArray(posts) ? posts : [];

  if (postsArray.length === 0) {
    return (
      <section className="s-blog">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <p className="text-center">Aucun article de blog pour le moment.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="s-blog">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="block-text center">
              <p className="subtitle" data-aos="fade-up">{subtitle}</p>
              <h3 className="title" data-aos="fade-up">{title}</h3>
              <p className="text" data-aos="fade-up">{description}</p>
            </div>
            <Swiper modules={[Autoplay]} autoplay={{ delay: 5000 }} loop spaceBetween={30} slidesPerView={3} className="blogSwiper">
              {postsArray.map((post, idx) => (
                <SwiperSlide key={idx}>
                  <div className="blog-box">
                    <div className="top-content">
                      <div className="image">
                        <Image src={post.image} alt="" width={400} height={300} />
                      </div>
                      <div className="meta">
                        <h4>{post.day}</h4>
                        <p>{post.month}</p>
                      </div>
                      <Link href={post.link} className="h5 title">{post.title}</Link>
                    </div>
                    <div className="bottom-content">
                      <ul>
                        <li className="author"><a href="#">by {post.author}</a></li>
                        <li className="category"><a href="#">{post.category}</a></li>
                      </ul>
                      <div className="line"></div>
                      <p className="text">{post.excerpt}</p>
                      <Link href={post.link} className="btn-read">read more <i className="fa fa-arrow-right"></i></Link>
                    </div>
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