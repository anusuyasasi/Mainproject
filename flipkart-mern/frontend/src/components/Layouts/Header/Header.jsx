import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Searchbar from "./Searchbar";
import logo from "../../../assets/images/logo.png";
import PrimaryDropDownMenu from "./PrimaryDropDownMenu";
import SecondaryDropDownMenu from "./SecondaryDropDownMenu";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Header = () => {

  const { cartItems } = useSelector((state) => state.cart);

  const [togglePrimaryDropDown, setTogglePrimaryDropDown] = useState(false);
  const [toggleSecondaryDropDown, setToggleSecondaryDropDown] = useState(false);

  // get user from localStorage
  const userData = localStorage.getItem("user");
  const user = userData ? JSON.parse(userData) : null;

  // logout function
  const logoutHandler = () => {

    localStorage.removeItem("user");
    localStorage.removeItem("token");

    window.location.reload();

  };

  return (

    <header className="bg-primary-blue fixed top-0 py-2.5 w-full z-10">

      <div className="w-full sm:w-9/12 px-2 sm:px-4 m-auto flex justify-between items-center">

        {/* Logo + Search */}
        <div className="flex items-center flex-1">

          <Link className="h-7 mr-3" to="/">
            <img
              draggable="false"
              className="h-full w-full object-contain"
              src={logo}
              alt="Flipkart Logo"
            />
          </Link>

          <Searchbar />

        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6 relative">

          {/* LOGIN / USER NAME */}

          {!user ? (

            <Link
              to="/login"
              className="px-6 py-1 bg-white text-primary-blue font-medium rounded-sm"
            >
              Login
            </Link>

          ) : (

            <div
              className="flex items-center text-white font-medium cursor-pointer gap-1"
              onClick={() =>
                setTogglePrimaryDropDown(!togglePrimaryDropDown)
              }
            >

              {user.name}

              {togglePrimaryDropDown ? (
                <ExpandLessIcon sx={{ fontSize: 18 }} />
              ) : (
                <ExpandMoreIcon sx={{ fontSize: 18 }} />
              )}

            </div>

          )}

          {/* USER DROPDOWN */}

          {togglePrimaryDropDown && user && (

            <PrimaryDropDownMenu
              user={user}
              logoutHandler={logoutHandler}
              setTogglePrimaryDropDown={setTogglePrimaryDropDown}
            />

          )}

          {/* MORE MENU */}

          <div
            className="hidden sm:flex items-center text-white gap-1 cursor-pointer"
            onClick={() =>
              setToggleSecondaryDropDown(!toggleSecondaryDropDown)
            }
          >

            More

            {toggleSecondaryDropDown ? (
              <ExpandLessIcon sx={{ fontSize: 18 }} />
            ) : (
              <ExpandMoreIcon sx={{ fontSize: 18 }} />
            )}

          </div>

          {toggleSecondaryDropDown && <SecondaryDropDownMenu />}

          {/* CART */}

          <Link
            to="/cart"
            className="flex items-center text-white gap-2 relative"
          >

            <ShoppingCartIcon />

            {cartItems.length > 0 && (

              <span className="absolute -top-2 left-3 bg-red-500 text-xs px-2 rounded-full text-white">
                {cartItems.length}
              </span>

            )}

            Cart

          </Link>

        </div>

      </div>

    </header>

  );
};

export default Header;