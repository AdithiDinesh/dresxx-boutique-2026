import { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getAllProducts, resetFilters, setFilter } from "../redux/slices/productSlice";
import { addToWishlist, removeWishlistItem } from "../redux/slices/wishlistSlice";
import Header from "../Components/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBackward,
  faCalendarCheck,
  faFeather,
  faForward,
  faHeart,
  faRotateLeft,
  faRulerCombined,
  faScissors,
} from "@fortawesome/free-solid-svg-icons";
import Swal from "sweetalert2";
import { formatINR } from "../utils/formatINR";

const CATEGORIES = [
  "All",
  "Evening Gowns",
  "Ethnic & Bridal",
  "Cocktail",
  "Summer Linen",
  "Co-ord Sets",
];
const FABRICS = ["All", "Silk", "Chiffon", "Velvet", "Organic Linen", "Georgette"];
const SIZES = ["All", "XS", "S", "M", "L", "XL"];

function Products() {
  const { loading, allProducts, filters, error } = useSelector((state) => state.productReducer);
  const wishlistItems = useSelector((state) => state.wishlistReducer);
  const { isAdmin } = useSelector((state) => state.authReducer);
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const productPerPage = 6;
  const totalPages = Math.ceil(allProducts?.length / productPerPage);
  const safeCurrentPage = totalPages > 0 ? Math.min(currentPage, totalPages) : 1;
  const currentPageLastIndex = safeCurrentPage * productPerPage;
  const currentPageFirstIndex = currentPageLastIndex - productPerPage;
  const visibleProductArray = allProducts?.slice(currentPageFirstIndex, currentPageLastIndex);

  const navigateNextPage = () => {
    safeCurrentPage < totalPages && setCurrentPage(safeCurrentPage + 1);
  };

  const navigatePrevPage = () => {
    safeCurrentPage > 1 && setCurrentPage(safeCurrentPage - 1);
  };

  useEffect(() => {
    dispatch(getAllProducts());
  }, [dispatch]);

  const findWishlistEntry = (dressId) =>
    wishlistItems?.find((item) => String(item.dressId || item.id) === String(dressId));

  const isInWishlist = (dressId) => Boolean(findWishlistEntry(dressId));

  const toggleWishlist = async (dress) => {
    const existingEntry = findWishlistEntry(dress.id);
    if (existingEntry) {
      const res = await Swal.fire({
        title: "Already in Wishlist",
        text: `${dress.title} is already saved in your Wishlist.`,
        icon: "info",
        showDenyButton: true,
        confirmButtonText: "Keep Saved",
        denyButtonText: "Remove",
      });
      if (res.isDenied) {
        await dispatch(removeWishlistItem(existingEntry.id));
        Swal.fire({
          title: "Removed from Wishlist",
          text: `${dress.title} removed from your Wishlist.`,
          icon: "info",
          timer: 1400,
          showConfirmButton: false,
        });
      }
    } else {
      const action = await dispatch(addToWishlist(dress));
      if (addToWishlist.rejected.match(action)) {
        Swal.fire({
          title: "Already in Wishlist",
          text: `${dress.title} is already saved in your Wishlist.`,
          icon: "info",
          confirmButtonText: "OK",
        });
        return;
      }
      Swal.fire({
        title: "Saved to Wishlist!",
        text: `${dress.title} added to your Wishlist.`,
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  return (
    <>
      <Header insideProduct={true} />

      <div className="hero-banner pt-5 pb-5 mt-5">
        <div className="container py-4">
          <div className="row align-items-center g-4">
            <div className="col-lg-8">
              <span className="badge bg-rosegold px-3 py-2 rounded-pill fw-semibold mb-3">
                DRSXX ATELIER &bull; 2026 COLLECTION
              </span>
              <h1 className="luxury-heading fw-bold display-5 mb-3">
                Curated Couture, Bridal &amp; Resort Dresses
              </h1>
              <p className="text-muted-cocoa fs-6 mb-4" style={{ maxWidth: "620px" }}>
                Hand-finished silhouettes crafted in pure mulberry silk, organic linen, and
                handloom Chanderi. Shop ready-to-wear or book a private boutique fitting.
              </p>
              <div className="d-flex flex-wrap gap-4 small text-rosegold fw-semibold">
                <span>
                  <FontAwesomeIcon icon={faScissors} className="me-2" />
                  Complimentary Alterations
                </span>
                <span>
                  <FontAwesomeIcon icon={faCalendarCheck} className="me-2" />
                  Private Styling &amp; Fittings
                </span>
                <span>
                  <FontAwesomeIcon icon={faFeather} className="me-2" />
                  Artisanal Natural Fabrics
                </span>
              </div>
            </div>
            <div className="col-lg-4 text-lg-end">
              <div className="d-inline-flex flex-wrap gap-2">
                <Link to="/appointments" className="btn btn-rosegold px-4 py-2">
                  Book Fitting <FontAwesomeIcon icon={faArrowRight} className="ms-1" />
                </Link>
                {isAdmin && (
                  <Link to="/manage" className="btn btn-outline-rosegold px-3 py-2">
                    Manage Catalog
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container my-4">
        <div className="filter-bar-card p-3 p-md-4 mb-4">
          <div className="row g-3 align-items-center">
            <div className="col-lg-6">
              <div className="d-flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      dispatch(setFilter({ category: cat }));
                      setCurrentPage(1);
                    }}
                    className={`btn btn-sm category-pill ${
                      filters.category === cat ? "btn-rosegold" : "btn-outline-rosegold"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="col-6 col-lg-2">
              <select
                value={filters.fabric}
                onChange={(e) => {
                  dispatch(setFilter({ fabric: e.target.value }));
                  setCurrentPage(1);
                }}
                className="form-select form-select-sm bg-white"
              >
                {FABRICS.map((f) => (
                  <option key={f} value={f}>
                    {f === "All" ? "All Fabrics" : f}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-6 col-lg-2">
              <select
                value={filters.size}
                onChange={(e) => {
                  dispatch(setFilter({ size: e.target.value }));
                  setCurrentPage(1);
                }}
                className="form-select form-select-sm bg-white"
              >
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s === "All" ? "All Sizes" : `Size ${s}`}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-9 col-lg-1">
              <select
                value={filters.sortBy}
                onChange={(e) => {
                  dispatch(setFilter({ sortBy: e.target.value }));
                  setCurrentPage(1);
                }}
                className="form-select form-select-sm bg-white"
                title="Sort dresses"
              >
                <option value="default">Sort</option>
                <option value="price-asc">Price ↑</option>
                <option value="price-desc">Price ↓</option>
                <option value="year-desc">Newest</option>
              </select>
            </div>
            <div className="col-3 col-lg-1 text-end">
              <button
                onClick={() => {
                  dispatch(resetFilters());
                  setCurrentPage(1);
                }}
                className="btn btn-outline-secondary btn-sm w-100"
                title="Reset Filters"
              >
                <FontAwesomeIcon icon={faRotateLeft} />
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center my-5 py-5">
            <img
              width="72"
              src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Loading_icon.gif"
              alt="Loading"
            />
            <p className="mt-3 text-muted-cocoa fw-semibold">Curating the Drsxx Boutique...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger shadow-sm text-center my-5 p-4">
            <h5 className="fw-bold mb-2">JSON Server Connection Error</h5>
            <p className="mb-0">{error}</p>
          </div>
        ) : visibleProductArray?.length > 0 ? (
          <>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="text-muted-cocoa small fw-semibold">
                Showing {visibleProductArray.length} of {allProducts.length} pieces
              </span>
            </div>

            <div className="row g-4">
              {visibleProductArray.map((dress) => {
                const saved = isInWishlist(dress.id);
                return (
                  <div key={dress.id} className="col-12 col-md-6 col-lg-4">
                    <Card className="h-100 boutique-card">
                      <div className="boutique-card-media">
                        <Card.Img
                          className="boutique-card-img"
                          variant="top"
                          src={dress.thumbnail}
                          alt={dress.title}
                        />
                        <div className="boutique-card-overlay" />
                        <div className="position-absolute top-0 start-0 m-3 d-flex gap-2">
                          <span className="badge bg-white text-dark border px-2 py-1">
                            {dress.year}
                          </span>
                          <span className="badge bg-rosegold fw-semibold px-2 py-1">
                            {dress.category}
                          </span>
                        </div>
                        <button
                          onClick={() => toggleWishlist(dress)}
                          className={`btn btn-sm position-absolute top-0 end-0 m-3 rounded-pill px-2 shadow-sm ${
                            saved ? "btn-danger" : "btn-light"
                          }`}
                          style={{ height: "34px" }}
                          title={saved ? "Already in Wishlist" : "Save to Wishlist"}
                        >
                          <FontAwesomeIcon icon={faHeart} className={saved ? "me-1" : ""} />
                          {saved && <span className="small fw-semibold">Saved</span>}
                        </button>
                        <div className="position-absolute bottom-0 start-0 m-3 text-white">
                          <small
                            className="fw-semibold text-uppercase"
                            style={{ letterSpacing: "0.1em", color: "#f9dce1" }}
                          >
                            {dress.brand}
                          </small>
                        </div>
                      </div>

                      <Card.Body className="d-flex flex-column justify-content-between p-4">
                        <div>
                          <Card.Title className="luxury-heading fs-5 fw-bold mb-2">
                            {dress.title}
                          </Card.Title>
                          <div className="row g-2 mb-3">
                            <div className="col-4">
                              <div className="spec-chip text-truncate" title={dress.fabric}>
                                <FontAwesomeIcon icon={faFeather} className="text-rosegold me-1" />
                                {dress.fabric}
                              </div>
                            </div>
                            <div className="col-4">
                              <div className="spec-chip text-truncate" title={dress.fit}>
                                <FontAwesomeIcon
                                  icon={faRulerCombined}
                                  className="text-rosegold me-1"
                                />
                                {dress.fit}
                              </div>
                            </div>
                            <div className="col-4">
                              <div className="spec-chip">
                                {dress.sizes?.length || 0} Sizes
                              </div>
                            </div>
                          </div>
                        </div>

                        <div
                          className="d-flex justify-content-between align-items-center pt-3 border-top"
                          style={{ borderColor: "rgba(183, 110, 121, 0.2)" }}
                        >
                          <div>
                            <div className="d-flex align-items-center gap-1 small text-muted-cocoa mb-1">
                              <span
                                className="rounded-circle d-inline-block border"
                                style={{
                                  width: "10px",
                                  height: "10px",
                                  backgroundColor: dress.colorHex || "#d8a7b1",
                                }}
                              />
                              {dress.color}
                            </div>
                            <span className="fw-bold text-rosegold fs-5">
                              {formatINR(dress.price)}
                            </span>
                          </div>
                          <Link
                            to={`/products/${dress.id}`}
                            className="btn btn-rosegold btn-sm px-3"
                          >
                            View Piece
                          </Link>
                        </div>
                      </Card.Body>
                    </Card>
                  </div>
                );
              })}
            </div>

            {totalPages > 1 && (
              <div className="d-flex justify-content-center align-items-center gap-3 my-5">
                <button
                  onClick={navigatePrevPage}
                  disabled={safeCurrentPage === 1}
                  className="btn btn-outline-rosegold btn-sm px-3"
                >
                  <FontAwesomeIcon icon={faBackward} />
                </button>
                <span className="fw-semibold">
                  Page {safeCurrentPage} of {totalPages}
                </span>
                <button
                  onClick={navigateNextPage}
                  disabled={safeCurrentPage === totalPages}
                  className="btn btn-outline-rosegold btn-sm px-3"
                >
                  <FontAwesomeIcon icon={faForward} />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center my-5 py-5">
            <h4 className="luxury-heading fw-bold">No dresses match your filter</h4>
            <p className="text-muted-cocoa">
              Try clearing your search or selecting another category or fabric.
            </p>
            <button
              onClick={() => dispatch(resetFilters())}
              className="btn btn-rosegold px-4"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default Products;
