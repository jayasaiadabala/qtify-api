import React, { useEffect, useState } from "react"
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { BiColor } from "react-icons/bi";
import { useNavigate } from "react-router-dom";

const TopAlbums= ()=>{

    const [topAlbums,setTopAlbums] = useState([])
    useEffect(()=>{
        fetch(`https://qtify-backend-labs.crio.do/albums/top`)
        .then(res=>res.json()).then(albums=>{setTopAlbums(albums)})
        .catch(error=>{
            console.log('Error',error);
        })
    },[])

    const [toggle,setToggle] = useState(true);
    const [albumsPerPage,SetAlbumsPerPage]=useState(7);
    const totalAlbums = topAlbums.length;

    function data (){
        return topAlbums.slice(0,albumsPerPage)
    }

    function changeRows() {
        setToggle(!toggle)
        toggle ? SetAlbumsPerPage(totalAlbums) : SetAlbumsPerPage(7);
    }

    const navigate = useNavigate();
    return(
       <>
             <div style={{display:'flex', justifyContent:'space-between',backgroundColor:'black',padding:'0 3vw'}}>
                <h6 style={{color:'white'}}>Top Albums</h6>
                <h6 style={{color:'lawngreen',cursor:'pointer'}} onClick={changeRows}>{toggle ? 'Show All' : 'Collapse'}</h6>
            </div>
            <div className="allAlbums" >
                
                {data().map(album=>{
                    return(
                        <div key={album.id} onClick={()=>{navigate('/album',{state:album.slug})}}>
                            <Card key={album.id} style={{ width: '12rem',height:'18rem',marginTop:'3vh' }}>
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

export default TopAlbums;