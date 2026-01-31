import { Link } from "react-router-dom";
import { useMemo } from "react";
import Navbar from "../components/Navbar";
import ContactModal from "../components/ContactModal";
import DeleteConfirm from "../components/DeleteConfirm";
import { useContacts } from "../context/ContactsContext";
import { applyFilter, applySearch } from "../utils/sortFilter";

export default function HomePage() {
  const { state, dispatch } = useContacts();

  const visible = useMemo(() => {
    const searched = applySearch(state.contacts, state.search);
    return applyFilter(searched, state.filter);
  }, [state.contacts, state.search, state.filter]);

  return (
    <>
      <Navbar />

      <main className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="card">
                <div className="card-header card-title">
                  <div className="d-flex align-items-center justify-content-between">
                    <h2>All Contacts</h2>

                    <div className="input-group w-50">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="search contact"
                        value={state.search}
                        onChange={(e) =>
                          dispatch({ type: "SET_SEARCH", payload: e.target.value })
                        }
                      />
                      <button className="btn btn-success" type="button">
                        Search
                      </button>
                    </div>

                    <div>
                      <Link to="/add" className="btn btn-success">
                        <i className="fa fa-plus-circle"></i> Add New
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center justify-content-between p-3">
                  <div className="fs-2">
                    <i className="fa fa-filter text-success"></i> Filter
                  </div>

                  <select
                    className="form-select"
                    value={state.filter}
                    onChange={(e) =>
                      dispatch({ type: "SET_FILTER", payload: e.target.value })
                    }
                  >
                    <option value="FIRSTNAME_AZ">Default</option>
                    <option value="FIRSTNAME_AZ">First Name (A → Z)</option>
                    <option value="LASTNAME_AZ">Last Name (A → Z)</option>
                    <option value="OLDEST_FIRST">Oldest To First</option>
                  </select>
                </div>

                <div className="card-body">
                  {visible.length === 0 ? (
                    <div className="text-center text-muted py-5">
                      <h4>No Contact Information</h4>
                    </div>
                  ) : (
                    <table className="table table-striped table-hover">
                      <thead>
                        <tr>
                          <th scope="col">#</th>
                          <th scope="col">First Name</th>
                          <th scope="col">Last Name</th>
                          <th scope="col">Email</th>
                          <th scope="col">Phone</th>
                          <th scope="col">Actions</th>
                        </tr>
                      </thead>

                      <tbody>
                        {visible.map((c, idx) => (
                          <tr key={c.id}>
                            <td>{idx + 1}</td>
                            <td>{c.firstName}</td>
                            <td>{c.lastName}</td>
                            <td>{c.email}</td>
                            <td>{c.phone}</td>
                            <td width="150">
                              <button
                                className="btn btn-sm btn-circle btn-outline-info me-1"
                                title="Show"
                                onClick={() =>
                                  dispatch({
                                    type: "OPEN_MODAL",
                                    payload: { mode: "SHOW", contact: c },
                                  })
                                }
                              >
                                <i className="fa fa-eye"></i>
                              </button>

                              <button
                                className="btn btn-sm btn-circle btn-outline-secondary me-1"
                                title="Edit"
                                onClick={() =>
                                  dispatch({
                                    type: "OPEN_MODAL",
                                    payload: { mode: "EDIT", contact: c },
                                  })
                                }
                              >
                                <i className="fa fa-edit"></i>
                              </button>

                              <button
                                className="btn btn-sm btn-circle btn-outline-danger"
                                title="Delete"
                                onClick={() => dispatch({ type: "ASK_DELETE", payload: c.id })}
                              >
                                <i className="fa fa-times"></i>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {state.modalMode && <ContactModal />}
      {state.deleteId && <DeleteConfirm />}
    </>
  );
}
