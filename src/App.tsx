import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './app/Home'
import Films from './app/features/films/Films'
import Customers from './app/features/customers/Customers'
import Actors from './app/features/actors/Actors'
import Film from './app/features/films/film/Film'
import Actor from './app/features/actors/actor/Actor'
import Customer from './app/features/customers/customer/Customer'


function App() {

  return (
    <>
      <div className="menu d-flex">
        <img src="logo.jpeg" />
        <nav className="w-100">
          <ul>
            <li>  <Link to="/">Home</Link>{' '} </li>
            <li> <Link to="/movies" >Movies</Link> </li>
            <li> <Link to="/customers" >Customers</Link></li>
            <li> <Link to="/actors" >Actors</Link></li>
          </ul>
        </nav>
      </div>
      <div className='parent-component'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Films />} />
          <Route path="/movies/:id" element={<Film />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/customers/:id" element={<Customer />} />
          <Route path="/actors" element={<Actors />} />
          <Route path="/actors/:id" element={<Actor />} />
        </Routes>
      </div>
    </>
  )
}

export default App
