import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { contactsApi } from "../api/contactsApi";

const ContactsContext = createContext(null);

const initialState = {
  contacts: [],
  loading: false,
  error: null,
  search: "",
  filter: "FIRSTNAME_AZ",
  selected: null,
  modalMode: null, // SHOW | EDIT
  deleteId: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "LOAD_START": return { ...state, loading: true, error: null };
    case "LOAD_SUCCESS": return { ...state, loading: false, contacts: action.payload };
    case "LOAD_ERROR": return { ...state, loading: false, error: action.payload };

    case "SET_SEARCH": return { ...state, search: action.payload };
    case "SET_FILTER": return { ...state, filter: action.payload };

    case "OPEN_MODAL":
      return { ...state, selected: action.payload.contact, modalMode: action.payload.mode };
    case "CLOSE_MODAL":
      return { ...state, selected: null, modalMode: null };

    case "ASK_DELETE": return { ...state, deleteId: action.payload };
    case "CANCEL_DELETE": return { ...state, deleteId: null };

    default: return state;
  }
}

export function ContactsProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  async function fetchContacts() {
    dispatch({ type: "LOAD_START" });
    try {
      const data = await contactsApi.list();
      dispatch({ type: "LOAD_SUCCESS", payload: data });
    } catch (e) {
      dispatch({ type: "LOAD_ERROR", payload: e.message });
    }
  }

  useEffect(() => {
    fetchContacts();
  }, []);

  async function addContact(payload) {
    await contactsApi.create(payload);
    await fetchContacts();
  }

  async function updateContact(id, payload) {
    await contactsApi.update(id, payload);
    await fetchContacts();
  }

  async function deleteContact(id) {
    await contactsApi.remove(id);
    dispatch({ type: "CANCEL_DELETE" });
    await fetchContacts();
  }

  const value = useMemo(() => ({
    state, dispatch,
    actions: { fetchContacts, addContact, updateContact, deleteContact },
  }), [state]);

  return <ContactsContext.Provider value={value}>{children}</ContactsContext.Provider>;
}

export function useContacts() {
  const ctx = useContext(ContactsContext);
  if (!ctx) throw new Error("useContacts must be used within ContactsProvider");
  return ctx;
}
