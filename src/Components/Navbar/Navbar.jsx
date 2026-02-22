import './Navbar.css'

const Navbar=()=>{
    return(
        <>
            <div className="nav">
                <h3 className='nav-logo'>EV-Web</h3>
                <ul className='nav-menu'>
                    <li>Home</li>
                    <li>Expolore</li>
                    <li>About</li>
                    <li className='nav-active'>Contact</li>
                </ul>
            </div>
        </>
    )
}
export default Navbar;