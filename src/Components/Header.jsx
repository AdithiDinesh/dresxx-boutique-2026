import {
  faBagShopping,
  faCalendarCheck,
  faGem,
  faHeart,
  faLock,
  faSliders,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link, useLocation } from "react-router-dom";
import Badge from "react-bootstrap/Badge";
import { useDispatch, useSelector } from "react-redux";
import { searchProduct } from "../redux/slices/productSlice";
import BrandLogo from "./BrandLogo";

function Header({ insideProduct }) {
  const wishlistItems = useSelector((state) => state.wishlistReducer);
  const bagItems = useSelector((state) => state.cartReducer);
  const { isAdmin } = useSelector((state) => state.authReducer);
  const { search } = useSelector((state) => state.productReducer.filters);
  const dispatch = useDispatch();
  const { pathname } = useLocation();

  const navClass = (path) =>
    `text-decoration-none fw-semibold small nav-pill-link ${
      pathname === path ? "active-nav" : ""
    }`;

  return (
    <Navbar expand="lg" variant="light" className="fixed-top shadow-sm boutique-nav py-2">
      <Container>
        <Navbar.Brand className="py-0">
          <Link to="/" className="text-decoration-none">
            <BrandLogo size={36} />
          </Link>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-lg-center gap-2 mt-2 mt-lg-0">
            {insideProduct && (
              <Nav.Item className="me-lg-2">
                <input
                  value={search}
                  onChange={(e) => dispatch(searchProduct(e.target.value))}
                  type="text"
                  className="form-control form-control-sm bg-white border"
                  style={{ minWidth: "220px", borderColor: "rgba(183, 110, 121, 0.35)" }}
                  placeholder="Search dress, fabric, style..."
                />
              </Nav.Item>
            )}
            <Link to="/" className={navClass("/")}>
              <FontAwesomeIcon icon={faGem} className="me-1 text-rosegold" /> Collection
            </Link>
            <Link to="/appointments" className={navClass("/appointments")}>
              <FontAwesomeIcon icon={faCalendarCheck} className="me-1 text-rosegold" /> Fittings
            </Link>
            <Link to="/manage" className={navClass("/manage")}>
              <FontAwesomeIcon
                icon={isAdmin ? faSliders : faLock}
                className={`me-1 ${isAdmin ? "text-rosegold" : "text-muted-cocoa"}`}
              />{" "}
              {isAdmin ? "Manage (Admin)" : "Admin"}
            </Link>
            <Link to="/wishlist" className={navClass("/wishlist")}>
              <FontAwesomeIcon icon={faHeart} className="text-danger me-1" />
              Wishlist <Badge bg="danger" pill>{wishlistItems?.length || 0}</Badge>
            </Link>
            <Link
              to="/cart"
              className={`${navClass("/cart")} border`}
              style={{ borderColor: "rgba(183, 110, 121, 0.45)" }}
            >
              <FontAwesomeIcon icon={faBagShopping} className="text-rosegold me-1" />
              Bag <Badge className="bg-rosegold" bg="secondary" pill>{bagItems?.length || 0}</Badge>
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
