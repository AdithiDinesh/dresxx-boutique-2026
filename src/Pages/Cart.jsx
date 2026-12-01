import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../Components/Header";
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBagShopping,
  faShieldHalved,
  faTag,
  faTrashCan,
} from "@fortawesome/free-solid-svg-icons";
import {
  decQuantity,
  emptyBag,
  incQuantity,
  placeOrder,
  removeBagItem,
} from "../redux/slices/cartSlice";
import Swal from "sweetalert2";
import { formatINR } from "../utils/formatINR";

function Cart() {
  const bagItems = useSelector((state) => state.cartReducer);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);

  const totalUnits = bagItems?.reduce((sum, i) => sum + i.quantity, 0) || 0;
  const subtotal = bagItems?.reduce((sum, item) => sum + Number(item.totalPrice), 0) || 0;
  const discountAmount = discountApplied ? Math.round(subtotal * 0.1) : 0;
  const finalTotal = subtotal - discountAmount;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === "DRSXX10") {
      setDiscountApplied(true);
      Swal.fire({
        title: "Promo Applied!",
        text: "10% Atelier privilege discount applied to your bag.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    } else {
      Swal.fire({
        title: "Invalid Code",
        text: "Try code DRSXX10 for 10% off your boutique order.",
        icon: "info",
        confirmButtonText: "OK",
      });
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    await dispatch(
      placeOrder({
        buyerName,
        buyerEmail,
        items: bagItems.map((item) => ({
          id: item.dressId || item.id,
          title: item.title,
          selectedSize: item.selectedSize || "M",
          quantity: item.quantity,
          totalPrice: item.totalPrice,
        })),
        totalAmount: finalTotal,
        discountAmount,
        status: "Confirmed",
        bookedAt: new Date().toISOString(),
      })
    );
    Swal.fire({
      title: "Order Confirmed!",
      text: `Thank you, ${buyerName}. Your Drsxx Boutique order confirmation has been sent to ${buyerEmail}.`,
      icon: "success",
      confirmButtonText: "OK",
    });
    navigate("/appointments");
  };

  return (
    <>
      <Header />
      <div className="container my-5 pt-4">
        {bagItems?.length > 0 ? (
          <>
            <div
              className="pt-4 mb-3 border-bottom pb-3"
              style={{ borderColor: "rgba(183, 110, 121, 0.2)" }}
            >
              <h1 className="luxury-heading fw-bold mb-1">
                <FontAwesomeIcon icon={faBagShopping} className="me-2 text-rosegold" />
                Shopping Bag
              </h1>
              <p className="text-muted-cocoa mb-0">
                Review your selected pieces, sizes, and complete your boutique checkout.
              </p>
            </div>
            <div className="row g-4">
              <div className="col-lg-8">
                <div className="filter-bar-card p-3 p-md-4">
                  <div className="table-responsive">
                    <table className="table table-borderless align-middle mb-2">
                      <thead
                        className="border-bottom"
                        style={{ borderColor: "rgba(183, 110, 121, 0.25)" }}
                      >
                        <tr className="text-rosegold small text-uppercase">
                          <th>#</th>
                          <th>Dress</th>
                          <th>Preview</th>
                          <th>Size</th>
                          <th>Qty</th>
                          <th>Subtotal</th>
                          <th className="text-end">Remove</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bagItems.map((item, index) => (
                          <tr
                            key={item.id}
                            className="border-bottom"
                            style={{ borderColor: "rgba(183, 110, 121, 0.12)" }}
                          >
                            <td className="text-muted-cocoa fw-semibold">{index + 1}</td>
                            <td>
                              <Link
                                to={`/products/${item.dressId || item.id}`}
                                className="fw-bold text-decoration-none text-dark"
                              >
                                {item.title}
                              </Link>
                              <div className="small text-muted-cocoa">
                                {item.brand} &bull; {item.fabric} &bull; {formatINR(item.price)}
                              </div>
                            </td>
                            <td>
                              <img
                                width="64"
                                height="72"
                                style={{
                                  objectFit: "cover",
                                  objectPosition: "center top",
                                  borderRadius: "8px",
                                }}
                                src={item.thumbnail}
                                alt={item.title}
                              />
                            </td>
                            <td>
                              <span className="badge bg-rosegold">
                                {item.selectedSize || "M"}
                              </span>
                            </td>
                            <td>
                              <div className="d-flex align-items-center gap-1">
                                <button
                                  onClick={() => dispatch(decQuantity(item.id))}
                                  className="btn btn-outline-rosegold btn-sm fw-bold"
                                >
                                  -
                                </button>
                                <input
                                  style={{ width: "42px" }}
                                  value={item.quantity}
                                  type="text"
                                  className="form-control form-control-sm bg-white text-center fw-semibold"
                                  readOnly
                                />
                                <button
                                  onClick={() => dispatch(incQuantity(item.id))}
                                  className="btn btn-outline-rosegold btn-sm fw-bold"
                                >
                                  +
                                </button>
                              </div>
                            </td>
                            <td className="fw-bold text-rosegold">
                              {formatINR(item.totalPrice)}
                            </td>
                            <td className="text-end">
                              <button
                                onClick={() => dispatch(removeBagItem(item.id))}
                                className="btn btn-outline-danger btn-sm"
                                title="Remove"
                              >
                                <FontAwesomeIcon icon={faTrashCan} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="d-flex flex-wrap justify-content-between gap-2 pt-3">
                    <Link to="/" className="btn btn-outline-rosegold btn-sm px-3">
                      &larr; Continue Shopping
                    </Link>
                    <button
                      onClick={() => dispatch(emptyBag())}
                      className="btn btn-outline-danger btn-sm px-3"
                    >
                      Clear Bag
                    </button>
                  </div>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="filter-bar-card p-4">
                  <h4 className="luxury-heading fw-bold mb-3">Order Summary</h4>
                  <div className="d-flex justify-content-between mb-2 text-muted-cocoa">
                    <span>Total Pieces</span>
                    <strong>{totalUnits}</strong>
                  </div>
                  <div className="d-flex justify-content-between mb-2 text-muted-cocoa">
                    <span>Subtotal</span>
                    <strong>{formatINR(subtotal)}</strong>
                  </div>
                  {discountApplied && (
                    <div className="d-flex justify-content-between mb-2 text-success">
                      <span>Promo (DRSXX10)</span>
                      <strong>-{formatINR(discountAmount)}</strong>
                    </div>
                  )}
                  <div
                    className="d-flex justify-content-between mb-3 pb-3 border-bottom"
                    style={{ borderColor: "rgba(183, 110, 121, 0.25)" }}
                  >
                    <span className="fw-bold">Total Payable</span>
                    <span className="fw-bold text-rosegold fs-5">{formatINR(finalTotal)}</span>
                  </div>

                  <form onSubmit={handleApplyPromo} className="d-flex gap-2 mb-3">
                    <input
                      type="text"
                      placeholder="Promo code (try DRSXX10)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="form-control form-control-sm"
                    />
                    <button type="submit" className="btn btn-outline-rosegold btn-sm px-3">
                      <FontAwesomeIcon icon={faTag} />
                    </button>
                  </form>

                  <form onSubmit={handleCheckout} className="d-flex flex-column gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      className="form-control form-control-sm"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      className="form-control form-control-sm"
                    />
                    <button type="submit" className="btn btn-rosegold fw-bold mt-2 py-2">
                      Complete Boutique Order
                    </button>
                  </form>

                  <p className="small text-muted-cocoa mt-3 mb-0">
                    <FontAwesomeIcon icon={faShieldHalved} className="text-rosegold me-1" />
                    Complimentary steaming, packaging &amp; 14-day size exchange included.
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="d-flex flex-column align-items-center justify-content-center my-5 py-5 text-center">
            <div className="empty-state-icon mb-4">
              <FontAwesomeIcon icon={faBagShopping} />
            </div>
            <h2 className="luxury-heading fw-bold mb-2">Your Shopping Bag is Empty</h2>
            <p className="text-muted-cocoa mb-4" style={{ maxWidth: "420px" }}>
              Explore our curated collection of gowns, bridal wear, and resort dresses to add
              pieces to your bag.
            </p>
            <Link to="/" className="btn btn-rosegold px-4 py-2">
              Explore Collection
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

export default Cart;
