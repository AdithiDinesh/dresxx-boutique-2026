import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Header from "../Components/Header";
import { cancelTestDrive, fetchOrders, fetchTestDrives } from "../redux/slices/testDriveSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faReceipt, faTrash } from "@fortawesome/free-solid-svg-icons";
import Swal from "sweetalert2";
import { formatINR } from "../utils/formatINR";

function TestDrives() {
  const dispatch = useDispatch();
  const { testDrives, orders } = useSelector((state) => state.testDriveReducer);

  useEffect(() => {
    dispatch(fetchTestDrives());
    dispatch(fetchOrders());
  }, [dispatch]);

  const handleCancel = async (id) => {
    await dispatch(cancelTestDrive(id));
    Swal.fire({
      title: "Cancelled",
      text: "Your test drive appointment has been cancelled.",
      icon: "info",
      confirmButtonText: "OK",
    });
  };

  return (
    <>
      <Header />
      <div className="container my-5 pt-5">
        <div className="mb-5">
          <h2 className="luxury-heading fw-bold text-white mb-1">
            <FontAwesomeIcon icon={faCalendarCheck} className="me-2 text-warning" />
            Scheduled Test Drives
          </h2>
          <p className="text-light opacity-75">Manage your upcoming dealership appointments.</p>

          {testDrives?.length > 0 ? (
            <div className="row g-3">
              {testDrives.map((drive) => (
                <div key={drive.id} className="col-md-6 col-lg-4">
                  <div className="card car-card h-100">
                    <div className="card-body d-flex flex-column justify-content-between p-4">
                      <div>
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <span className="badge bg-success">{drive.status}</span>
                          <small className="text-warning fw-semibold">{drive.preferredDate}</small>
                        </div>
                        <h5 className="fw-bold text-white mb-2">{drive.carTitle}</h5>
                        <p className="small text-light opacity-75 mb-1">
                          <strong>Customer:</strong> {drive.customerName}
                        </p>
                        <p className="small text-light opacity-75 mb-3">
                          <strong>Phone:</strong> {drive.phone}
                        </p>
                      </div>
                      <div className="d-flex justify-content-between border-top border-secondary border-opacity-50 pt-3">
                        <Link to={`/products/${drive.carId}`} className="btn btn-outline-light btn-sm">
                          View Car
                        </Link>
                        <button
                          onClick={() => handleCancel(drive.id)}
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
            <div className="alert alert-light border">
              No test drives scheduled yet. Visit any vehicle in the{" "}
              <Link to="/">Showroom</Link> to book one!
            </div>
          )}
        </div>

        <div>
          <h2 className="luxury-heading fw-bold text-white mb-1">
            <FontAwesomeIcon icon={faReceipt} className="me-2 text-success" />
            Confirmed Reservations
          </h2>
          <p className="text-light opacity-75">History of vehicle reservations placed online.</p>

          {orders?.length > 0 ? (
            <div className="row g-3">
              {orders.map((order) => (
                <div key={order.id} className="col-md-6">
                  <div className="card car-card">
                    <div className="card-body p-4">
                      <div className="d-flex justify-content-between mb-2">
                        <span className="fw-bold text-white">Order #{order.id}</span>
                        <span className="badge bg-warning text-dark">
                          {new Date(order.bookedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="small text-light opacity-75 mb-2">
                        <strong>Buyer:</strong> {order.buyerName} ({order.buyerEmail})
                      </p>
                      <ul className="list-group list-group-flush mb-2">
                        {order.items?.map((item, idx) => (
                          <li
                            key={idx}
                            className="list-group-item bg-transparent text-light border-secondary border-opacity-25 px-0 d-flex justify-content-between small"
                          >
                            <span>
                              {item.title} &times; {item.quantity}
                            </span>
                            <span className="fw-semibold text-warning">
                              {formatINR(item.totalPrice)}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="d-flex justify-content-between border-top border-secondary border-opacity-50 pt-2">
                        <span className="fw-bold text-white">Total</span>
                        <span className="fw-bold text-success">
                          {formatINR(order.totalAmount)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="alert alert-light border">
              No confirmed reservations yet.
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default TestDrives;
