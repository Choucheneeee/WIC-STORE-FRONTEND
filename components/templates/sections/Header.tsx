import Link from 'next/link';
import Image from 'next/image';

interface HeaderProps {
  logoUrl: string;
  navItems?: any[]; // Tu peux typer plus finement si besoin
  phone?: string;
}

export default function Header({ logoUrl, navItems = [], phone }: HeaderProps) {
  return (
    <header id="header_main" className="header style-1">
      <div className="container">
        <div id="site-header-inner">
          <div className="header__logo">
            <Link href="/">
              <Image src={logoUrl} alt="logo" width={140} height={40} />
            </Link>
          </div>
          <nav id="main-nav" className="main-nav">
            <ul id="menu-primary-menu" className="menu">
              <li className="menu-item menu-item-has-children current-menu-item">
                <a href="#">Home</a>
                <ul className="sub-menu">
                  <li className="menu-item current-item"><a href="/">Home 01</a></li>
                  <li className="menu-item"><a href="/home-02">Home 02</a></li>
                  <li className="menu-item"><a href="/home-03">Home 03</a></li>
                  <li className="menu-item"><a href="/home-04">Home 04</a></li>
                </ul>
              </li>
              <li className="menu-item menu-item-has-children">
                <a href="#">Pages</a>
                <ul className="sub-menu">
                  <li><a href="/404">Page 404</a></li>
                  <li><a href="/about">About</a></li>
                  <li><a href="/careers">Careers</a></li>
                  <li><a href="/coming-soon">Coming Soon</a></li>
                  <li><a href="/faq">Faqs</a></li>
                  <li><a href="/gallery">Gallery</a></li>
                  <li><a href="/history">History</a></li>
                  <li><a href="/location">Location</a></li>
                  <li><a href="/gift-vouchers">Gift Vouchers</a></li>
                  <li><a href="/gift-vouchers-detail">Gift Detail</a></li>
                </ul>
              </li>
              <li className="menu-item menu-item-has-children">
                <a href="#">Menu</a>
                <ul className="sub-menu">
                  <li><a href="/menu-list">Menu List</a></li>
                  <li><a href="/menu-zigzag">Menu Zingzag</a></li>
                </ul>
              </li>
              <li className="menu-item menu-item-has-children">
                <a href="#">Portfolio</a>
                <ul className="sub-menu">
                  <li><a href="/portfolio-fullwidth">Portfolio Full Width</a></li>
                  <li><a href="/portfolio-carousel">Portfolio Carousel</a></li>
                  <li><a href="/portfolio-masonry">Portfolio Mansonry</a></li>
                  <li><a href="/portfolio-three-col">Portfolio Three Colum</a></li>
                  <li><a href="/portfolio-detail">Portfolio Details</a></li>
                </ul>
              </li>
              <li className="menu-item menu-item-has-children">
                <a href="#">Blog</a>
                <ul className="sub-menu">
                  <li><a href="/blog-creative">Blog Creative</a></li>
                  <li><a href="/blog-fullwidth">Blog Full Width</a></li>
                  <li><a href="/blog-list">Blog List</a></li>
                  <li><a href="/blog-right-sidebar">Blog Right Sidebar</a></li>
                  <li><a href="/blog-single">Blog Detail</a></li>
                </ul>
              </li>
              <li className="menu-item menu-item-has-children">
                <a href="#">Contact</a>
                <ul className="sub-menu">
                  <li><a href="/contact-01">Contact 01</a></li>
                  <li><a href="/contact-02">Contact 02</a></li>
                </ul>
              </li>
            </ul>
          </nav>

          <Link href="/book" className="tf-button style1">BOOK A TABLE</Link>

          <div className="sidebar-btn">
            <a className="btn-side"><span></span></a>
            <div className="sidebar-content">
              <Image src={logoUrl} alt="logo" width={140} height={40} />
              <p>Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>
              <h4>+(406) 555-0120</h4>
              <p>Andé Restaurant 767 5th Avenue, Paris 10021, France</p>
              <p>Brochetterestaurant@gmail.com</p>
              <div className="line"></div>
              <p>Opening Hour: <br /> Mon - Fri : 9.00am - 22.00pm, Holidays : Close</p>
              <div className="line"></div>
              <ul className="list-social">
                <li><a href="#"><i className="fa-brands fa-facebook-f"></i></a></li>
                <li><a href="#"><i className="fa-brands fa-twitter"></i></a></li>
                <li><a href="#"><i className="fa-solid fa-envelope"></i></a></li>
                <li><a href="#"><i className="fa-brands fa-instagram"></i></a></li>
              </ul>
            </div>
          </div>
          <div className="mobile-button"><span></span></div>
        </div>
      </div>
    </header>
  );
}