const BASE = "/api";

function getHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function request(method, path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: getHeaders(),
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

export const api = {
  // ===========================
  // Authentication
  // ===========================
  login: (body) => request("POST", "/login", body),
  register: (body) => request("POST", "/register", body),

  // ===========================
  // Patients
  // ===========================
  getPatients: () => request("GET", "/patients"),
  createPatient: (body) => request("POST", "/patients", body),
  updatePatient: (id, body) =>
    request("PATCH", `/patients/${id}`, body),
  deletePatient: (id) =>
    request("DELETE", `/patients/${id}`),

  // ===========================
  // Doctors
  // ===========================
  getDoctors: () => request("GET", "/doctors"),
  createDoctor: (body) => request("POST", "/doctors", body),
  updateDoctor: (id, body) =>
    request("PATCH", `/doctors/${id}`, body),
  deleteDoctor: (id) =>
    request("DELETE", `/doctors/${id}`),

  // ===========================
  // Appointments
  // ===========================
  getAppointments: () => request("GET", "/appointments"),
  createAppointment: (body) =>
    request("POST", "/appointments", body),
  updateAppointment: (id, body) =>
    request("PATCH", `/appointments/${id}`, body),
  deleteAppointment: (id) =>
    request("DELETE", `/appointments/${id}`),

  // ===========================
  // Dashboard
  // ===========================
  getStats: () => request("GET", "/stats"),

  // ===========================
  // Medical Records
  // ===========================
  getMedicalRecords: () =>
    request("GET", "/medical-records"),
  createMedicalRecord: (body) =>
    request("POST", "/medical-records", body),
  updateMedicalRecord: (id, body) =>
    request("PATCH", `/medical-records/${id}`, body),
  deleteMedicalRecord: (id) =>
    request("DELETE", `/medical-records/${id}`),

  // ===========================
  // Billing
  // ===========================
  getBills: () => request("GET", "/bills"),
  createBill: (body) =>
    request("POST", "/bills", body),
  updateBill: (id, body) =>
    request("PATCH", `/bills/${id}`, body),
  deleteBill: (id) =>
    request("DELETE", `/bills/${id}`),
};
