import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/students';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const extractErrorMessage = (error, fallbackMessage) => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.code === 'ERR_NETWORK') {
    return `Cannot connect to backend API at ${API_BASE_URL}. Ensure the backend server (port 5000) and MongoDB are running.`;
  }
  if (error.message) {
    return error.message;
  }
  return fallbackMessage;
};

export const addStudent = async (studentData) => {
  try {
    const response = await apiClient.post('/', studentData);
    return response.data;
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Failed to add student'));
  }
};

export const getStudents = async () => {
  try {
    const response = await apiClient.get('/');
    return response.data;
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Failed to fetch students'));
  }
};

export const getStudentById = async (id) => {
  try {
    const response = await apiClient.get(`/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Failed to fetch student details'));
  }
};

export const updateStudent = async (id, studentData) => {
  try {
    const response = await apiClient.put(`/${id}`, studentData);
    return response.data;
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Failed to update student'));
  }
};

export const deleteStudent = async (id) => {
  try {
    const response = await apiClient.delete(`/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Failed to delete student'));
  }
};

export const searchStudent = async (query) => {
  try {
    const response = await apiClient.get('/search', {
      params: { name: query },
    });
    return response.data;
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Failed to search students'));
  }
};
