import React, { useState,useEffect } from "react";
import Header from "../components/Header";
import { useLocation, useNavigate } from "react-router-dom";

import { IoArrowBackCircleOutline } from "react-icons/io5";
import { TiArrowShuffle } from "react-icons/ti";
import { MdOutlineLibraryMusic } from "react-icons/md";
import { IoCaretForward } from "react-icons/io5";
import { IoCaretBackOutline } from "react-icons/io5";


import Table from 'react-bootstrap/Table';
import AudioPlayer from "../components/AudioPlayer";


const Album = ()=>{

    const loc = useLocation();
    const albumData = loc.state;

    const [album,setAlbum]= useState({})
    const [albumSongs,setAlbumSongs]= useState([])
    useEffect(()=>{
            fetch(`https://qtify-backend-labs.crio.do/album/${albumData}`)
            .then(res=>res.json()).then(albumData=>{setAlbum(albumData),setAlbumSongs(albumData.songs)})
            .catch(error=>{
                console.log('Error',error);
            })
        },[])

    const navigate = useNavigate();

    const [currentPage,setCurrentPage]=useState(1)
    const recordsPerPage = 10;
    const totalPages = Math.ceil(albumSongs.length /recordsPerPage);

    function getRecords(){ 
        let firstIndex = (currentPage-1) * recordsPerPage;
        let lastIndex = firstIndex + recordsPerPage;
        return albumSongs.slice(firstIndex,lastIndex);
    }
    return(
        <>
            <Header/>
            <div style={{width:'100%',display:'flex',flexDirection:'column' ,padding:'2% 10%',backgroundColor:'black',color:'white'}}>
               
                <IoArrowBackCircleOutline style={{fontSize:'3vw', cursor:'pointer'}} onClick={()=>{navigate('/')}}/>
                <div style={{width:'80%',height:'50vh',padding:'2%',display:'flex'}}>
                    <img src={album.image} alt="albumImage" style={{borderRadius:'20px',width:'20vw'}}/>
                    <div style={{display:'flex',flexDirection:'column',alignItems:'start',paddingLeft:'4vw'}}>
                        <h1>{album.title}</h1>
                        <p style={{textAlign:'start'}}>{album.description}</p>
                        <p>{albumSongs.length} songs . {((album.follows)/1000).toFixed(1)}k followers</p>
                        <div style={{display:'flex'}}>
                            <button style={{width:'8vw', height:'6vh', color:'white' ,backgroundColor:'rgb(98, 194, 1)',border:'none',outline:'none',borderRadius:'0.4vw',margin:'2%'}}>
                                <TiArrowShuffle /> Shuffle
                            </button>
                            <button style={{width:'12vw', height:'6vh', color:'rgb(98, 194, 1)' ,backgroundColor:'black',border:'1px solid rgb(98, 194, 1)',outline:'none',borderRadius:'0.4vw',margin:'2%'}}>
                                <MdOutlineLibraryMusic /> Add to library
                            </button>
                        </div>
                    </div>

                    
                </div>

                 <div style={{alignSelf:'end',color:'rgb(98, 194, 1)'}}>
                    
                    <button disabled={currentPage===1} onClick={()=>{setCurrentPage(prev=>prev-1)}} style={{border:'none',outline:'none',background:'none'}}>
                        <IoCaretBackOutline style={{fontSize:'2vw', color:'white'}}/>
                    </button>
                    {currentPage} of {totalPages}
                    <button disabled={currentPage===totalPages} onClick={()=>{setCurrentPage(next=>next+1)}} style={{border:'none',outline:'none',background:'none'}}>
                        <IoCaretForward style={{fontSize:'2vw',  color:'white'}}/>
                    </button>
                    
                 </div>

                <Table className="table-dark" striped bordered hover >
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Artist</th>
                                <th>Duration</th>
                            </tr>
                        </thead>
                        <tbody>
                            {getRecords().map(song=>{return(
                                <tr key={song.id} onClick={()=>{sessionStorage.setItem('albumName',album.title),sessionStorage.setItem('songName',song.title)}}>
                                    <td style={{display:'flex',alignItems:'center',gap:'1vw'}}>
                                        <img src={song.image} alt="songImage" style={{width:'5vw',height:'5vw',borderRadius:'1vw'}}/>
                                        {song.title}
                                    </td>
                                    <td>{song.artists}</td>
                                    <td>0:{((song.durationInMs)/1000).toFixed(0)}</td>
                                </tr>
                            )})}
                        </tbody>
                    </Table>
            </div>
            <AudioPlayer/>
        </>
    )
}

export default Album;