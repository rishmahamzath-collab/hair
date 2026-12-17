
import axiosService from "../api/axiosService";

// GET SALON SERVICES AND TREATMENTS
export const getSalonCatalog = async () => {
  const [servicesRes, treatmentsRes] = await Promise.all([
    axiosService("GET", "/services"),
    axiosService("GET", "/treatments"),
  ]);

  return {
    services: servicesRes.data,
    treatments: treatmentsRes.data,
  };
};

// CONTACT FORM
export const sendContactMessage = async (form) => {
  const response = await axiosService("POST", "/contactMessages", {
    firstName: form.firstName,
    lastName: form.lastName,
    email: form.email,
    subject: form.subject,
    message: form.message,
    createdAt: new Date().toISOString(),
  });

  return response.data;
};

// BOOKING APPOINTMENT
export const createBooking = async (booking) => {
  const response = await axiosService("POST", "/bookings", {
    service: booking.service,
    stylist: booking.stylist,
    date: booking.date,
    time: booking.time,
    clientName: booking.clientName,
    clientEmail: booking.clientEmail,
    status: "Pending",
    createdAt: new Date().toISOString(),
  });

  return response.data;
};

// LOGIN REQUEST
export const sendLoginRequest = async (email) => {
  const response = await axiosService("POST", "/loginRequests", {
    email,
    createdAt: new Date().toISOString(),
  });

  return response.data;
};

// COMMENTS
export const sendComment = async (text, author = "Anonymous") => {
  const response = await axiosService("POST", "/comments", {
    body: text,
    author,
    createdAt: new Date().toISOString(),
  });

  return response.data;
};

// GET BOOKINGS
export const getBookings = async () => {
  const response = await axiosService("GET", "/bookings");
  return response.data;
};

// GET CONTACT MESSAGES
export const getContactMessages = async () => {
  const response = await axiosService("GET", "/contactMessages");
  return response.data;
};

// GET COMMENTS
export const getComments = async () => {
  const response = await axiosService("GET", "/comments");
  return response.data;
};

// DELETE BOOKING
export const deleteBooking = async (id) => {
  const response = await axiosService("DELETE", `/bookings/${id}`);
  return response.data;
};

// UPDATE BOOKING
export const updateBookingStatus = async (id, status) => {
  const response = await axiosService("PATCH", `/bookings/${id}`, {
    status,
  });

  return response.data;
};
