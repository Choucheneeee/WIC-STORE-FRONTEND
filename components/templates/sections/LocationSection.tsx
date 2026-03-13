import Image from 'next/image';
import Link from 'next/link';

interface LocationSectionProps {
  leftImage?: string;
  rightImage?: string;
  subtitle: string;
  title: string;
  description: string;
  phoneLabel: string;
  phone: string;
  infoLabel: string;
  address: string;
  email: string;
  hours: string;
  buttonText?: string;
  buttonLink?: string;
}

export default function LocationSection({
  leftImage,
  rightImage,
  subtitle,
  title,
  description,
  phoneLabel,
  phone,
  infoLabel,
  address,
  email,
  hours,
  buttonText = 'get directions',
  buttonLink = '#',
}: LocationSectionProps) {
  return (
    <section className="location">
      <div className="container">
        <div className="row">
          <div className="col-xl-4 col-md-12">
            <div className="image left" data-aos="fade-right">
              <Image src={leftImage || '/placeholder.jpg'} alt="" width={400} height={300} />
            </div>
          </div>
          <div className="col-xl-4 col-md-12">
            <div className="content">
              <div className="block-text center">
                <p className="subtitle" data-aos="fade-up">{subtitle}</p>
                <h3 className="title" data-aos="fade-up">{title}</h3>
                <p className="text" data-aos="fade-up">{description}</p>
                <h6 data-aos="fade-up">{phoneLabel}</h6>
                <h3 className="phone" data-aos="fade-up">{phone}</h3>
                <h6 data-aos="fade-up">{infoLabel}</h6>
                <p className="mb-6" data-aos="fade-up"><span>Address:</span> {address}</p>
                <p className="mb-6" data-aos="fade-up"><span>Mail:</span> {email}</p>
                <p className="mb-6" data-aos="fade-up"><span>Opening Hour:</span> {hours}</p>
                <Link href={buttonLink} className="tf-button style3" data-aos="fade-up">
                  {buttonText}
                </Link>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-md-12" data-aos="fade-left">
            <div className="image right">
              <Image src={rightImage || '/placeholder.jpg'} alt="" width={400} height={300} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}