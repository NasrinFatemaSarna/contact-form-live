import { useEffect, useState } from "react";
import { useContacts } from "../context/ContactsContext";

export default function ContactModal() {
  const { state, dispatch, actions } = useContacts();
  const c = state.selected;

  const [edit, setEdit] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    if (c) {
      setEdit({
        firstName: c.firstName ?? "",
        lastName: c.lastName ?? "",
        email: c.email ?? "",
        phone: c.phone ?? "",
        address: c.address ?? "",
      });
    }
  }, [c]);

  if (!c) return null;

  const close = () => dispatch({ type: "CLOSE_MODAL" });

  const save = async () => {
    await actions.updateContact(c.id, edit);
    close();
  };

  return (
    <div className="modal d-block" style={{ background: "rgba(0,0,0,.5)" }}>
      <div className="container py-5">
        <div className="row justify-content-md-center">
          <div className="col-md-8">
            <div className="card">
              <div className="card-header card-title d-flex justify-content-between">
                <strong>
                  {state.modalMode === "SHOW" ? "Contact Details" : "Edit Contact"}
                </strong>
                <button className="btn btn-sm btn-outline-secondary" onClick={close}>
                  X
                </button>
              </div>

              <div className="card-body">
                {state.modalMode === "SHOW" ? (
                  <>
                    <Field label="First Name" value={c.firstName} />
                    <Field label="Last Name" value={c.lastName} />
                    <Field label="Email" value={c.email} />
                    <Field label="Phone" value={c.phone} />
                    <Field label="Address" value={c.address} />

                    <hr />
                    <div className="form-group row mb-0">
                      <div className="col-md-9 offset-md-3">
                        <button
                          className="btn btn-info me-2"
                          onClick={() =>
                            dispatch({
                              type: "OPEN_MODAL",
                              payload: { mode: "EDIT", contact: c },
                            })
                          }
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-outline-secondary"
                          onClick={close}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <InputField
                      label="First Name"
                      name="firstName"
                      value={edit.firstName}
                      onChange={(e) => setEdit((p) => ({ ...p, firstName: e.target.value }))}
                    />
                    <InputField
                      label="Last Name"
                      name="lastName"
                      value={edit.lastName}
                      onChange={(e) => setEdit((p) => ({ ...p, lastName: e.target.value }))}
                    />
                    <InputField
                      label="Email"
                      name="email"
                      value={edit.email}
                      onChange={(e) => setEdit((p) => ({ ...p, email: e.target.value }))}
                    />
                    <InputField
                      label="Phone"
                      name="phone"
                      value={edit.phone}
                      onChange={(e) => setEdit((p) => ({ ...p, phone: e.target.value }))}
                    />
                    <TextAreaField
                      label="Address"
                      value={edit.address}
                      onChange={(e) => setEdit((p) => ({ ...p, address: e.target.value }))}
                    />

                    <hr />
                    <div className="form-group row mb-0">
                      <div className="col-md-9 offset-md-3">
                        <button className="btn btn-primary me-2" onClick={save}>
                          Update
                        </button>
                        <button className="btn btn-outline-secondary" onClick={close}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div className="form-group row mb-3">
      <label className="col-md-3 col-form-label">{label}</label>
      <div className="col-md-9">
        <p className="form-control-plaintext text-muted">{value || "-"}</p>
      </div>
    </div>
  );
}

function InputField({ label, value, onChange }) {
  return (
    <div className="form-group row mb-3">
      <label className="col-md-3 col-form-label">{label}</label>
      <div className="col-md-9">
        <input className="form-control" value={value} onChange={onChange} />
      </div>
    </div>
  );
}

function TextAreaField({ label, value, onChange }) {
  return (
    <div className="form-group row mb-3">
      <label className="col-md-3 col-form-label">{label}</label>
      <div className="col-md-9">
        <textarea className="form-control" rows="3" value={value} onChange={onChange} />
      </div>
    </div>
  );
}
