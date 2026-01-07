import { NavLink, Outlet } from "react-router-dom"

function Contact() {
  return (
    <div>
        <h1>Contact</h1>

        <NavLink to="/contact/me">Contact Me</NavLink>
        <NavLink to="/contact/us">Contact US</NavLink>  

        <Outlet/>
    </div>
  )
}

export default Contact