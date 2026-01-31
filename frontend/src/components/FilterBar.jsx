import { useContacts } from "../context/ContactsContext";

export default function FilterBar() {
  const { state, dispatch } = useContacts();

  return (
    <select
      value={state.filter}
      onChange={(e) => dispatch({ type: "SET_FILTER", payload: e.target.value })}
    >
      <option value="FIRSTNAME_AZ">First Name (A → Z)</option>
      <option value="LASTNAME_AZ">Last Name (A → Z)</option>
      <option value="OLDEST_FIRST">Oldest To First</option>
    </select>
  );
}
