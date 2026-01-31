import { request } from "./client";

export const contactsApi = {
  list: () => request("/contacts"),
  create: (payload) =>
    request("/contacts", { method: "POST", body: JSON.stringify(payload) }),
  update: (id, payload) =>
    request(`/contacts/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
  remove: (id) =>
    request(`/contacts/${id}`, { method: "DELETE" }),
};
