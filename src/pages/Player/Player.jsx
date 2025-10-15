import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {

  const[apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    typeof: ""
  })

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiMjBkNGZjOGU5MTQxZGU1ZjBhM2ZmZDJkZDczYzE3NiIsIm5iZiI6MTc2MDI3NDQ4Mi4yMDIsInN1YiI6IjY4ZWJhODMyNzA2MzI4ZGUwMTFhMjcxYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.QTf1q79_8tWxySd6IiVi99WuDe11nxylxnudzKe9T-U'
    }
  };

  const {id} = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results[0]))      // gives the data from the first object
      .catch(err => console.error(err));
  }, [])


  return (
    <div className='player' >
      <img src={back_arrow_icon} alt="" onClick={()=>{navigate(-1)}} />
      <iframe src={`https://www.youtube.com/embed/${apiData.key}`} width='90%' height='90%' frameborder="0" allowFullScreen title='trailer' ></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div> 
    </div>
  )
}

export default Player