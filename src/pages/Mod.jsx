import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from 'axios';
import '../App.css'
export const Mod = () => {
  const navigate = useNavigate();
  const params = useParams();
  const id = params.productId;
  const [adat, setAdat] = useState({
    name: '',
    price: '',
  });
    useEffect(() => {
    const fetchData = async() =>{
      try {
        const tartalom = await axios.get(`https://localhost:7242/api/Products/${id}`);
      setAdat(tartalom.data);
      }
      catch(error) { 
        console.log('Error fetching comment data:', error);
      }
    }
        fetchData();
    }, [id]);

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setAdat((prevState) => ({
            ...prevState,
            [name]: value
        }))
    };

    const handleSubmit=(event) => {
            event.preventDefault();
            axios.put(`https://localhost:7242/api/Products/${id}`, adat)
            .then(() => {
                    navigate("/");
                })
            .catch(error =>{
                console.log("Hiba az adatok mentése közben: ",error)
            })
        }
    return (
        <div className="p-5 content bg-whitesmoke text-center">
            <h2>Termék módosítása</h2>
        <form
        onSubmit={handleSubmit}>
             
            <div className="form-group row pb-3">
                <label htmlFor="name" className="form-label">Név</label>
                <input type="text" className="form-control" id="name" name="name" defaultValue={adat.name} onChange={handleInputChange} />
            </div>
            <div className="form-group row pb-3">
                <label htmlFor="price" className="form-label">Ár</label>
                <input type="text" className="form-control" id="price" name="price" defaultValue={adat.price} onChange={handleInputChange}/>
            </div>
           
            <button type="submit" className="btn btn-success">Mentés</button> &nbsp;&nbsp;&nbsp;
            <span className="btn btn-warning"><Link to="/" style={{textDecoration: 'none', color: 'red'}}>Vissza</Link></span>
        </form>
        </div>
    );
}