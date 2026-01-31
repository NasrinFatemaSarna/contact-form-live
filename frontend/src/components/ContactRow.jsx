import { useContacts } from "../context/ContactsContext";

export default function ContactRow({ contact }) {
  const { dispatch } = useContacts();

  return (
    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
      <div style={{ flex: 1 }}>
        <strong>{contact.firstName}</strong> {contact.lastName} — {contact.email} — {contact.phone}
      </div>

      {/* Template এর show icon এখানে bind করবেন */}
      <button
        onClick={() =>
          dispatch({ type: "OPEN_MODAL", payload: { mode: "SHOW", contact } })
        }
      >
        Show
      </button>

      {/* Template এর edit icon এখানে bind করবেন */}
      <button
        onClick={() =>
          dispatch({ type: "OPEN_MODAL", payload: { mode: "EDIT", contact } })
        }
      >
        Edit
      </button>

      {/* Template এর delete icon এখানে bind করবেন */}
      <button onClick={() => dispatch({ type: "ASK_DELETE", payload: contact.id })}>
        Delete
      </button>
    </div>
  );
}
