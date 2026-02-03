import React from "react"
import Header from "../components/Header";
import About from "../components/About";
import TopAlbums from "../components/TopAlbums";
import NewAlbums from "../components/NewAlbums";
import Songs from "../components/Songs";
import FAQ from "../components/FAQ";
import AudioPlayer from "../components/AudioPlayer";

import audioImage from '../assets/images/CardImageBollySongs.b3be97b8cd85a717acb1.png'

const Home = ()=>{

    sessionStorage.setItem('audioImage',audioImage)

    return(
        <div>
            <Header/>
            <About/>
            <TopAlbums/>
            <NewAlbums/>
            <Songs/>
            <FAQ/>
            <AudioPlayer/>
        </div>
    )
}

export default Home;