import Image from 'next/image';
import Link from 'next/link';

interface Voucher {
  type: 'online' | 'gift';
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  icon: string;
}

interface VouchersSectionProps {
  leftImage: string;
  rightImage: string;
  onlineVoucher: Voucher;
  giftVoucher: Voucher;
}

export default function VouchersSection({ leftImage, rightImage, onlineVoucher, giftVoucher }: VouchersSectionProps) {
  return (
    <section className="vouchers">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="vouchers-content">
              <div className="item image" data-aos="fade-right">
                <Image src={leftImage} alt="" width={300} height={300} />
              </div>
              <div className="item content">
                <Image src={onlineVoucher.icon} alt="" width={50} height={50} data-aos="fade-up" />
                <h4 data-aos="fade-up">{onlineVoucher.title}</h4>
                <p data-aos="fade-up">{onlineVoucher.description}</p>
                <Link href={onlineVoucher.buttonLink} className="tf-button style3" data-aos="fade-up">
                  {onlineVoucher.buttonText}
                </Link>
              </div>
              <div className="item content">
                <Image src={giftVoucher.icon} alt="" width={50} height={50} data-aos="fade-up" />
                <h4 data-aos="fade-up">{giftVoucher.title}</h4>
                <p data-aos="fade-up">{giftVoucher.description}</p>
                <Link href={giftVoucher.buttonLink} className="tf-button style3" data-aos="fade-up">
                  {giftVoucher.buttonText}
                </Link>
              </div>
              <div className="item image" data-aos="fade-left">
                <Image src={rightImage} alt="" width={300} height={300} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}