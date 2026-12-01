import { useState } from "react";
import { FaFacebook, FaInstagram, FaPinterest, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import BrandLogo from "./BrandLogo";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    Swal.fire({
      title: "Welcome to Drsxx Atelier!",
      text: `Lookbook & seasonal drops will be sent to ${email}.`,
      icon: "success",
      timer: 2000,
      showConfirmButton: false,
    });
    setEmail("");
  };

  return (
    <footer
      className="container-fluid p-5 mt-auto border-top"
      style={{
        background: "rgba(255, 252, 249, 0.96)",
        borderColor: "rgba(183, 110, 121, 0.22)",
        color: "#1f1b18",
      }}
    >
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-4">
            <div className="mb-3">
              <BrandLogo size={38} />
            </div>
            <p className="text-muted-cocoa small lh-lg mb-0">
              Curated couture, bridal ensembles, and effortless resort wear. Save favorites to your
              wishlist, book private styling &amp; fitting appointments, and shop online.
            </p>
          </div>

          <div className="col-lg-2 col-6">
            <h6
              className="mb-3 fw-bold text-rosegold text-uppercase"
              style={{ letterSpacing: "0.08em" }}
            >
              Boutique
            </h6>
            <p className="mb-2">
              <Link to="/" className="text-muted-cocoa text-decoration-none footer-link small">
                Collection
              </Link>
            </p>
            <p className="mb-2">
              <Link to="/wishlist" className="text-muted-cocoa text-decoration-none footer-link small">
                My Wishlist
              </Link>
            </p>
            <p className="mb-2">
              <Link to="/cart" className="text-muted-cocoa text-decoration-none footer-link small">
                Shopping Bag
              </Link>
            </p>
            <p className="mb-0">
              <Link
                to="/appointments"
                className="text-muted-cocoa text-decoration-none footer-link small"
              >
                Fitting Appointments
              </Link>
            </p>
          </div>

          <div className="col-lg-3 col-6">
            <h6
              className="mb-3 fw-bold text-rosegold text-uppercase"
              style={{ letterSpacing: "0.08em" }}
            >
              Atelier Hours
            </h6>
            <p className="mb-2 text-muted-cocoa small">Mon - Fri: 10:30 AM - 8:30 PM</p>
            <p className="mb-2 text-muted-cocoa small">Saturday: 10:30 AM - 9:00 PM</p>
            <p className="mb-0 text-muted-cocoa small">Sunday: Private Bridal Fittings</p>
          </div>

          <div className="col-lg-3">
            <h6
              className="mb-3 fw-bold text-rosegold text-uppercase"
              style={{ letterSpacing: "0.08em" }}
            >
              Lookbook Club
            </h6>
            <form onSubmit={handleSubscribe} className="d-flex mb-3 gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email for seasonal drops"
                className="form-control form-control-sm bg-white"
                style={{ borderColor: "rgba(183, 110, 121, 0.35)" }}
              />
              <button type="submit" className="btn btn-rosegold btn-sm px-3">
                Join
              </button>
            </form>
            <div className="d-flex gap-3 fs-5 text-muted-cocoa">
              <FaInstagram className="footer-icon" />
              <FaPinterest className="footer-icon" />
              <FaWhatsapp className="footer-icon" />
              <FaFacebook className="footer-icon" />
              <MdEmail className="footer-icon" />
              <IoCall className="footer-icon" />
            </div>
          </div>
        </div>
        <hr className="my-4" style={{ borderColor: "rgba(183, 110, 121, 0.2)" }} />
        <p className="text-center text-muted-cocoa small mb-0">
          Copyright &copy; {new Date().getFullYear()} Drsxx Boutique. Built with React, Redux
          Toolkit &amp; JSON Server.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
