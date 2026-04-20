import Image from 'next/image';
import Link from 'next/link';

interface OpeningHours {
  weekdays: string;
  saturday: string;
  sunday: string;
  holidays: string;
  breakfast?: { weekdays: string; saturday: string; sunday: string; holidays: string };
  lunchDinner?: { weekdays: string; saturday: string; sunday: string; holidays: string };
}

interface OpeningHoursSectionProps {
  title: string;
  hours: OpeningHours;
  image: string;
  buttonText?: string;
}

export default function OpeningHoursSection({
  title,
  hours,
  image,
  buttonText = 'book a table',
}: OpeningHoursSectionProps) {
  return (
    <section className="opening">
      <div className="shape"></div>
      <div className="container">
        <div className="row">
          <div className="col-xl-7 col-md-12">
            <div className="opening-content">
              <div className="block-text">
                <h3 className="title" data-aos="fade-up" data-aos-duration="1000">{title}</h3>
                <ul>
                  <li data-aos="fade-up" data-aos-duration="1000"><span>Monday - Friday :</span> {hours.weekdays}</li>
                  <li data-aos="fade-up" data-aos-duration="1000"><span>Saturday :</span> {hours.saturday}</li>
                  <li data-aos="fade-up" data-aos-duration="1000"><span>Sunday :</span> {hours.sunday}</li>
                  <li data-aos="fade-up" data-aos-duration="1000"><span>Holidays :</span> {hours.holidays}</li>
                </ul>

                {(hours.breakfast || hours.lunchDinner) && (
                  <div className="d-flex">
                    {hours.breakfast && (
                      <ul>
                        <h5 data-aos="fade-up" data-aos-duration="1000">Breakfast</h5>
                        <li data-aos="fade-up" data-aos-duration="1000"><span>Monday - Friday :</span> {hours.breakfast.weekdays}</li>
                        <li data-aos="fade-up" data-aos-duration="1000"><span>Saturday :</span> {hours.breakfast.saturday}</li>
                        <li data-aos="fade-up" data-aos-duration="1000"><span>Sunday :</span> {hours.breakfast.sunday}</li>
                        <li data-aos="fade-up" data-aos-duration="1000"><span>Holidays :</span> {hours.breakfast.holidays}</li>
                      </ul>
                    )}
                    {hours.lunchDinner && (
                      <ul>
                        <h5 data-aos="fade-up" data-aos-duration="1000">Lunch and Dinner</h5>
                        <li data-aos="fade-up" data-aos-duration="1000"><span>Monday - Friday :</span> {hours.lunchDinner.weekdays}</li>
                        <li data-aos="fade-up" data-aos-duration="1000"><span>Saturday :</span> {hours.lunchDinner.saturday}</li>
                        <li data-aos="fade-up" data-aos-duration="1000"><span>Sunday :</span> {hours.lunchDinner.sunday}</li>
                        <li data-aos="fade-up" data-aos-duration="1000"><span>Holidays :</span> {hours.lunchDinner.holidays}</li>
                      </ul>
                    )}
                  </div>
                )}
                <Link href="#" className="tf-button style3" data-aos="fade-up" data-aos-duration="1000">
                  {buttonText}
                </Link>
              </div>
            </div>
          </div>
          <div className="col-xl-5 col-md-12">
            <div className="opening-img" data-aos="fade-left" data-aos-duration="1000">
              <Image src={image} alt="" width={500} height={400} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}