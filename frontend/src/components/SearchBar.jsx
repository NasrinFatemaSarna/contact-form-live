import { useContacts } from "../context/ContactsContext";

export default function SearchBar() {
  const { state, dispatch } = useContacts();

  return (
    <input
      value={state.search}
      onChange={(e) => dispatch({ type: "SET_SEARCH", payload: e.target.value })}
      placeholder="Search by first name, last name, email, phone..."
    />
  );
}
