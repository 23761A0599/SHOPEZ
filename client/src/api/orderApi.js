import axios from "axios";
import BASE_URL from "../config";

const API_URL = `${BASE_URL}/api/orders`;

export const getOrders = async (
  userId = null
) => {
  let url = API_URL;

  if (userId) {
    url += `?userId=${userId}`;
  }

  const { data } = await axios.get(url);

  return data;
};

export const updateOrderStatus =
  async (id, status) => {
    const { data } =
      await axios.put(
        `${API_URL}/${id}`,
        { status }
      );

    return data;
  };