import '../CSS/header.css';
import menuIcon from '../assets/icons/Header_icons/menu-icon.png';
import youtubeIconTitle from "../assets/icons/Header_icons/youtube-icon-title.png";
import searchIcon from "../assets/icons/Header_icons/search.svg";
import voiceIcon from "../assets/icons/Header_icons/voice-icon.png";
import videoCreateIcon from "../assets/icons/Header_icons/video-create.png";
import notificationIcon from "../assets/icons/Header_icons/notification-icon.svg";
const Header = () => {
  return (
    <div id="header">
        <div className="left-bar">
            <div className="menu">
                <img className="menu-icon" src={menuIcon} alt=""/>
            </div>
            
            <div className="youtube-logo-title" title="YouTube Home">
                <img src={youtubeIconTitle} alt=""/>
                <span>IN</span>
            </div>
            
        </div>

        <div className="center-bar">
                <form>
                   <input type="text" placeholder="Search"/>
               </form>
                    <button className="search">
                        <img src={searchIcon} />
                        <div className="tooltip">Search</div>
                    </button>

                    <button className="mic">
                        <img src= {voiceIcon} />
                        <div className="tooltip">Search with your voice</div>
                    </button>
       
        </div>

        <div className="right-bar">
                <button className="video-create-icon">
                    <img src= {videoCreateIcon} />
                    <div className="tooltip">Create</div>
                </button>
                <div className="notification-set">
                    <button className="notification-icon">
                        <img src= {notificationIcon} />
                        <div className="tooltip">Notifications</div>
                    </button>
                    <p className="notification-count">9+</p>
                </div>
                
                <button className="profile"><p>B</p></button>
        </div>
        
    </div>
  )
}

export default Header;