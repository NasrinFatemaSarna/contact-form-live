import ContactRow from "./ContactRow";

export default function ContactList({ contacts }) {
  return (
    <div style={{ display: "grid", gap: 10 }}>
      {contacts.map((c) => (
        <ContactRow key={c.id} contact={c} />
      ))}
    </div>
  );
}
