import '../CSS/video-page.css'

import Header from './Header'

const VideoPage = () => {
  return (
    <div className='container-video'>
        <Header></Header>
        <div class="video">
            <div class="left-section-list">
                <div class="video-bar">
                    <video class="videos" src="../Birds.mp4" controls></video>
                </div>

                <h3 class="main-title">Amazing birds flying 1080P | Birds Nature | Amazing Youtube Clips</h3>

                <div class="channel-button-list">
                    <div class="logo-channel-div">

                    </div>

                    <div class="join-div">

                    </div>

                    <div class="subscribe-div">

                    </div>

                    <div class="like-div">

                    </div>

                    <div class="share-div">

                    </div>
                    
                    <div class="download-div">

                    </div>

                    <div class="more-div">
                        
                    </div>
                </div>
            </div>
            

            <div class="right-bar-content">
                <div class="one">
                    <div class="one-1">
                        <span class="samsung">SAMSUNG</span>
                        <span class="middle-text">Own now at</span>
                        <span class="middle-text-2">$2750 /month *</span>
                        <span class="buy-text">Buy now</span>
                        <span class="terms">*T&C apply</span>
                    </div>
                </div>



                <div class="wrapper">
                    <div class="special">All</div>
                    <div>two</div>
                    <div>three</div>
                    <div>four</div>
                    <div>five</div>
                    <div>six</div>
                </div>


                <div class="right-content-videos">
                    <div class="right-video">
                        <div class="video-logo">
                            <img src="../anna crambling.webp"/>
                            <div class="duration">18:17</div>
                        </div>
                        <div class="content">
                            <div class="title">
                                Overconfident Guy Thinks He can Beat Me in Chess
                            </div>
                            <div class="channel-title">
                                Anna Crambling
                            </div>
                            <div class="video-views">
                                1.8M views . 5 months ago
                            </div>
                        </div>
                    </div>
                </div>
                <hr/>

                <div class="shorts-list">
                    <div class="logo-shorts">
                        <img src="" alt=""/>
                    </div>

                    <video src=""></video>
                    <video src=""></video>
                    <video src=""></video>
                </div>
            </div>
        </div> 
    </div>
  )
}

export default VideoPage