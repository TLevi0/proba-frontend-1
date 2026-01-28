import { useNavigate, Link } from "react-router-dom";
import '../App.css'
import axios from 'axios'
export const New = () => {
    const navigate = useNavigate();

    return (
        <div className="p-5 content bg-whitesmoke text-center">
            <h2>Új termék</h2>
        <form
        onSubmit={async (event) =>{
        event.preventDefault();
    try{
        await axios.post(`https://localhost:7242/api/Products`,
        {
        name: event.target.name.value,
        price: event.target.price.value,
        },
        {
        headers: {
        'Content-Type': 'application/json',
        },
        })
        navigate('/');
        } catch(error) {
        console.log('Hiba az adatok mentése közben:',error)
        }
}}>
            <div className="form-group row pb-3">
                <label htmlFor="name" className="form-label">Név</label>
                <input type="text" className="form-control" id="name" name="name" />
            </div>
            <div className="form-group row pb-3">
                <label htmlFor="price" className="form-label">Ár</label>
                <input type="text" className="form-control" id="price" name="price" />
            </div>
            <button type="submit" className="btn btn-success">Mentés</button> &nbsp;&nbsp;&nbsp;
           <span className="btn btn-warning">
            <Link to="/" style={{textDecoration: 'none', color: 'red'}}>
            Vissza</Link></span>
        </form>
        </div>
    );
}