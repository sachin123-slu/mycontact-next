import axios from "axios";

const API_URL = "http://localhost:5000";
export const getContacts = async (userId) => {
  
  const response = await axios.get(`${API_URL}/contacts`);
  return response.data;
};

export const getContactsById = async (id) => {
  const response = await axios.get(`${API_URL}/contacts/${id}`);
  return response.data;
};

export const createContacts = async (contact) => {
  const response = await axios.post(`${API_URL}/contacts`, contact);
  return response.data;
};

export const deleteContact = async (id) => {
  const response = await axios.delete(`${API_URL}/contacts/${id}`);
  return response.data;
};

export const updateContact = async (id, updatedData) => {
  const response = await axios.put(`${API_URL}/contacts/${id}`, updatedData);
  return response.data;
};
