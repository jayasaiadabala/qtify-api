import React from "react";

import audioFile from '../assets/audio/315b151078df729934712ed1cc21e11506c64017.mp3'
const AudioPlayer= ()=>{
    
    const audioImage = sessionStorage.getItem('audioImage')
    const albumName = sessionStorage.getItem('albumName')
    const songName = sessionStorage.getItem('songName')

    return(
        <div style={{width:'100%', height:'20vh', backgroundColor:'black', color:'white',display:'flex',alignItems:'center',justifyContent:'center'}}>
            <img src={audioImage} alt="audioImage" style={{height:'60%',padding:'1%',borderRadius:'20%'}}/>
            <div >
                <h5>{albumName || 'Album Name'}</h5>
                <p>{songName}</p>
            </div>
            <audio src={audioFile} controls></audio>
        </div>
    )
}

export default AudioPlayer;