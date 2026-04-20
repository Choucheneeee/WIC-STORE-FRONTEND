import Image from 'next/image';
import Link from 'next/link';

interface ChefSectionProps {
  images?: string[];
  subtitle: string;
  title: string;
  description: string;
  buttonText?: string;
  buttonLink?: string;
}

export default function ChefSection({
  images = [],
  subtitle,
  title,
  description,
  buttonText = 'view all chef',
  buttonLink = '#',
}: ChefSectionProps) {
  // Garantir que images est un tableau
  const imagesArray = Array.isArray(images) ? images : [];

  if (imagesArray.length < 2) {
    return (
      <section className="chef-restaurant">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <p className="text-center">Images des chefs non disponibles.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="chef-restaurant">
      <div className="container">
        <div className="row">
          <div className="col-xl-7 col-md-12">
            <div className="chef-restaurant-image">
              <div className="group-img">
                <Image src={imagesArray[0]} alt="" width={400} height={500} data-aos="fade-up" />
                <Image src={imagesArray[1]} alt="" width={400} height={500} data-aos="fade-up" />
              </div>
            </div>
          </div>
          <div className="col-xl-5 col-md-12">
            <div className="chef-restaurant-content">
              <div className="block-text">
                <p className="subtitle" data-aos="fade-up">{subtitle}</p>
                <h3 className="title" data-aos="fade-up">{title}</h3>
                <p className="text" data-aos="fade-up">{description}</p>
                <Link href={buttonLink} className="tf-button style3" data-aos="fade-up">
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