import { useContacts } from "../context/ContactsContext";

export default function DeleteConfirm() {
  const { state, dispatch, actions } = useContacts();
  const id = state.deleteId;

  const cancel = () => dispatch({ type: "CANCEL_DELETE" });

  const confirm = async () => {
    await actions.deleteContact(id);
  };

  return (
    <div className="modal d-block" style={{ background: "rgba(0,0,0,.5)" }}>
      <div className="container py-5">
        <div className="row justify-content-md-center">
          <div className="col-md-6">
            <div className="card">
              <div className="card-header card-title">
                <strong>Warning</strong>
              </div>
              <div className="card-body">
                <p>Are you sure you want to delete?</p>
                <div className="d-flex justify-content-end gap-2">
                  <button className="btn btn-outline-secondary" onClick={cancel}>
                    Cancel
                  </button>
                  <button className="btn btn-danger" onClick={confirm}>
                    Confirm
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
