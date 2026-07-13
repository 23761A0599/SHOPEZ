import axios from "axios";

const API_URL =
  "http://localhost:5000/api/orders";

export const createOrder = async (
  orderData
) => {
  const { data } = await axios.post(
    API_URL,
    orderData
  );

  return data;
};