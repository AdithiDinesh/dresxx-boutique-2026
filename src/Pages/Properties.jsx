import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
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
  FaBath,
  FaBed,
  FaBookmark,
  FaMapMarkerAlt,
  FaRegBookmark,
  FaRulerCombined,
  FaSearch,
} from "react-icons/fa";
import Header from "../Components/Header";
import {
  resetPropertyFilters,
  selectFilteredProperties,
  selectPropertyFilters,
  selectSavedIds,
  setPropertyFilters,
  toggleSavedProperty,
} from "../redux/slices/propertiesSlice";
import { formatCurrency } from "../utils/formatCurrency";

const PROPERTY_TYPES = ["House", "Apartment", "Villa", "Plot"];

function Properties() {
  const dispatch = useDispatch();
  const properties = useSelector(selectFilteredProperties);
  const filters = useSelector(selectPropertyFilters);
  const savedIds = useSelector(selectSavedIds);

  const handleFilterChange = (field, value) => {
    dispatch(setPropertyFilters({ [field]: value }));
  };

  const hasActiveFilters =
    filters.search !== "" ||
    filters.propertyType !== "all" ||
    filters.minBedrooms !== "all" ||
    filters.maxPrice !== "" ||
    filters.sortBy !== "default";

  return (
    <>
      <Header />
      <Container className="py-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
          <div>
            <h1 className="h3 fw-bold mb-1">Browse Properties</h1>
            <p className="text-muted mb-0">
              Explore homes, apartments, villas, and residential plots.
            </p>
          </div>
          <span className="text-muted small">
            Showing <strong>{properties.length}</strong>{" "}
            {properties.length === 1 ? "listing" : "listings"}
          </span>
        </div>

        <Card className="mb-4 shadow-sm border-0">
          <Card.Body>
            <Row className="g-3 align-items-end">
              <Col md={6} lg={3}>
                <Form.Label className="small fw-semibold">Search</Form.Label>
                <div className="input-group">
                  <span className="input-group-text bg-white">
                    <FaSearch className="text-muted" />
                  </span>
                  <Form.Control
                    type="text"
                    placeholder="Title or location..."
                    value={filters.search}
                    onChange={(e) =>
                      handleFilterChange("search", e.target.value)
                    }
                  />
                </div>
              </Col>

              <Col sm={6} md={3} lg={2}>
                <Form.Label className="small fw-semibold">
                  Property Type
                </Form.Label>
                <Form.Select
                  value={filters.propertyType}
                  onChange={(e) =>
                    handleFilterChange("propertyType", e.target.value)
                  }
                >
                  <option value="all">All Types</option>
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </Form.Select>
              </Col>

              <Col sm={6} md={3} lg={2}>
                <Form.Label className="small fw-semibold">
                  Min Bedrooms
                </Form.Label>
                <Form.Select
                  value={filters.minBedrooms}
                  onChange={(e) =>
                    handleFilterChange("minBedrooms", e.target.value)
                  }
                >
                  <option value="all">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                </Form.Select>
              </Col>

              <Col sm={6} md={4} lg={2}>
                <Form.Label className="small fw-semibold">
                  Max Price ($)
                </Form.Label>
                <Form.Control
                  type="number"
                  min="0"
                  step="25000"
                  placeholder="No limit"
                  value={filters.maxPrice}
                  onChange={(e) =>
                    handleFilterChange("maxPrice", e.target.value)
                  }
                />
              </Col>

              <Col sm={6} md={4} lg={2}>
                <Form.Label className="small fw-semibold">Sort By</Form.Label>
                <Form.Select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange("sortBy", e.target.value)}
                >
                  <option value="default">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="area-desc">Largest Area</option>
                </Form.Select>
              </Col>

              <Col md={4} lg={1} className="d-grid">
                <Button
                  variant="outline-secondary"
                  disabled={!hasActiveFilters}
                  onClick={() => dispatch(resetPropertyFilters())}
                >
                  Reset
                </Button>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {properties.length === 0 ? (
          <Card className="text-center py-5 border-0 shadow-sm">
            <Card.Body>
              <h2 className="h5 fw-semibold mb-2">
                No matching properties found
              </h2>
              <p className="text-muted mb-3">
                Try adjusting your search keywords, price ceiling, or bedroom
                filters.
              </p>
              <Button
                variant="primary"
                onClick={() => dispatch(resetPropertyFilters())}
              >
                Clear All Filters
              </Button>
            </Card.Body>
          </Card>
        ) : (
          <Row className="g-4">
            {properties.map((property) => {
              const isSaved = savedIds.includes(property.id);
              return (
                <Col key={property.id} md={6} lg={4}>
                  <Card className="h-100 shadow-sm border-0 property-card">
                    <div className="position-relative">
                      <Card.Img
                        variant="top"
                        src={property.image}
                        alt={property.title}
                        className="property-card-img"
                      />
                      <Badge
                        bg="dark"
                        className="position-absolute top-0 start-0 m-3"
                      >
                        {property.propertyType}
                      </Badge>
                    </div>

                    <Card.Body className="d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                        <Card.Title className="h5 mb-0">
                          {property.title}
                        </Card.Title>
                      </div>

                      <div className="text-muted small mb-2 d-flex align-items-center gap-1">
                        <FaMapMarkerAlt />
                        <span>{property.location}</span>
                      </div>

                      <div className="fs-5 fw-bold text-primary mb-3">
                        {formatCurrency(property.price)}
                      </div>

                      <div className="d-flex flex-wrap gap-3 text-muted small mb-3 pb-2 border-bottom">
                        {property.propertyType !== "Plot" ? (
                          <>
                            <span className="d-inline-flex align-items-center gap-1">
                              <FaBed /> {property.bedrooms} Beds
                            </span>
                            <span className="d-inline-flex align-items-center gap-1">
                              <FaBath /> {property.bathrooms} Baths
                            </span>
                          </>
                        ) : (
                          <span>Land Parcel</span>
                        )}
                        <span className="d-inline-flex align-items-center gap-1">
                          <FaRulerCombined />{" "}
                          {property.areaSqFt.toLocaleString()} sq ft
                        </span>
                      </div>

                      <div className="mt-auto d-flex gap-2">
                        <Button
                          variant={isSaved ? "warning" : "outline-secondary"}
                          size="sm"
                          className="d-inline-flex align-items-center gap-1"
                          onClick={() =>
                            dispatch(toggleSavedProperty(property.id))
                          }
                        >
                          {isSaved ? <FaBookmark /> : <FaRegBookmark />}
                          {isSaved ? "Saved" : "Save"}
                        </Button>
                        <Link
                          to={`/properties/${property.id}`}
                          className="btn btn-primary btn-sm flex-grow-1"
                        >
                          View Details
                        </Link>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              );
            })}
          </Row>
        )}
      </Container>
    </>
  );
}

export default Properties;
