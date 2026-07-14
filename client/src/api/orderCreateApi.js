import axios from "axios";
import BASE_URL from "../config";

const API_URL = `${BASE_URL}/api/orders`;

export const createOrder = async (orderData) => {
  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const config = {
    headers: {
      Authorization: `Bearer ${userInfo.token}`,
    },
  };

  const { data } = await axios.post(
    API_URL,
    orderData,
    config
  );

  return data;
};