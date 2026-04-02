interface TopBarProps {
  email: string;
  address: string;
  language?: string;
}

export default function TopBar({ email, address, language = 'English' }: TopBarProps) {
  return (
    <div className="top-bar">
      <div className="container">
        <div className="row">
          <div className="col-xl-8 col-md-12">
            <div className="list-info">
              <ul>
                <li><i className="fa fa-envelope-open"></i> {email}</li>
                <li><i className="fa fa-map"></i> {address}</li>
              </ul>
            </div>
          </div>
          <div className="col-xl-4 col-md-12">
            <div className="language">
              <i className="fa fa-globe"></i> {language} <i className="fa-solid fa-chevron-down"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}