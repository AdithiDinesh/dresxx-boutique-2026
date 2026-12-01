import { Link } from "react-router-dom";
import Header from "../Components/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGem } from "@fortawesome/free-solid-svg-icons";

function PageNotFound() {
  return (
    <>
      <Header />
      <div
        style={{ minHeight: "80vh" }}
        className="d-flex justify-content-center align-items-center flex-column text-center px-3 pt-5"
      >
        <div className="empty-state-icon mb-4">
          <FontAwesomeIcon icon={faGem} />
        </div>
        <h1 className="luxury-heading fw-bold mb-2">404 &mdash; Page Not Found</h1>
        <p className="text-muted-cocoa mb-4" style={{ maxWidth: "420px" }}>
          The piece or page you are looking for is no longer on this rack. Let&apos;s take you back
          to the Drsxx Boutique collection.
        </p>
        <Link to="/" className="btn btn-rosegold px-4 py-2">
          Back to Collection
        </Link>
      </div>
    </>
  );
}

export default PageNotFound;
