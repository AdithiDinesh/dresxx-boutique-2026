import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Badge,
  Button,
  Card,
  Col,
  Container,
  Form,
  Row,
} from "react-bootstrap";
import {
  FaArrowLeft,
  FaBath,
  FaBed,
  FaBookmark,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaRegBookmark,
  FaRulerCombined,
} from "react-icons/fa";
import Swal from "sweetalert2";
import Header from "../Components/Header";
import {
  selectAllProperties,
  selectSavedIds,
  toggleSavedProperty,
} from "../redux/slices/propertiesSlice";
import { submitOffer } from "../redux/slices/offersSlice";
import { formatCurrency } from "../utils/formatCurrency";

const getTodayDateString = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const properties = useSelector(selectAllProperties);
  const savedIds = useSelector(selectSavedIds);
  const property = properties.find((item) => String(item.id) === String(id));

  // Mortgage / EMI Estimator state
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTermYears, setLoanTermYears] = useState(30);

  // Offer / Viewing form state
  const [requestType, setRequestType] = useState("Purchase Offer");
  const [offerAmount, setOfferAmount] = useState(
    property ? String(property.price) : ""
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [notes, setNotes] = useState("");

  const todayStr = getTodayDateString();

  const mortgageSummary = useMemo(() => {
    if (!property) return { loanAmount: 0, monthlyPayment: 0 };
    const price = Number(property.price) || 0;
    const clampedDown = Math.min(Math.max(Number(downPaymentPct) || 0, 0), 95);
    const loanAmount = price * (1 - clampedDown / 100);
    const totalMonths = Math.max(Number(loanTermYears) || 1, 1) * 12;
    const monthlyRate = Math.max(Number(interestRate) || 0, 0) / 100 / 12;

    if (monthlyRate === 0) {
      return {
        loanAmount,
        monthlyPayment: loanAmount / totalMonths,
      };
    }

    const factor = Math.pow(1 + monthlyRate, totalMonths);
    const monthlyPayment =
      (loanAmount * (monthlyRate * factor)) / (factor - 1);

    return {
      loanAmount,
      monthlyPayment: Number.isFinite(monthlyPayment) ? monthlyPayment : 0,
    };
  }, [property, downPaymentPct, interestRate, loanTermYears]);

  if (!property) {
    return (
      <>
        <Header />
        <Container className="py-5 text-center">
          <Card className="border-0 shadow-sm p-4 mx-auto" style={{ maxWidth: 480 }}>
            <Card.Body>
              <h1 className="h4 fw-bold mb-2">Property Not Found</h1>
              <p className="text-muted mb-3">
                The property listing you requested could not be found.
              </p>
              <Link to="/" className="btn btn-primary">
                Back to Properties
              </Link>
            </Card.Body>
          </Card>
        </Container>
      </>
    );
  }

  const isSaved = savedIds.includes(property.id);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (requestType === "Purchase Offer") {
      const parsedOffer = Number(offerAmount);
      if (!Number.isFinite(parsedOffer) || parsedOffer <= 0) {
        Swal.fire({
          title: "Invalid Offer Amount",
          text: "Please enter a purchase offer amount greater than 0.",
          icon: "warning",
        });
        return;
      }
    }

    if (preferredDate && preferredDate < todayStr) {
      Swal.fire({
        title: "Invalid Date",
        text: "Preferred date cannot be in the past.",
        icon: "warning",
      });
      return;
    }

    dispatch(
      submitOffer({
        propertyId: property.id,
        propertyTitle: property.title,
        location: property.location,
        askingPrice: property.price,
        offerAmount: requestType === "Purchase Offer" ? Number(offerAmount) : 0,
        requestType,
        preferredDate,
        buyerName,
        buyerEmail,
        buyerPhone,
        notes,
      })
    );

    Swal.fire({
      title:
        requestType === "Purchase Offer"
          ? "Offer Submitted"
          : "Viewing Scheduled",
      text: `Your ${requestType.toLowerCase()} for ${property.title} has been recorded.`,
      icon: "success",
      showCancelButton: true,
      confirmButtonText: "View My Offers",
      cancelButtonText: "Stay Here",
    }).then((result) => {
      if (result.isConfirmed) {
        navigate("/offers");
      }
    });

    setPreferredDate("");
    setNotes("");
  };

  return (
    <>
      <Header />
      <Container className="py-4">
        <div className="mb-3">
          <Link
            to="/"
            className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-2"
          >
            <FaArrowLeft /> Back to Properties
          </Link>
        </div>

        <Row className="g-4">
          <Col lg={7}>
            <Card className="border-0 shadow-sm overflow-hidden mb-4">
              <img
                src={property.image}
                alt={property.title}
                className="w-100 property-detail-img"
              />
              <Card.Body>
                <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                  <div>
                    <Badge bg="dark" className="mb-2">
                      {property.propertyType}
                    </Badge>
                    <h1 className="h3 fw-bold mb-1">{property.title}</h1>
                    <div className="text-muted d-flex align-items-center gap-1">
                      <FaMapMarkerAlt />
                      <span>{property.location}</span>
                    </div>
                  </div>
                  <div className="text-lg-end">
                    <div className="fs-3 fw-bold text-primary">
                      {formatCurrency(property.price)}
                    </div>
                    <Button
                      variant={isSaved ? "warning" : "outline-secondary"}
                      size="sm"
                      className="mt-2 d-inline-flex align-items-center gap-1"
                      onClick={() => dispatch(toggleSavedProperty(property.id))}
                    >
                      {isSaved ? <FaBookmark /> : <FaRegBookmark />}
                      {isSaved ? "Saved to Shortlist" : "Save Property"}
                    </Button>
                  </div>
                </div>

                <Row className="g-2 my-3 py-3 border-top border-bottom text-center">
                  <Col xs={6} sm={3}>
                    <div className="text-muted small">Bedrooms</div>
                    <div className="fw-semibold">
                      <FaBed className="me-1 text-muted" />
                      {property.propertyType === "Plot"
                        ? "N/A"
                        : property.bedrooms}
                    </div>
                  </Col>
                  <Col xs={6} sm={3}>
                    <div className="text-muted small">Bathrooms</div>
                    <div className="fw-semibold">
                      <FaBath className="me-1 text-muted" />
                      {property.propertyType === "Plot"
                        ? "N/A"
                        : property.bathrooms}
                    </div>
                  </Col>
                  <Col xs={6} sm={3}>
                    <div className="text-muted small">Area</div>
                    <div className="fw-semibold">
                      <FaRulerCombined className="me-1 text-muted" />
                      {property.areaSqFt.toLocaleString()} sq ft
                    </div>
                  </Col>
                  <Col xs={6} sm={3}>
                    <div className="text-muted small">Year Built</div>
                    <div className="fw-semibold">
                      <FaCalendarAlt className="me-1 text-muted" />
                      {property.yearBuilt || "Land Plot"}
                    </div>
                  </Col>
                </Row>

                <h2 className="h6 fw-bold mb-2">Description</h2>
                <p className="text-muted mb-3">{property.description}</p>

                <h2 className="h6 fw-bold mb-2">Features &amp; Amenities</h2>
                <div className="d-flex flex-wrap gap-2">
                  {property.features.map((feature) => (
                    <Badge
                      key={feature}
                      bg="light"
                      text="dark"
                      className="border fw-normal px-2 py-1"
                    >
                      {feature}
                    </Badge>
                  ))}
                </div>
              </Card.Body>
            </Card>

            <Card className="border-0 shadow-sm">
              <Card.Body>
                <h2 className="h5 fw-bold mb-3">Mortgage / EMI Estimator</h2>
                <Row className="g-3 mb-3">
                  <Col sm={4}>
                    <Form.Label className="small fw-semibold">
                      Down Payment (%)
                    </Form.Label>
                    <Form.Control
                      type="number"
                      min="0"
                      max="95"
                      step="1"
                      value={downPaymentPct}
                      onChange={(e) => setDownPaymentPct(e.target.value)}
                    />
                  </Col>
                  <Col sm={4}>
                    <Form.Label className="small fw-semibold">
                      Interest Rate (%)
                    </Form.Label>
                    <Form.Control
                      type="number"
                      min="0"
                      max="25"
                      step="0.1"
                      value={interestRate}
                      onChange={(e) => setInterestRate(e.target.value)}
                    />
                  </Col>
                  <Col sm={4}>
                    <Form.Label className="small fw-semibold">
                      Loan Term (Years)
                    </Form.Label>
                    <Form.Control
                      type="number"
                      min="1"
                      max="40"
                      step="1"
                      value={loanTermYears}
                      onChange={(e) => setLoanTermYears(e.target.value)}
                    />
                  </Col>
                </Row>

                <div className="p-3 bg-light rounded d-flex flex-wrap justify-content-between align-items-center gap-2">
                  <div>
                    <div className="small text-muted">Estimated Loan Amount</div>
                    <div className="fw-semibold">
                      {formatCurrency(mortgageSummary.loanAmount)}
                    </div>
                  </div>
                  <div className="text-sm-end">
                    <div className="small text-muted">
                      Estimated Monthly Payment
                    </div>
                    <div className="fs-4 fw-bold text-primary">
                      {formatCurrency(mortgageSummary.monthlyPayment)} / mo
                    </div>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={5}>
            <Card className="border-0 shadow-sm">
              <Card.Body>
                <h2 className="h5 fw-bold mb-1">
                  Make an Offer / Schedule Viewing
                </h2>
                <p className="text-muted small mb-3">
                  Submit a purchase offer or request an in-person tour. Track
                  your requests on the{" "}
                  <Link to="/offers">My Offers</Link> page.
                </p>

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">
                      Request Type
                    </Form.Label>
                    <Form.Select
                      value={requestType}
                      onChange={(e) => setRequestType(e.target.value)}
                    >
                      <option value="Purchase Offer">Purchase Offer</option>
                      <option value="Schedule Viewing">Schedule Viewing</option>
                    </Form.Select>
                  </Form.Group>

                  {requestType === "Purchase Offer" && (
                    <Form.Group className="mb-3">
                      <Form.Label className="small fw-semibold">
                        Offer Amount ($)
                      </Form.Label>
                      <Form.Control
                        type="number"
                        min="1"
                        step="1000"
                        required
                        placeholder="Enter offer amount"
                        value={offerAmount}
                        onChange={(e) => setOfferAmount(e.target.value)}
                      />
                    </Form.Group>
                  )}

                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">
                      Preferred Date{" "}
                      {requestType === "Schedule Viewing" ? "*" : "(Optional)"}
                    </Form.Label>
                    <Form.Control
                      type="date"
                      min={todayStr}
                      required={requestType === "Schedule Viewing"}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">
                      Full Name *
                    </Form.Label>
                    <Form.Control
                      type="text"
                      required
                      placeholder="Alex Morgan"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                    />
                  </Form.Group>

                  <Row className="g-2 mb-3">
                    <Col sm={6}>
                      <Form.Label className="small fw-semibold">
                        Email *
                      </Form.Label>
                      <Form.Control
                        type="email"
                        required
                        placeholder="alex@example.com"
                        value={buyerEmail}
                        onChange={(e) => setBuyerEmail(e.target.value)}
                      />
                    </Col>
                    <Col sm={6}>
                      <Form.Label className="small fw-semibold">
                        Phone *
                      </Form.Label>
                      <Form.Control
                        type="tel"
                        required
                        placeholder="(555) 234-5678"
                        value={buyerPhone}
                        onChange={(e) => setBuyerPhone(e.target.value)}
                      />
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">
                      Notes (Optional)
                    </Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      placeholder="Financing details, preferred time window, or questions..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </Form.Group>

                  <div className="d-grid">
                    <Button type="submit" variant="primary">
                      {requestType === "Purchase Offer"
                        ? "Submit Purchase Offer"
                        : "Request Viewing"}
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default PropertyDetails;
