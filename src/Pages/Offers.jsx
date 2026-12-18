import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  Badge,
  Button,
  ButtonGroup,
  Card,
  Container,
  Table,
} from "react-bootstrap";
import Swal from "sweetalert2";
import Header from "../Components/Header";
import {
  deleteOffer,
  selectAllOffers,
  withdrawOffer,
} from "../redux/slices/offersSlice";
import { formatCurrency } from "../utils/formatCurrency";

function Offers() {
  const dispatch = useDispatch();
  const offers = useSelector(selectAllOffers);
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredOffers = offers.filter((offer) => {
    if (statusFilter === "all") return true;
    return offer.status === statusFilter;
  });

  const handleWithdraw = (offer) => {
    Swal.fire({
      title: "Withdraw Request?",
      text: `Withdraw your ${offer.requestType.toLowerCase()} for ${offer.propertyTitle}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Withdraw",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(withdrawOffer(offer.id));
        Swal.fire({
          title: "Withdrawn",
          text: "The request status has been updated to withdrawn.",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  const handleDelete = (offer) => {
    Swal.fire({
      title: "Delete Entry?",
      text: `Permanently remove this ${offer.requestType.toLowerCase()} from your list?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(deleteOffer(offer.id));
      }
    });
  };

  return (
    <>
      <Header />
      <Container className="py-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
          <div>
            <h1 className="h3 fw-bold mb-1">My Offers &amp; Viewings</h1>
            <p className="text-muted mb-0">
              Track your submitted purchase offers and scheduled property
              viewings.
            </p>
          </div>

          <ButtonGroup size="sm">
            <Button
              variant={statusFilter === "all" ? "primary" : "outline-secondary"}
              onClick={() => setStatusFilter("all")}
            >
              All ({offers.length})
            </Button>
            <Button
              variant={
                statusFilter === "pending" ? "primary" : "outline-secondary"
              }
              onClick={() => setStatusFilter("pending")}
            >
              Pending ({offers.filter((o) => o.status === "pending").length})
            </Button>
            <Button
              variant={
                statusFilter === "withdrawn" ? "primary" : "outline-secondary"
              }
              onClick={() => setStatusFilter("withdrawn")}
            >
              Withdrawn (
              {offers.filter((o) => o.status === "withdrawn").length})
            </Button>
          </ButtonGroup>
        </div>

        {filteredOffers.length === 0 ? (
          <Card className="border-0 shadow-sm text-center py-5">
            <Card.Body>
              <h2 className="h5 fw-semibold mb-2">
                {offers.length === 0
                  ? "No offers or viewing requests yet"
                  : `No ${statusFilter} requests`}
              </h2>
              <p className="text-muted mb-3">
                Open any property listing to submit a purchase offer or schedule
                a tour.
              </p>
              <Link to="/" className="btn btn-primary">
                Browse Properties
              </Link>
            </Card.Body>
          </Card>
        ) : (
          <Card className="border-0 shadow-sm">
            <div className="table-responsive">
              <Table hover className="align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Property</th>
                    <th>Request Type</th>
                    <th>Offer / Asking</th>
                    <th>Preferred Date</th>
                    <th>Buyer</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOffers.map((offer) => (
                    <tr key={offer.id}>
                      <td>
                        <Link
                          to={`/properties/${offer.propertyId}`}
                          className="fw-semibold text-decoration-none"
                        >
                          {offer.propertyTitle}
                        </Link>
                        <div className="small text-muted">{offer.location}</div>
                      </td>
                      <td>
                        <Badge
                          bg={
                            offer.requestType === "Purchase Offer"
                              ? "info"
                              : "secondary"
                          }
                          text={
                            offer.requestType === "Purchase Offer"
                              ? "dark"
                              : "light"
                          }
                        >
                          {offer.requestType}
                        </Badge>
                      </td>
                      <td>
                        {offer.requestType === "Purchase Offer" ? (
                          <div>
                            <div className="fw-bold text-primary">
                              {formatCurrency(offer.offerAmount)}
                            </div>
                            <div className="small text-muted">
                              Asking: {formatCurrency(offer.askingPrice)}
                            </div>
                          </div>
                        ) : (
                          <div className="small text-muted">
                            Asking: {formatCurrency(offer.askingPrice)}
                          </div>
                        )}
                      </td>
                      <td className="small">
                        {offer.preferredDate || "Flexible"}
                      </td>
                      <td className="small">
                        <div className="fw-semibold">{offer.buyerName}</div>
                        <div className="text-muted">{offer.buyerEmail}</div>
                      </td>
                      <td>
                        <Badge
                          bg={
                            offer.status === "pending" ? "success" : "secondary"
                          }
                        >
                          {offer.status === "pending" ? "Pending" : "Withdrawn"}
                        </Badge>
                      </td>
                      <td className="text-end text-nowrap">
                        {offer.status === "pending" && (
                          <Button
                            variant="outline-warning"
                            size="sm"
                            className="me-2"
                            onClick={() => handleWithdraw(offer)}
                          >
                            Withdraw
                          </Button>
                        )}
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDelete(offer)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </Card>
        )}
      </Container>
    </>
  );
}

export default Offers;
