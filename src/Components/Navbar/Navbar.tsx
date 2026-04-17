import "./Navbar.css"

const Navbar = () => {
    return (
        <div className="p-5 w-max nav-hamburger-wrapper">
            <div className={"nav-hamburger1 w-10"}></div>
            <div className={"nav-hamburger2 w-7"}></div>
            <div className={"nav-hamburger3 w-5"}></div>
        </div>
    );
};

export default Navbar;