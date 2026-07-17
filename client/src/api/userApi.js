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

export const getAllUsers = async () => {
  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const config = {
    headers: {
      Authorization: `Bearer ${userInfo.token}`,
    },
  };

  const { data } = await axios.get(
    `${API_URL}/all`,
    config
  );

  return data;
};