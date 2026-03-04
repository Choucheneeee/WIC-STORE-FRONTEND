import Image from 'next/image';
import Link from 'next/link';

interface SocialLink {
  icon: string;
  url: string;
}

interface FooterLocation {
  address: string;
  email: string;
  phone: string;
}

interface FooterProps {
  logo: string;
  description: string;
  socialLinks?: SocialLink[];
  openingHours?: string[];
  location: FooterLocation;
  newsletterPlaceholder?: string;
  privacyLabel?: string;
}

export default function Footer({
  logo,
  description,
  socialLinks = [],
  openingHours = [],
  location,
  newsletterPlaceholder = 'Email *',
  privacyLabel = 'I agree to the Privacy Policy',
}: FooterProps) {
  const socialArray = Array.isArray(socialLinks) ? socialLinks : [];
  const hoursArray = Array.isArray(openingHours) ? openingHours : [];

  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-3 col-md-6">
            <div className="widget logo">
              <Image src={logo} alt="logo" width={140} height={40} />
              <p>{description}</p>
              {socialArray.length > 0 && (
                <ul className="list-social">
                  {socialArray.map((link, idx) => (
                    <li key={idx}>
                      <a href={link.url}>
                        <i className={link.icon}></i>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="widget time">
              <h5>opening time</h5>
              {hoursArray.length > 0 ? (
                <ul>
                  {hoursArray.map((hour, idx) => (
                    <li key={idx}>{hour}</li>
                  ))}
                </ul>
              ) : (
                <p>Horaires non disponibles</p>
              )}
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="widget locations">
              <h5>location</h5>
              <ul>
                <li>
                  <span>Address:</span>
                  <p>{location?.address || 'Adresse non disponible'}</p>
                </li>
                <li>
                  <span>Booking & Contact:</span>
                  <p>{location?.email || 'Email non disponible'}</p>
                  <p>{location?.phone || 'Téléphone non disponible'}</p>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="widget latestnew">
              <h5>latest new</h5>
              <p className="mb-28">Register your email to not miss any news and offers from us!</p>
              <form>
                <div className="form-group">
                  <input
                    type="email"
                    className="form-control"
                    placeholder={newsletterPlaceholder}
                  />
                </div>
                <div className="form-check">
                  <input type="checkbox" className="form-check-input" id="privacyCheck" />
                  <label className="form-check-label" htmlFor="privacyCheck">
                    {privacyLabel}
                  </label>
                </div>
                <button type="submit" className="btn btn-primary">
                  <i className="fa fa-paper-plane"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
        <div className="row bottom-footer">
          <div className="bottom-main">
            <p>Copyright © 2023 Themesflat. All Rights Reserved.</p>
            <ul>
              <li><a href="#">PRIVACY</a></li>
              <li><a href="#">TERM OF USE</a></li>
              <li><a href="#">POLICY</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}