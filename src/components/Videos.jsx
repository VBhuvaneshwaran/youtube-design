import '../CSS/video.css';
import videos from "../data/videos.js";


const Videos = () => {
  return (
    <div className="main-videos">
      {videos.map((video) => {
        return (
          <div className="video">
            <div className="thumbnail">
              <img src={video.thumbnailImg} alt="" />
              <div className="video-time">{video.videoTime}</div>
            </div>

            <div className="video-details">
              <div className="channel-logo">
                <img src={video.channelLogo} alt="" />
              </div>

              <div className="video-title-contents">
                <h3 className="title">{video.title}</h3>

                <div className="channel-name">{video.channelName}</div>

                <div className="views-upload">
                  <p>{video.views}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Videos;
