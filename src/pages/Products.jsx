import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'
import axios from 'axios'

const ListaKomponens = ({ elemek }) => {
    return(
  <ol><h1>Termékek adatai:</h1>
    {elemek.map((elem, index) => (
      
      <li key={index}>
      <span className="product-name">Név: {elem.name}</span>
      <br />
      <span className="product-price">Ár: {elem.price}</span>
      <br />
      <span className="btn btn-primary"><Link to={"/product/" + elem.id} style={{textDecoration: 'none', color: 'white'}}>
      <i className="bi bi-eye"></i> Részletek</Link></span></li>
    )
    )}
  </ol>);
}
export const Products = () => {
  const [adatok, setAdatok] = useState([])
 
  useEffect(() => {
    axios.get('https://localhost:7242/api/Products')
          .then((res) => { setAdatok(res.data);})
          .catch((error) => { console.error('Hiba az adatok lekérésénél:', error); })
}, []);
  return (
    <div className="container">
        <div className="row m-5 p-5 border">
          <ListaKomponens elemek={adatok} />
        </div>
    </div>
  )
}