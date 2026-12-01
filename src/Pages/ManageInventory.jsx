import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Header from "../Components/Header";
import { addDress, deleteDress, getAllProducts, updateDress } from "../redux/slices/productSlice";
import { loginAdmin, logoutAdmin } from "../redux/slices/authSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faLock, faPlus, faRightFromBracket, faTrash } from "@fortawesome/free-solid-svg-icons";
import Swal from "sweetalert2";
import { formatINR } from "../utils/formatINR";

const EMPTY_FORM = {
  title: "",
  brand: "Drsxx Atelier",
  year: 2026,
  price: "",
  category: "Evening Gowns",
  fabric: "Silk",
  fit: "Bias-Cut Drape",
  care: "Dry Clean Only",
  color: "",
  thumbnail: "",
  description: "",
};

const ADMIN_NUMBER = "9999999999";
const ADMIN_PASS = "1234";

function ManageInventory() {
  const dispatch = useDispatch();
  const { dummyAllProducts } = useSelector((state) => state.productReducer);
  const { isAdmin } = useSelector((state) => state.authReducer);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [credentials, setCredentials] = useState({ phone: "", password: "" });

  useEffect(() => {
    if (isAdmin && dummyAllProducts.length === 0) {
      dispatch(getAllProducts());
    }
  }, [dispatch, dummyAllProducts.length, isAdmin]);

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (
      credentials.phone.trim() === ADMIN_NUMBER &&
      credentials.password === ADMIN_PASS
    ) {
      dispatch(loginAdmin());
      setCredentials({ phone: "", password: "" });
      Swal.fire({
        title: "Admin Access Granted",
        text: "You can now add, edit, and remove dresses from the catalog.",
        icon: "success",
        timer: 1600,
        showConfirmButton: false,
      });
    } else {
      Swal.fire({
        title: "Access Denied",
        text: "Invalid admin mobile number or password.",
        icon: "error",
        confirmButtonText: "Try Again",
      });
    }
  };

  const handleLogout = () => {
    dispatch(logoutAdmin());
    setEditingId(null);
    setForm(EMPTY_FORM);
    Swal.fire({
      title: "Signed Out",
      text: "Switched back to Customer view.",
      icon: "info",
      timer: 1400,
      showConfirmButton: false,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      year: Number(form.year),
      price: Number(form.price),
      sizes: ["XS", "S", "M", "L", "XL"],
    };

    if (editingId) {
      await dispatch(updateDress({ id: editingId, data: payload }));
      Swal.fire("Updated!", "Dress listing updated in JSON Server.", "success");
      setEditingId(null);
    } else {
      await dispatch(
        addDress({
          ...payload,
          id: String(Date.now()),
          colorHex: "#b76e79",
          reviews: [],
        })
      );
      Swal.fire("Added!", "New dress added to Drsxx Boutique catalog.", "success");
    }
    setForm(EMPTY_FORM);
  };

  const handleEdit = (dress) => {
    setEditingId(dress.id);
    setForm({
      title: dress.title,
      brand: dress.brand,
      year: dress.year,
      price: dress.price,
      category: dress.category,
      fabric: dress.fabric,
      fit: dress.fit,
      care: dress.care || "Dry Clean Only",
      color: dress.color,
      thumbnail: dress.thumbnail,
      description: dress.description,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id, title) => {
    const res = await Swal.fire({
      title: "Remove Dress?",
      text: `Remove "${title}" from the boutique catalog?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      confirmButtonText: "Yes, delete",
    });
    if (res.isConfirmed) {
      await dispatch(deleteDress(id));
      Swal.fire("Deleted!", "Dress removed from JSON Server.", "success");
    }
  };

  return (
    <>
      <Header />
      <div className="container my-5 pt-5">
        {!isAdmin ? (
          <div className="row justify-content-center my-5">
            <div className="col-md-6 col-lg-5">
              <div className="filter-bar-card p-4 p-md-5 text-center">
                <div className="empty-state-icon mx-auto mb-3">
                  <FontAwesomeIcon icon={faLock} />
                </div>
                <h3 className="luxury-heading fw-bold mb-1">Admin Catalog Access</h3>
                <p className="text-muted-cocoa small mb-4">
                  Only authorized boutique administrators can add, edit, or delete dresses from the
                  catalog.
                </p>
                <form onSubmit={handleAdminLogin} className="d-flex flex-column gap-2 text-start">
                  <input
                    type="tel"
                    required
                    placeholder="Admin Mobile Number"
                    value={credentials.phone}
                    onChange={(e) =>
                      setCredentials({ ...credentials, phone: e.target.value })
                    }
                    className="form-control form-control-sm"
                  />
                  <input
                    type="password"
                    required
                    placeholder="Admin Password"
                    value={credentials.password}
                    onChange={(e) =>
                      setCredentials({ ...credentials, password: e.target.value })
                    }
                    className="form-control form-control-sm"
                  />
                  <button type="submit" className="btn btn-rosegold btn-sm mt-2 py-2">
                    Sign In as Admin
                  </button>
                </form>
                <div
                  className="mt-3 pt-3 border-top small text-muted-cocoa"
                  style={{ borderColor: "rgba(183, 110, 121, 0.2)" }}
                >
                  Admin Number: <code>9999999999</code> &bull; Password: <code>1234</code>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div
              className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom"
              style={{ borderColor: "rgba(183, 110, 121, 0.2)" }}
            >
              <div>
                <span className="badge bg-rosegold mb-1">ADMIN MODE</span>
                <h2 className="luxury-heading fw-bold mb-0">Catalog Management</h2>
              </div>
              <button onClick={handleLogout} className="btn btn-outline-danger btn-sm px-3">
                <FontAwesomeIcon icon={faRightFromBracket} className="me-1" /> Logout Admin
              </button>
            </div>

            <div className="row g-4">
              <div className="col-lg-5">
                <div className="filter-bar-card p-4">
                  <h4 className="luxury-heading fw-bold mb-1">
                    <FontAwesomeIcon icon={faPlus} className="me-2 text-rosegold" />
                    {editingId ? "Edit Dress Listing" : "Add New Dress"}
                  </h4>
                  <p className="text-muted-cocoa small mb-3">
                    Full CRUD persisted directly to <code>db.json</code> via JSON Server.
                  </p>
                  <form onSubmit={handleSubmit} className="row g-2">
                    <div className="col-12">
                      <input
                        type="text"
                        required
                        placeholder="Dress Title (e.g., Ivory Silk Gown)"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        className="form-control form-control-sm"
                      />
                    </div>
                    <div className="col-6">
                      <input
                        type="text"
                        required
                        placeholder="Line / Designer"
                        value={form.brand}
                        onChange={(e) => setForm({ ...form, brand: e.target.value })}
                        className="form-control form-control-sm"
                      />
                    </div>
                    <div className="col-3">
                      <input
                        type="number"
                        required
                        placeholder="Year"
                        value={form.year}
                        onChange={(e) => setForm({ ...form, year: e.target.value })}
                        className="form-control form-control-sm"
                      />
                    </div>
                    <div className="col-3">
                      <input
                        type="number"
                        required
                        placeholder="Price (INR)"
                        value={form.price}
                        onChange={(e) => setForm({ ...form, price: e.target.value })}
                        className="form-control form-control-sm"
                      />
                    </div>
                    <div className="col-6">
                      <select
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="form-select form-select-sm"
                      >
                        <option value="Evening Gowns">Evening Gowns</option>
                        <option value="Ethnic & Bridal">Ethnic &amp; Bridal</option>
                        <option value="Cocktail">Cocktail</option>
                        <option value="Summer Linen">Summer Linen</option>
                        <option value="Co-ord Sets">Co-ord Sets</option>
                      </select>
                    </div>
                    <div className="col-6">
                      <select
                        value={form.fabric}
                        onChange={(e) => setForm({ ...form, fabric: e.target.value })}
                        className="form-select form-select-sm"
                      >
                        <option value="Silk">Silk</option>
                        <option value="Chiffon">Chiffon</option>
                        <option value="Velvet">Velvet</option>
                        <option value="Organic Linen">Organic Linen</option>
                        <option value="Georgette">Georgette</option>
                      </select>
                    </div>
                    <div className="col-6">
                      <input
                        type="text"
                        required
                        placeholder="Silhouette / Fit"
                        value={form.fit}
                        onChange={(e) => setForm({ ...form, fit: e.target.value })}
                        className="form-control form-control-sm"
                      />
                    </div>
                    <div className="col-6">
                      <input
                        type="text"
                        required
                        placeholder="Color Shade"
                        value={form.color}
                        onChange={(e) => setForm({ ...form, color: e.target.value })}
                        className="form-control form-control-sm"
                      />
                    </div>
                    <div className="col-12">
                      <input
                        type="url"
                        required
                        placeholder="Image URL"
                        value={form.thumbnail}
                        onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
                        className="form-control form-control-sm"
                      />
                    </div>
                    <div className="col-12">
                      <textarea
                        rows="3"
                        required
                        placeholder="Dress description, craftsmanship, and styling notes..."
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        className="form-control form-control-sm"
                      />
                    </div>
                    <div className="col-12 d-flex gap-2 mt-2">
                      <button type="submit" className="btn btn-rosegold btn-sm px-4">
                        {editingId ? "Update Dress" : "Add to Catalog"}
                      </button>
                      {editingId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(null);
                            setForm(EMPTY_FORM);
                          }}
                          className="btn btn-outline-secondary btn-sm"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              </div>

              <div className="col-lg-7">
                <div className="filter-bar-card p-4">
                  <h4 className="luxury-heading fw-bold mb-3">
                    Boutique Catalog ({dummyAllProducts.length})
                  </h4>
                  <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                      <thead>
                        <tr className="small text-uppercase text-rosegold">
                          <th>Dress</th>
                          <th>Category</th>
                          <th>Price</th>
                          <th className="text-end">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dummyAllProducts.map((dress) => (
                          <tr key={dress.id}>
                            <td>
                              <div className="d-flex align-items-center gap-2">
                                <img
                                  src={dress.thumbnail}
                                  alt={dress.title}
                                  width="48"
                                  height="56"
                                  style={{
                                    objectFit: "cover",
                                    objectPosition: "center top",
                                    borderRadius: "6px",
                                  }}
                                />
                                <div>
                                  <div className="fw-semibold small">{dress.title}</div>
                                  <div className="text-muted-cocoa" style={{ fontSize: "0.75rem" }}>
                                    {dress.brand} &bull; {dress.fabric}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className="badge bg-rosegold">{dress.category}</span>
                            </td>
                            <td className="fw-semibold small text-rosegold">
                              {formatINR(dress.price)}
                            </td>
                            <td className="text-end">
                              <button
                                onClick={() => handleEdit(dress)}
                                className="btn btn-outline-rosegold btn-sm me-1"
                                title="Edit"
                              >
                                <FontAwesomeIcon icon={faEdit} />
                              </button>
                              <button
                                onClick={() => handleDelete(dress.id, dress.title)}
                                className="btn btn-outline-danger btn-sm"
                                title="Delete"
                              >
                                <FontAwesomeIcon icon={faTrash} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default ManageInventory;
