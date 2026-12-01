import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Header from "../Components/Header";
import {
  bookAppointment,
  cancelAppointment,
  cancelOrder,
  fetchAppointments,
  fetchOrders,
} from "../redux/slices/appointmentSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faReceipt,
  faScissors,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import Swal from "sweetalert2";
import { formatINR } from "../utils/formatINR";

function Appointments() {
  const dispatch = useDispatch();
  const { appointments, orders } = useSelector((state) => state.appointmentReducer);
  const [quickForm, setQuickForm] = useState({
    customerName: "",
    phone: "",
    preferredDate: "",
    appointmentType: "Bridal Consultation",
    notes: "",
  });

  useEffect(() => {
    dispatch(fetchAppointments());
    dispatch(fetchOrders());
  }, [dispatch]);

  const handleCancel = async (id) => {
    await dispatch(cancelAppointment(id));
    Swal.fire({
      title: "Cancelled",
      text: "Your styling & fitting appointment has been cancelled.",
      icon: "info",
      confirmButtonText: "OK",
    });
  };

  const handleCancelOrder = async (orderId) => {
    const res = await Swal.fire({
      title: "Cancel Order?",
      text: `Are you sure you want to cancel Order #${orderId}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      confirmButtonText: "Yes, cancel order",
    });
    if (res.isConfirmed) {
      await dispatch(cancelOrder(orderId));
      Swal.fire({
        title: "Order Cancelled",
        text: `Order #${orderId} has been marked as cancelled.`,
        icon: "info",
        confirmButtonText: "OK",
      });
    }
  };

  const handleQuickBook = async (e) => {
    e.preventDefault();
    await dispatch(
      bookAppointment({
        dressId: null,
        dressTitle: "General Atelier Styling Session",
        size: "Custom",
        appointmentType: quickForm.appointmentType,
        customerName: quickForm.customerName,
        phone: quickForm.phone,
        preferredDate: quickForm.preferredDate,
        notes: quickForm.notes,
        status: "Confirmed",
      })
    );
    setQuickForm({
      customerName: "",
      phone: "",
      preferredDate: "",
      appointmentType: "Bridal Consultation",
      notes: "",
    });
    Swal.fire({
      title: "Appointment Confirmed!",
      text: "Our lead stylist will welcome you at Drsxx Boutique.",
      icon: "success",
      confirmButtonText: "Lovely",
    });
  };

  return (
    <>
      <Header />
      <div className="container my-5 pt-5">
        <div className="row g-4 mb-5">
          <div className="col-lg-8">
            <h2 className="luxury-heading fw-bold mb-1">
              <FontAwesomeIcon icon={faCalendarCheck} className="me-2 text-rosegold" />
              Styling &amp; Fitting Appointments
            </h2>
            <p className="text-muted-cocoa mb-4">
              Manage your upcoming in-boutique fittings, bridal consultations, and virtual styling
              sessions.
            </p>

            {appointments?.length > 0 ? (
              <div className="row g-3">
                {appointments.map((appt) => (
                  <div key={appt.id} className="col-md-6">
                    <div className="card boutique-card h-100">
                      <div className="card-body d-flex flex-column justify-content-between p-4">
                        <div>
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <span className="badge bg-success">{appt.status}</span>
                            <small className="text-rosegold fw-semibold">
                              {appt.preferredDate}
                            </small>
                          </div>
                          <h5 className="luxury-heading fw-bold mb-1">{appt.dressTitle}</h5>
                          <p className="small text-rosegold fw-semibold mb-2">
                            {appt.appointmentType} &bull; Size {appt.size || "M"}
                          </p>
                          <p className="small text-muted-cocoa mb-1">
                            <strong>Client:</strong> {appt.customerName}
                          </p>
                          <p className="small text-muted-cocoa mb-1">
                            <strong>Phone:</strong> {appt.phone}
                          </p>
                          {appt.notes && (
                            <p className="small text-muted-cocoa mb-3">
                              <strong>Notes:</strong> {appt.notes}
                            </p>
                          )}
                        </div>
                        <div
                          className="d-flex justify-content-between border-top pt-3 mt-2"
                          style={{ borderColor: "rgba(183, 110, 121, 0.2)" }}
                        >
                          {appt.dressId ? (
                            <Link
                              to={`/products/${appt.dressId}`}
                              className="btn btn-outline-rosegold btn-sm"
                            >
                              View Dress
                            </Link>
                          ) : (
                            <span className="small text-muted-cocoa align-self-center">
                              Atelier Session
                            </span>
                          )}
                          <button
                            onClick={() => handleCancel(appt.id)}
                            className="btn btn-outline-danger btn-sm"
                          >
                            <FontAwesomeIcon icon={faTrash} className="me-1" /> Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="filter-bar-card p-4">
                No fitting appointments scheduled yet. Visit any dress in the{" "}
                <Link to="/" className="text-rosegold fw-semibold">
                  Collection
                </Link>{" "}
                or book a general styling session on the right!
              </div>
            )}
          </div>

          <div className="col-lg-4">
            <div className="filter-bar-card p-4">
              <h5 className="luxury-heading fw-bold mb-1">
                <FontAwesomeIcon icon={faScissors} className="me-2 text-rosegold" />
                Book General Consultation
              </h5>
              <p className="small text-muted-cocoa mb-3">
                Need custom bridal measurements or wardrobe curation? Schedule a session directly.
              </p>
              <form onSubmit={handleQuickBook} className="d-flex flex-column gap-2">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={quickForm.customerName}
                  onChange={(e) => setQuickForm({ ...quickForm, customerName: e.target.value })}
                  className="form-control form-control-sm"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number"
                  value={quickForm.phone}
                  onChange={(e) => setQuickForm({ ...quickForm, phone: e.target.value })}
                  className="form-control form-control-sm"
                />
                <select
                  value={quickForm.appointmentType}
                  onChange={(e) => setQuickForm({ ...quickForm, appointmentType: e.target.value })}
                  className="form-select form-select-sm"
                >
                  <option value="Bridal Consultation">Bridal Consultation</option>
                  <option value="In-Boutique Fitting">In-Boutique Fitting</option>
                  <option value="Virtual Styling">Virtual Styling</option>
                </select>
                <input
                  type="date"
                  required
                  value={quickForm.preferredDate}
                  onChange={(e) => setQuickForm({ ...quickForm, preferredDate: e.target.value })}
                  className="form-control form-control-sm"
                />
                <textarea
                  rows="2"
                  placeholder="Occasion or style preferences (optional)"
                  value={quickForm.notes}
                  onChange={(e) => setQuickForm({ ...quickForm, notes: e.target.value })}
                  className="form-control form-control-sm"
                />
                <button type="submit" className="btn btn-rosegold btn-sm mt-1">
                  Book Consultation
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="pt-3 border-top" style={{ borderColor: "rgba(183, 110, 121, 0.2)" }}>
          <h2 className="luxury-heading fw-bold mb-1">
            <FontAwesomeIcon icon={faReceipt} className="me-2 text-rosegold" />
            Boutique Order History
          </h2>
          <p className="text-muted-cocoa">Completed dress orders placed through Drsxx Boutique.</p>

          {orders?.length > 0 ? (
            <div className="row g-3">
              {orders.map((order) => {
                const isCancelled = order.status === "Cancelled";
                return (
                  <div key={order.id} className="col-md-6">
                    <div className="filter-bar-card p-4">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <strong>Order #{order.id}</strong>
                        <span className={`badge ${isCancelled ? "bg-danger" : "bg-rosegold"}`}>
                          {order.status || "Confirmed"}
                        </span>
                      </div>
                      <p className="small text-muted-cocoa mb-2">
                        <strong>Client:</strong> {order.buyerName} ({order.buyerEmail})
                      </p>
                      <ul className="small text-muted-cocoa ps-3 mb-3">
                        {order.items?.map((item, idx) => (
                          <li key={idx}>
                            {item.title} (Size {item.selectedSize || "M"}) &times; {item.quantity}{" "}
                            &mdash; {formatINR(item.totalPrice)}
                          </li>
                        ))}
                      </ul>
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="fw-bold text-rosegold">
                          Total Paid: {formatINR(order.totalAmount)}
                        </div>
                        {!isCancelled && (
                          <button
                            onClick={() => handleCancelOrder(order.id)}
                            className="btn btn-outline-danger btn-sm"
                          >
                            <FontAwesomeIcon icon={faTrash} className="me-1" /> Cancel Order
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="filter-bar-card p-4">
              No completed orders yet. Add dresses to your{" "}
              <Link to="/cart" className="text-rosegold fw-semibold">
                Shopping Bag
              </Link>{" "}
              to place an order.
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Appointments;
