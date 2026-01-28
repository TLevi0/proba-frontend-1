import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import '../App.css'
import axios from 'axios'

const ListaKomponens = ({ elem }) => {
  return(
      <li> <h1>A termék adatai:</h1>
      <span className="product-name">Név: {elem.name}</span>
      <br />
      <span className="product-price">Ár: {elem.price}</span>
      <br />
      <span className="btn btn-danger me-2"><Link to={"/product-del/" + elem.id} style={{textDecoration: 'none', color: 'white'}}><i className="bi bi-trash3"></i> Törlés
      </Link></span>
       <span className="btn btn-warning me-2"><Link to={"/product-mod/" + elem.id} style={{textDecoration: 'none', color: 'black'}}><i className="bi bi-pencil-square"></i> Módosítás
      </Link></span>
      <span className="btn btn-primary me-2"><Link to="/" style={{textDecoration: 'none', color: 'white'}}><i className="bi bi-arrow-left"></i> Vissza
      </Link></span></li>
    )
    };
export const Single = () => {
  const [adat, setAdat] = useState([]);
  const params = useParams();
  const id = params.productId;

  useEffect(() => {
    axios.get(`https://localhost:7242/api/Products/${id}`)
          .then((res) => { setAdat(res.data);})
          .catch((error) => { console.error('Hiba az adatok lekérésénél:', error); })
}, [id]);

  return (
    <div className="container">
        <div className="row m-5 p-5 border">
          <ListaKomponens elem={adat} />
        </div>
    </div>
  )
}