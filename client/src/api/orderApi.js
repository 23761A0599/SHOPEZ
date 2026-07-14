import axios from "axios";
import BASE_URL from "../config";

const API_URL = `${BASE_URL}/api/orders`;

export const getOrders = async (userId = null) => {
  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const config = {
    headers: {
      Authorization: `Bearer ${userInfo.token}`,
    },
  };

  let url = API_URL;

  if (userId) {
    url += `?userId=${userId}`;
  }

  const { data } = await axios.get(
    url,
    config
  );

  return data;
};

export const updateOrderStatus = async (
  id,
  status
) => {
  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const config = {
    headers: {
      Authorization: `Bearer ${userInfo.token}`,
    },
  };

  const { data } = await axios.put(
    `${API_URL}/${id}`,
    { status },
    config
  );

  return data;
};