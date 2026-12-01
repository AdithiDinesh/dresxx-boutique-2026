import {
  faBagShopping,
  faCalendarCheck,
  faHeart,
  faRulerHorizontal,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import Header from "../Components/Header";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import { addToWishlist, removeWishlistItem } from "../redux/slices/wishlistSlice";
import { addToBag } from "../redux/slices/cartSlice";
import { addDressReview, getAllProducts } from "../redux/slices/productSlice";
import { bookAppointment } from "../redux/slices/appointmentSlice";
import { formatINR } from "../utils/formatINR";

function View() {
  const { id } = useParams();
  const { allProducts, dummyAllProducts, loading } = useSelector((state) => state.productReducer);
  const wishlistItems = useSelector((state) => state.wishlistReducer);
  const product =
    dummyAllProducts?.find((item) => String(item.id) === String(id)) ||
    allProducts?.find((item) => String(item.id) === String(id)) ||
    wishlistItems?.find((item) => String(item.dressId || item.id) === String(id));
  const bagItems = useSelector((state) => state.cartReducer);
  const wishlistEntry = wishlistItems?.find(
    (item) => String(item.dressId || item.id) === String(product?.id)
  );
  const isSaved = Boolean(wishlistEntry);
  const dispatch = useDispatch();

  const [selectedSize, setSelectedSize] = useState("M");
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [fittingForm, setFittingForm] = useState({
    name: "",
    phone: "",
    date: "",
    appointmentType: "In-Boutique Fitting",
    notes: "",
  });
  const [reviewForm, setReviewForm] = useState({ reviewerName: "", rating: 5, comment: "" });

  useEffect(() => {
    if (dummyAllProducts?.length === 0) {
      dispatch(getAllProducts());
    }
  }, [dummyAllProducts?.length, dispatch]);

  const availableSizes = product?.sizes?.length ? product.sizes : ["XS", "S", "M", "L", "XL"];
  const activeSize = availableSizes.includes(selectedSize) ? selectedSize : availableSizes[0];

  const handleWishlist = async () => {
    if (!product) return;
    if (isSaved) {
      const res = await Swal.fire({
        title: "Already in Wishlist",
        text: `${product.title} is already saved in your Wishlist.`,
        icon: "info",
        showDenyButton: true,
        confirmButtonText: "Keep Saved",
        denyButtonText: "Remove from Wishlist",
      });
      if (res.isDenied && wishlistEntry) {
        await dispatch(removeWishlistItem(wishlistEntry.id));
        Swal.fire({
          title: "Removed",
          text: `${product.title} was removed from your Wishlist.`,
          icon: "info",
          timer: 1400,
          showConfirmButton: false,
        });
      }
    } else {
      const action = await dispatch(addToWishlist(product));
      if (addToWishlist.rejected.match(action)) {
        Swal.fire({
          title: "Already in Wishlist",
          text: `${product.title} is already saved in your Wishlist.`,
          icon: "info",
          confirmButtonText: "OK",
        });
        return;
      }
      Swal.fire({
        title: "Saved to Wishlist!",
        text: `${product.title} has been added to your Wishlist.`,
        icon: "success",
        timer: 1600,
        showConfirmButton: false,
      });
    }
  };

  const handleAddToBag = async () => {
    if (!product) return;
    const bagId = `${product.id}_${activeSize}`;
    const existingItem = bagItems?.find((item) => String(item?.id) === bagId);
    await dispatch(addToBag({ dress: product, selectedSize: activeSize }));
    Swal.fire({
      title: "Added to Bag",
      text: existingItem
        ? `${existingItem.title} (Size ${activeSize}) quantity increased`
        : `${product.title} (Size ${activeSize}) added to your Shopping Bag`,
      icon: "success",
      confirmButtonText: "OK",
    });
  };

  const handleFittingSubmit = async (e) => {
    e.preventDefault();
    if (!product) return;
    await dispatch(
      bookAppointment({
        dressId: product.id,
        dressTitle: product.title,
        dressThumbnail: product.thumbnail,
        size: activeSize,
        appointmentType: fittingForm.appointmentType,
        customerName: fittingForm.name,
        phone: fittingForm.phone,
        preferredDate: fittingForm.date,
        notes: fittingForm.notes,
        status: "Confirmed",
      })
    );
    setFittingForm({
      name: "",
      phone: "",
      date: "",
      appointmentType: "In-Boutique Fitting",
      notes: "",
    });
    Swal.fire({
      title: "Fitting Booked!",
      text: `Your ${fittingForm.appointmentType} for ${product.title} (Size ${activeSize}) is confirmed.`,
      icon: "success",
      confirmButtonText: "Lovely",
    });
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!product) return;
    const updatedReviews = [
      ...(product.reviews || []),
      {
        reviewerName: reviewForm.reviewerName,
        rating: Number(reviewForm.rating),
        comment: reviewForm.comment,
      },
    ];
    await dispatch(addDressReview({ id: product.id, reviews: updatedReviews }));
    setReviewForm({ reviewerName: "", rating: 5, comment: "" });
    Swal.fire({
      title: "Review Added",
      text: "Thank you for sharing your styling feedback!",
      icon: "success",
      confirmButtonText: "OK",
    });
  };

  return (
    <>
      <Header />
      <div className="container my-5 pt-5">
        {loading && !product ? (
          <div className="text-center p-5 fw-bolder">Loading dress details...</div>
        ) : !product ? (
          <div className="text-center p-5">
            <h3 className="luxury-heading fw-bold">Dress not found</h3>
            <Link to="/" className="btn btn-rosegold mt-3">
              Back to Collection
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-3">
              <Link to="/" className="text-decoration-none text-rosegold fw-semibold small">
                &larr; Back to Drsxx Collection
              </Link>
            </div>

            <div className="row g-5 align-items-start">
              <div className="col-lg-6">
                <div className="boutique-card overflow-hidden">
                  <img
                    className="img-fluid w-100"
                    style={{ maxHeight: "560px", objectFit: "cover", objectPosition: "center top" }}
                    src={product.thumbnail}
                    alt={product.title}
                  />
                </div>
              </div>

              <div className="col-lg-6">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-rosegold">{product.category}</span>
                  <span className="badge bg-white text-dark border">{product.year} Edition</span>
                </div>
                <p
                  className="text-muted-cocoa fw-semibold text-uppercase small mb-1"
                  style={{ letterSpacing: "0.1em" }}
                >
                  {product.brand}
                </p>
                <h1 className="luxury-heading fw-bold mb-2">{product.title}</h1>
                <h3 className="fw-bold text-rosegold mb-3">{formatINR(product.price)}</h3>

                <div className="d-flex align-items-center gap-2 mb-3">
                  <span
                    className="rounded-circle border d-inline-block"
                    style={{
                      width: "16px",
                      height: "16px",
                      backgroundColor: product.colorHex || "#d8a7b1",
                    }}
                  />
                  <span className="small fw-semibold text-muted-cocoa">Shade: {product.color}</span>
                </div>

                <p className="text-muted-cocoa lh-lg mb-4">{product.description}</p>

                <div className="row g-2 mb-4">
                  <div className="col-4">
                    <div className="spec-chip">
                      <div className="text-muted-cocoa small">Fabric</div>
                      <strong>{product.fabric}</strong>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="spec-chip">
                      <div className="text-muted-cocoa small">Silhouette</div>
                      <strong>{product.fit}</strong>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="spec-chip">
                      <div className="text-muted-cocoa small">Care</div>
                      <strong>{product.care}</strong>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="fw-bold small text-uppercase">Select Size</span>
                    <button
                      type="button"
                      onClick={() => setShowSizeGuide(!showSizeGuide)}
                      className="btn btn-link btn-sm text-rosegold p-0 text-decoration-none fw-semibold"
                    >
                      <FontAwesomeIcon icon={faRulerHorizontal} className="me-1" />
                      {showSizeGuide ? "Hide Size Guide" : "Size Guide"}
                    </button>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    {availableSizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`size-pill ${activeSize === sz ? "active" : ""}`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                  {showSizeGuide && (
                    <div className="filter-bar-card p-3 mt-3 small">
                      <strong className="d-block mb-2 text-rosegold">
                        Drsxx Atelier Size Chart (Inches)
                      </strong>
                      <div className="table-responsive">
                        <table className="table table-sm mb-0">
                          <thead>
                            <tr>
                              <th>Size</th>
                              <th>Bust</th>
                              <th>Waist</th>
                              <th>Hip</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr><td>XS</td><td>32"</td><td>25"</td><td>35"</td></tr>
                            <tr><td>S</td><td>34"</td><td>27"</td><td>37"</td></tr>
                            <tr><td>M</td><td>36"</td><td>29"</td><td>39"</td></tr>
                            <tr><td>L</td><td>38"</td><td>31"</td><td>41"</td></tr>
                            <tr><td>XL</td><td>40"</td><td>33"</td><td>43"</td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>

                <div className="d-flex flex-wrap gap-3 mb-5">
                  <button onClick={handleAddToBag} className="btn btn-rosegold px-4 py-2">
                    <FontAwesomeIcon icon={faBagShopping} className="me-2" />
                    Add to Bag ({activeSize})
                  </button>
                  <button
                    onClick={handleWishlist}
                    className={`btn px-4 py-2 ${isSaved ? "btn-danger" : "btn-outline-rosegold"}`}
                  >
                    <FontAwesomeIcon icon={faHeart} className="me-2" />
                    {isSaved ? "Saved in Wishlist" : "Save to Wishlist"}
                  </button>
                </div>

                <div className="filter-bar-card p-4">
                  <h5 className="luxury-heading fw-bold mb-1">
                    <FontAwesomeIcon icon={faCalendarCheck} className="me-2 text-rosegold" />
                    Book a Private Styling &amp; Fitting
                  </h5>
                  <p className="text-muted-cocoa small mb-3">
                    Reserve a one-on-one session with our atelier stylists to try Size {activeSize}{" "}
                    or request custom measurements.
                  </p>
                  <form onSubmit={handleFittingSubmit} className="row g-2">
                    <div className="col-md-6">
                      <input
                        type="text"
                        required
                        placeholder="Your Full Name"
                        value={fittingForm.name}
                        onChange={(e) => setFittingForm({ ...fittingForm, name: e.target.value })}
                        className="form-control form-control-sm"
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="tel"
                        required
                        placeholder="Phone Number"
                        value={fittingForm.phone}
                        onChange={(e) => setFittingForm({ ...fittingForm, phone: e.target.value })}
                        className="form-control form-control-sm"
                      />
                    </div>
                    <div className="col-md-6">
                      <select
                        value={fittingForm.appointmentType}
                        onChange={(e) =>
                          setFittingForm({ ...fittingForm, appointmentType: e.target.value })
                        }
                        className="form-select form-select-sm"
                      >
                        <option value="In-Boutique Fitting">In-Boutique Fitting</option>
                        <option value="Bridal Consultation">Bridal Consultation</option>
                        <option value="Virtual Styling">Virtual Styling</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <input
                        type="date"
                        required
                        value={fittingForm.date}
                        onChange={(e) => setFittingForm({ ...fittingForm, date: e.target.value })}
                        className="form-control form-control-sm"
                      />
                    </div>
                    <div className="col-12">
                      <input
                        type="text"
                        placeholder="Alteration or styling notes (optional)"
                        value={fittingForm.notes}
                        onChange={(e) => setFittingForm({ ...fittingForm, notes: e.target.value })}
                        className="form-control form-control-sm"
                      />
                    </div>
                    <div className="col-12 mt-2">
                      <button type="submit" className="btn btn-rosegold btn-sm px-4">
                        Confirm Fitting Appointment
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            <div className="row mt-5 pt-4 border-top" style={{ borderColor: "rgba(183, 110, 121, 0.2)" }}>
              <div className="col-lg-7">
                <h4 className="luxury-heading fw-bold mb-3">Client Reviews</h4>
                {product.reviews?.length > 0 ? (
                  <div className="d-flex flex-column gap-3">
                    {product.reviews.map((rev, idx) => (
                      <div key={idx} className="filter-bar-card p-3">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <strong>{rev.reviewerName}</strong>
                          <span className="text-warning small">
                            {Array.from({ length: rev.rating }).map((_, i) => (
                              <FontAwesomeIcon key={i} icon={faStar} />
                            ))}
                          </span>
                        </div>
                        <p className="mb-0 small text-muted-cocoa">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-cocoa small">
                    No client reviews yet. Be the first to share how it fits!
                  </p>
                )}
              </div>

              <div className="col-lg-5 mt-4 mt-lg-0">
                <div className="filter-bar-card p-4">
                  <h5 className="luxury-heading fw-bold mb-3">Leave a Review</h5>
                  <form onSubmit={handleReviewSubmit} className="d-flex flex-column gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={reviewForm.reviewerName}
                      onChange={(e) =>
                        setReviewForm({ ...reviewForm, reviewerName: e.target.value })
                      }
                      className="form-control form-control-sm"
                    />
                    <select
                      value={reviewForm.rating}
                      onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
                      className="form-select form-select-sm"
                    >
                      <option value="5">5 Stars — Perfection</option>
                      <option value="4">4 Stars — Lovely Fit</option>
                      <option value="3">3 Stars — Good</option>
                    </select>
                    <textarea
                      rows="3"
                      required
                      placeholder="Share your thoughts on fabric, drape, and sizing..."
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                      className="form-control form-control-sm"
                    />
                    <button type="submit" className="btn btn-rosegold btn-sm mt-1">
                      Submit Review
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default View;
