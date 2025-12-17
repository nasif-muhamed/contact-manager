import { ContactType, CreateContactType, UpdateContactType } from "@/app/_types/contact";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export const getContacts = async (userId: string) => {
  const response = await axios.get(`${API_URL}/contacts?userId=${userId}`);
  return response.data;
}

export const getContactById = async (id: string) => {
  console.log('Fetching contact by ID:', id);
  const response = await axios.get(`${API_URL}/contacts/${id}`);
  return response.data;
}

export const createContact = async (contact: CreateContactType) => {
  const response = await axios.post(`${API_URL}/contacts`, contact);
  return response.data;
}

export const updateContact = async (id: string, contact: UpdateContactType) => {
  const response = await axios.put(`${API_URL}/contacts/${id}`, contact);
  return response.data;
}

export const deleteContact = async (id: string) => {
  const response = await axios.delete(`${API_URL}/contacts/${id}`);
  return response.data;
}