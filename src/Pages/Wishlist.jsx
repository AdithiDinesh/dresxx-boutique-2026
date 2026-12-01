import {
  faBagShopping,
  faFeather,
  faHeart,
  faRulerCombined,
  faTrashCan,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Card from "react-bootstrap/Card";
import Header from "../Components/Header";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { removeWishlistItem } from "../redux/slices/wishlistSlice";
import Swal from "sweetalert2";
import { addToBag } from "../redux/slices/cartSlice";
import { formatINR } from "../utils/formatINR";

function Wishlist() {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlistReducer);
  const bagItems = useSelector((state) => state.cartReducer);

  const handleMoveToBag = async (item) => {
    const dressId = String(item.dressId || item.id);
    const defaultSize = item.sizes?.[0] || "M";
    const bagId = `${dressId}_${defaultSize}`;
    const existingItem = bagItems?.find((b) => String(b?.id) === bagId);
    await dispatch(addToBag({ dress: { ...item, id: dressId }, selectedSize: defaultSize }));
    await dispatch(removeWishlistItem(item.id));
    Swal.fire({
      title: "Moved to Bag",
      text: existingItem
        ? `${existingItem.title} (Size ${defaultSize}) quantity increased`
        : `${item.title} (Size ${defaultSize}) moved from Wishlist to Shopping Bag`,
      icon: "success",
      confirmButtonText: "OK",
    });
  };

  return (
    <>
      <Header />
      <div className="container my-5 pt-4">
        {wishlistItems?.length > 0 ? (
          <>
            <div
              className="d-flex justify-content-between align-items-end pt-4 mb-4 border-bottom pb-3"
              style={{ borderColor: "rgba(183, 110, 121, 0.2)" }}
            >
              <div>
                <h1 className="luxury-heading fw-bold mb-1">
                  <FontAwesomeIcon icon={faHeart} className="me-2 text-danger" />
                  My Saved Wishlist
                </h1>
                <p className="text-muted-cocoa mb-0">
                  Your curated shortlist of Drsxx pieces—move any dress directly to your bag.
                </p>
              </div>
              <Link to="/" className="btn btn-outline-rosegold btn-sm px-3">
                Explore Collection
              </Link>
            </div>
            <div className="row g-4 pt-1">
              {wishlistItems.map((item) => (
                <div key={item.id} className="col-12 col-md-6 col-lg-4">
                  <Card className="h-100 boutique-card">
                    <div className="boutique-card-media">
                      <Card.Img
                        className="boutique-card-img"
                        variant="top"
                        src={item.thumbnail}
                        alt={item.title}
                      />
                      <div className="boutique-card-overlay" />
                      <div className="position-absolute top-0 start-0 m-3 d-flex gap-2">
                        <span className="badge bg-white text-dark border px-2 py-1">
                          {item.year}
                        </span>
                        <span className="badge bg-rosegold fw-semibold px-2 py-1">
                          {item.category}
                        </span>
                      </div>
                      <div className="position-absolute bottom-0 start-0 m-3 text-white">
                        <small
                          className="fw-semibold text-uppercase"
                          style={{ letterSpacing: "0.08em", color: "#f9dce1" }}
                        >
                          {item.brand}
                        </small>
                      </div>
                    </div>
                    <Card.Body className="d-flex flex-column justify-content-between p-4">
                      <div>
                        <Card.Title className="luxury-heading fs-5 fw-bold mb-2">
                          {item.title}
                        </Card.Title>
                        <div className="row g-2 mb-3">
                          <div className="col-6">
                            <div className="spec-chip">
                              <FontAwesomeIcon icon={faFeather} className="text-rosegold me-1" />
                              {item.fabric}
                            </div>
                          </div>
                          <div className="col-6">
                            <div className="spec-chip">
                              <FontAwesomeIcon
                                icon={faRulerCombined}
                                className="text-rosegold me-1"
                              />
                              {item.fit}
                            </div>
                          </div>
                        </div>
                        <p className="fw-bold text-rosegold fs-5 mb-3">
                          {formatINR(item.price)}
                        </p>
                      </div>
                      <div
                        className="d-flex justify-content-between align-items-center border-top pt-3 gap-2"
                        style={{ borderColor: "rgba(183, 110, 121, 0.2)" }}
                      >
                        <button
                          className="btn btn-outline-danger btn-sm"
                          title="Remove from Wishlist"
                          onClick={() => dispatch(removeWishlistItem(item.id))}
                        >
                          <FontAwesomeIcon icon={faTrashCan} />
                        </button>
                        <Link
                          to={`/products/${item.dressId || item.id}`}
                          className="btn btn-outline-rosegold btn-sm flex-grow-1"
                        >
                          View
                        </Link>
                        <button
                          onClick={() => handleMoveToBag(item)}
                          className="btn btn-rosegold btn-sm flex-grow-1"
                        >
                          <FontAwesomeIcon icon={faBagShopping} className="me-1" /> Move to Bag
                        </button>
                      </div>
                    </Card.Body>
                  </Card>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="d-flex flex-column align-items-center justify-content-center my-5 py-5 text-center">
            <div className="empty-state-icon mb-4">
              <FontAwesomeIcon icon={faHeart} />
            </div>
            <h2 className="luxury-heading fw-bold mb-2">Your Wishlist is Empty</h2>
            <p className="text-muted-cocoa mb-4" style={{ maxWidth: "420px" }}>
              Save your favorite gowns, sarees, and linen dresses from the Drsxx Boutique to
              compare silhouettes and book fittings.
            </p>
            <Link to="/" className="btn btn-rosegold px-4 py-2">
              Browse Collection
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

export default Wishlist;
