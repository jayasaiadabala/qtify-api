import React, { useEffect, useState } from "react"
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useNavigate } from "react-router-dom";

const Songs= ()=>{

    const [songs,setSongs] = useState([])
    const [genre,setGenre] = useState([]);

    const navigate = useNavigate();

    useEffect(()=>{
        fetch(`https://qtify-backend-labs.crio.do/songs`)
        .then(res=>res.json()).then(songsData=>{setSongs(songsData),setGenre(songsData)})
        .catch(error=>{
            console.log('Error',error);
        })
    },[])
    

    const [toggle,setToggle] = useState(true);
    const [songsPerPage,SetSongsPerPage]=useState(7);
    const totalSongs = songs.length;

    function data (){
        return genre.slice(0,songsPerPage)
    }

    function changeRows() {
        setToggle(!toggle)
        toggle ? SetSongsPerPage(totalSongs) : SetSongsPerPage(7);
    }

    function all(){
        setGenre(songs)
    }
    function jazz(){
        setGenre(songs.filter(song=>song.genre.key==='jazz'))
    }
    function rock(){
        setGenre(songs.filter(song=>song.genre.key==='rock'))
    }
    function pop(){
        setGenre(songs.filter(song=>song.genre.key==='pop'))
    }
    function blues(){
        setGenre(songs.filter(song=>song.genre.key==='blues'))
    }

    return(
        <>
            <div style={{display:'flex', justifyContent:'space-between',backgroundColor:'black',padding:'3vh 3vw'}}>
                <h6 style={{color:'white'}}>Songs</h6>
                <h6 style={{color:'lawngreen',cursor:'pointer'}} onClick={changeRows}>{toggle ? 'Show All' : 'Collapse'}</h6>
            </div>
            <div style={{backgroundColor:'black', color:'white',padding:'0 1vw'}}>
                <div style={{width:'25%',display:'flex',justifyContent:'space-evenly'}}>
                    <h6 style={{cursor:'pointer'}} onClick={all}>ALL</h6>
                    <h6 style={{cursor:'pointer'}} onClick={jazz}>JAZZ</h6>
                    <h6 style={{cursor:'pointer'}} onClick={rock}>ROCK</h6>
                    <h6 style={{cursor:'pointer'}} onClick={pop}>POP</h6>
                    <h6 style={{cursor:'pointer'}} onClick={blues}>BLUES</h6>
                </div>
            </div>
            <div className="allAlbums">
                {data().map(song=>{
                    return(
                        <div key={song.id} style={{width:'12rem'}} >
                            <Card key={song.id} 
                                style={{ width: '12rem',height:'18rem',marginTop:'3vh' }}
                                onClick={()=>{sessionStorage.setItem('albumName','Album Name'),sessionStorage.setItem('songName',song.title)}}
                            >
                                <Card.Img variant="top" src={song.image} style={{height:'80%'}}/>
                                <Card.Body>
                                    <Button variant="dark" style={{borderRadius:'1vw'}}>{song.likes} Likess</Button>
                                </Card.Body>
                            </Card>
                            <h5 >{song.title}</h5>
                        </div>
                    )
                })}
            </div>
        
        </>
    )
}

export default Songs;