import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useContacts } from "../context/ContactsContext";

export default function AddContactPage() {
  const nav = useNavigate();
  const { actions } = useContacts();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
  });

  const onChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    await actions.addContact({ ...form, createdAt: new Date().toISOString() });
    nav("/");
  };

  return (
    <>
      <Navbar />

      <main className="py-5">
        <div className="container">
          <div className="row justify-content-md-center">
            <div className="col-md-8">
              <div className="card">
                <div className="card-header card-title">
                  <strong>Add New Contact</strong>
                </div>

                <div className="card-body">
                  <form onSubmit={onSubmit}>
                    <div className="form-group row mb-3">
                      <label className="col-md-3 col-form-label">First Name</label>
                      <div className="col-md-9">
                        <input
                          type="text"
                          name="firstName"
                          className="form-control"
                          value={form.firstName}
                          onChange={onChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group row mb-3">
                      <label className="col-md-3 col-form-label">Last Name</label>
                      <div className="col-md-9">
                        <input
                          type="text"
                          name="lastName"
                          className="form-control"
                          value={form.lastName}
                          onChange={onChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group row mb-3">
                      <label className="col-md-3 col-form-label">Email</label>
                      <div className="col-md-9">
                        <input
                          type="text"
                          name="email"
                          className="form-control"
                          value={form.email}
                          onChange={onChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group row mb-3">
                      <label className="col-md-3 col-form-label">Phone</label>
                      <div className="col-md-9">
                        <input
                          type="text"
                          name="phone"
                          className="form-control"
                          value={form.phone}
                          onChange={onChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group row mb-3">
                      <label className="col-md-3 col-form-label">Address</label>
                      <div className="col-md-9">
                        <textarea
                          name="address"
                          rows="3"
                          className="form-control"
                          value={form.address}
                          onChange={onChange}
                        />
                      </div>
                    </div>

                    <hr />

                    <div className="form-group row mb-0">
                      <div className="col-md-9 offset-md-3">
                        <button type="submit" className="btn btn-primary me-2">
                          Save
                        </button>
                        <Link to="/" className="btn btn-outline-secondary">
                          Cancel
                        </Link>
                      </div>
                    </div>
                  </form>
                </div>

              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
