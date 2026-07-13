import axios from "axios";
import BASE_URL from "../config";

const API_URL = `${BASE_URL}/api/users`;

export const registerUser = async (
  userData
) => {
  const { data } = await axios.post(
    `${API_URL}/register`,
    userData
  );

  return data;
};

export const loginUser = async (
  userData
) => {
  const { data } = await axios.post(
    `${API_URL}/login`,
    userData
  );

  return data;
};