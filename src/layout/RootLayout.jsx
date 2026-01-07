import React from 'react'
import { Outlet , NavLink   } from 'react-router-dom';


function RootLayout() {
    return (
        <>
            <header className='flex gap-[20px]'>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">about</NavLink>
                <NavLink to="/contact">contact</NavLink>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/Ctr">Ctr</NavLink>
            </header>
            <main>
                <Outlet />  
            </ main>
            <footer></footer>

            
        </>
    );
}

export default RootLayout;