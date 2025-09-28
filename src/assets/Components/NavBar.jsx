import Button from "./Button";
import logoTmdb from "../icons/29c6fee-blue_short.svg";
import ButtonDarkMode from "./ButtonDarkMode";
import SearchBar from "./SearchBar";

function NavBar() {
  return (
    <div className="nav-bar flex-row">
      <img
        className="nav-bar--logo"
        src={logoTmdb}
        onClick={() => window.open("/", "_self")}
      ></img>
      <div className="nav-bar--center-btns-ctn">
        <Button
          className="nav-bar--button"
          text="MOVIES"
          link="/movies"
        ></Button>
        <Button className="nav-bar--button" text="TV" link="/tv"></Button>
      </div>
     
      <ButtonDarkMode />
      
    </div>
  );
}

export default NavBar;
