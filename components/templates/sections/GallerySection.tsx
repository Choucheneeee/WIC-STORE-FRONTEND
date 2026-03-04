import Image from 'next/image';
import Link from 'next/link';

interface GalleryItem {
  image: string;
  name: string;
  category: string;
  description: string;
  link?: string;
}

interface GallerySectionProps {
  items: GalleryItem[];
}

export default function GallerySection({ items }: GallerySectionProps) {
  const itemsArray = Array.isArray(items) ? items : [];

  if (itemsArray.length === 0) {
    return (
      <section className="gallery">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <p className="text-center">Aucune image dans la galerie.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="gallery">
      <div className="container-fluid">
        <div className="row">
          <div className="gallery-main">
            {itemsArray.map((item, idx) => (
              <div className="gallery-box" key={idx}>
                <div className="image">
                  <Image src={item.image} alt={item.name} width={400} height={300} />
                </div>
                <div className="content">
                  <h5 className="name">{item.name}</h5>
                  <p className="cate">{item.category}</p>
                  <div className="line"></div>
                  <p className="text">{item.description}</p>
                  <Link href={item.link || '#'} className="action">
                    <i className="fa fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}