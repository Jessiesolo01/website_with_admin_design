// 

import React, { useRef } from 'react'
import './VideoPlayer.css'
import aboutImage from '../../assets/dolamichest-about.png'

const VideoPlayer = ({ playState, setPlayState }) => {

  const player = useRef(null);

  const closePlayer = (e) => {
    if (e.target === player.current) {
      setPlayState(false);
    }
  }

  return (
    <div 
      className={`video-player ${playState ? '' : 'hide'}`} 
      ref={player} 
      onClick={closePlayer}
    >
      <img src={aboutImage} alt="Dolamichest Nigeria Limited" />
    </div>
  )
}

export default VideoPlayer