import { Navbar as BSNavbar, Nav, Container } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import {
  House,
  CurrencyBitcoin,
  CashCoin,
  Newspaper,
  BoxArrowRight,
} from "react-bootstrap-icons";

import icon from "../image/cryptocurrency.png";
import "./navbar.css";

import { logoutUser, getCurrentUser } from "../utils/auth";

const Navbar = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    if(confirm("Are you sure you want to logout?")){
      logoutUser()
      
      navigate("/login");
    };
  };

  return (
    <div className="nav-container">
      <BSNavbar
        bg="dark"
        variant="dark"
        expand="lg"
        className="custom-navbar"
        style={{ height: "100%", width: "100%" }}
      >
        <Container fluid className="custom-container">
          <BSNavbar.Brand
            as={Link}
            to="/"
            className="d-flex align-items-center gap-2 mb-3"
          >
            <img
              src={icon}
              alt="logo"
              style={{ width: "40px", height: "40px" }}
            />
            <span className="fs-4 fw-bold text-white">Cryptoverse</span>
          </BSNavbar.Brand>

          <BSNavbar.Toggle aria-controls="main-navbar" />

          <BSNavbar.Collapse id="main-navbar" className="w-100">
            <Nav className="flex-column w-100">

              <Nav.Link
                as={Link}
                to="/"
                className="d-flex align-items-center gap-2"
              >
                <House />
                Home
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/cryptocurrencies"
                className="d-flex align-items-center gap-2"
              >
                <CurrencyBitcoin />
                Cryptocurrencies
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/exchanges"
                className="d-flex align-items-center gap-2"
              >
                <CashCoin />
                Exchanges
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/news"
                className="d-flex align-items-center gap-2"
              >
                <Newspaper />
                News
              </Nav.Link>

              
                <Nav.Link
                  onClick={handleLogout}
                  className="d-flex align-items-center gap-2 text-danger"
                  style={{ cursor: "pointer" }}
                >
                  <BoxArrowRight />
                  Logout
                </Nav.Link>
              

            </Nav>
          </BSNavbar.Collapse>
        </Container>
      </BSNavbar>
    </div>
  );
};

export default Navbar;