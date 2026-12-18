import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Badge, Button, Card, Container, Table } from "react-bootstrap";
import { FaTrash } from "react-icons/fa";
import Header from "../Components/Header";
import {
  selectSavedProperties,
  toggleSavedProperty,
} from "../redux/slices/propertiesSlice";
import { formatCurrency } from "../utils/formatCurrency";

function SavedProperties() {
  const dispatch = useDispatch();
  const savedProperties = useSelector(selectSavedProperties);

  return (
    <>
      <Header />
      <Container className="py-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
          <div>
            <h1 className="h3 fw-bold mb-1">Saved Properties</h1>
            <p className="text-muted mb-0">
              Compare your shortlisted properties side by side.
            </p>
          </div>
          <Link to="/" className="btn btn-outline-primary btn-sm">
            Browse More Properties
          </Link>
        </div>

        {savedProperties.length === 0 ? (
          <Card className="border-0 shadow-sm text-center py-5">
            <Card.Body>
              <h2 className="h5 fw-semibold mb-2">
                No saved properties yet
              </h2>
              <p className="text-muted mb-3">
                Click &ldquo;Save&rdquo; on any listing to shortlist and compare
                it here.
              </p>
              <Link to="/" className="btn btn-primary">
                Explore Listings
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
                    <th>Type</th>
                    <th>Location</th>
                    <th>Price</th>
                    <th>Beds / Baths</th>
                    <th>Area</th>
                    <th>Year Built</th>
                    <th>Features</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {savedProperties.map((property) => (
                    <tr key={property.id}>
                      <td style={{ minWidth: "220px" }}>
                        <div className="d-flex align-items-center gap-2">
                          <img
                            src={property.image}
                            alt={property.title}
                            width={56}
                            height={42}
                            className="rounded object-fit-cover"
                          />
                          <span className="fw-semibold">{property.title}</span>
                        </div>
                      </td>
                      <td>
                        <Badge bg="secondary">{property.propertyType}</Badge>
                      </td>
                      <td className="text-muted small">{property.location}</td>
                      <td className="fw-bold text-primary">
                        {formatCurrency(property.price)}
                      </td>
                      <td className="small">
                        {property.propertyType === "Plot"
                          ? "Land Plot"
                          : `${property.bedrooms} bd / ${property.bathrooms} ba`}
                      </td>
                      <td className="small">
                        {property.areaSqFt.toLocaleString()} sq ft
                      </td>
                      <td className="small">{property.yearBuilt || "N/A"}</td>
                      <td style={{ minWidth: "180px" }}>
                        <div className="d-flex flex-wrap gap-1">
                          {property.features.slice(0, 3).map((feat) => (
                            <Badge
                              key={feat}
                              bg="light"
                              text="dark"
                              className="border fw-normal"
                            >
                              {feat}
                            </Badge>
                          ))}
                        </div>
                      </td>
                      <td className="text-end text-nowrap">
                        <Link
                          to={`/properties/${property.id}`}
                          className="btn btn-primary btn-sm me-2"
                        >
                          View Details
                        </Link>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          title="Remove from saved"
                          onClick={() =>
                            dispatch(toggleSavedProperty(property.id))
                          }
                        >
                          <FaTrash />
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

export default SavedProperties;
