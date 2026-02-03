import React, { useEffect, useState } from "react"
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useNavigate } from "react-router-dom";

const NewAlbums= ()=>{

    const [newAlbums,setNewAlbums] = useState([])
    useEffect(()=>{
        fetch(`https://qtify-backend-labs.crio.do/albums/new`)
        .then(res=>res.json()).then(albums=>{setNewAlbums(albums)})
        .catch(error=>{
            console.log('Error',error);
        })
    },[])

    const [toggle,setToggle] = useState(true);
    const [albumsPerPage,SetAlbumsPerPage]=useState(7);
    const totalAlbums = newAlbums.length;

    function data (){
        return newAlbums.slice(0,albumsPerPage)
    }

    function changeRows() {
        setToggle(!toggle)
        toggle ? SetAlbumsPerPage(totalAlbums) : SetAlbumsPerPage(7);
    }

    const navigate = useNavigate();

    return(
        <>
            <div style={{display:'flex', justifyContent:'space-between',backgroundColor:'black',padding:'3vh 3vw'}}>
                <h6 style={{color:'white'}}>New Albums</h6>
                <h6 style={{color:'lawngreen',cursor:'pointer'}} onClick={changeRows}>{toggle ? 'Show All' : 'Collapse'}</h6>
            </div>
            <div className="allAlbums">
                {data().map(album=>{
                    return(
                        <div key={album.id} onClick={()=>{navigate('/album',{state:album.slug})}}>
                            <Card key={album.id} style={{ width: '12rem',height:'18rem' }}>
                                <Card.Img variant="top" src={album.image} style={{height:'80%'}}/>
                                <Card.Body>
                                    <Button variant="dark" style={{borderRadius:'1vw'}}>{album.follows} Followers</Button>
                                </Card.Body>
                            </Card>
                            <h5>{album.title}</h5>
                        </div>
                    )
                })}
            </div>
        
        </>
    )
}

export default NewAlbums;