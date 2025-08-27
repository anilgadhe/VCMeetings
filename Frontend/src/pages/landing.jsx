import React from 'react'
import './landing.css'
import { Link } from 'react-router-dom'

export default function Landing() {
    return (
        <div className='background-img'>
            <nav className="navbar navbar-expand-lg mx-2 ">
                <div className="container-fluid">
                    <Link className="navbar-brand text-white fw-bold fs-3" to="/">Meetings vedio call</Link>

                    <div className='ms-auto'>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon bg-light"></span>
                        </button>
                        <div className="collapse navbar-collapse " id="navbarNavDropdown">
                            <ul className="navbar-nav">
                                <li className="nav-item">
                                    <Link className="nav-link active text-white fw-bold" aria-current="page" >Join as guest</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link text-white fw-bold" >Register</Link>
                                </li>
                                <li className="nav-item ">
                                    <Link className="btn btn-warning text-white fw-bold" >Login</Link>
                                </li>

                            </ul>
                        </div>
                    </div>
                </div>
            </nav>

            <div className='row p-5'>
                <div className='col-lg-7 col-md-12'>
                     <div className=' text-white mt-5' style={{fontSize:"80px",fontFamily:"sans-serif"}}>
                        <span className='text-warning'>Connect</span> with your Loved Ones

                     </div>
                     <span className='text-white fs-1'>
                        cover distance by Meetings  Vedio call
                     </span>
                     <div>
                        <button className='btn btn-warning p-2 text-white fw-bold w-25 my-3'>Get Started</button>
                     </div>
                </div>

                <div className='col-lg-5 col-md-12'>
                    <img src='images/vc.jpg' className='rounded rounded-1 img-fluid' alt='vedio-illustrate' />
                </div>

            </div>
        </div>
    )
}
