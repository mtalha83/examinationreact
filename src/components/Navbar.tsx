import { NavLink } from "react-router";

const Navbar = () => {
    return (
        <ul>
            <li>
                <NavLink to="/" >
                    Home
                </NavLink>
            </li>
            <li>
                <NavLink to="/login" >
                    Login
                </NavLink>
            </li>
            <li>
                <NavLink to="/signup" >
                    Signup
                </NavLink>
            </li>
            
        </ul>
    );
};

export default Navbar;
