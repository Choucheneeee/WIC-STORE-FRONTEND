import Image from 'next/image';
import Link from 'next/link';

interface AboutSectionProps {
  image: string;
  subtitle?: string;
  title: string;
  paragraphs: string[];
  buttonText?: string;
  buttonLink?: string;
}

export default function AboutSection({
  image,
  subtitle = 'About Restaurant',
  title,
  paragraphs,
  buttonText = 'read more about us',
  buttonLink = '/about',
}: AboutSectionProps) {
  return (
    <section className="about">
      <div className="shape"></div>
      <div className="container">
        <div className="row">
          <div className="col-xl-6 col-md-12">
            <div className="about-img" data-aos="fade-right" data-aos-duration="1000">
              <Image src={image} alt="" width={600} height={500} />
            </div>
          </div>
          <div className="col-xl-6 col-md-12">
            <div className="about-content">
              <div className="block-text">
                <p className="subtitle" data-aos="fade-up" data-aos-duration="1000">{subtitle}</p>
                <h3 className="title" data-aos="fade-up" data-aos-duration="1000">{title}</h3>
                {paragraphs.map((para, idx) => (
                  <p key={idx} className="text" data-aos="fade-up" data-aos-duration="1000">{para}</p>
                ))}
                <Link href={buttonLink} className="tf-button style3" data-aos="fade-up" data-aos-duration="1000">
                  {buttonText}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}