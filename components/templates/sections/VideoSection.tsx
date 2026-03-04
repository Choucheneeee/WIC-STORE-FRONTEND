interface VideoSectionProps {
  videoUrl: string;
}

export default function VideoSection({ videoUrl }: VideoSectionProps) {
  return (
    <section className="s-video">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="video-main">
              <a href={videoUrl} className="popup-youtube wrap-video">
                <i className="fa fa-play"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}