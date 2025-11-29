import type { LoaderFunctionArgs } from "react-router-dom";

export const itemDetailsLoader = async ({ params }: LoaderFunctionArgs) => {
  const { id } = params; // This matches the path parameter ":id"

  // Replace this with your actual API endpoint
  const response = await fetch(
    `https://dashboard-i552.onrender.com/api/items/${id}`,
    {
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Could not fetch product details.");
  }

  // The return value here becomes available in the component
  return response.json();
};
