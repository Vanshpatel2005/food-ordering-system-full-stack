// services/api.js
import axios from "axios";
import { toast } from "react-toastify";

// Fetch all foods
export async function fetchFoods() {
  try {
    const response = await axios.get("http://localhost:8000/foods/");
    return response.data;
  } catch (error) {
    toast.error("Failed to fetch foods.");
    throw error;
  }
}

// Add item to cart
export async function addToCart(foodId, quantity, price, restaurant_id) {
  const email = localStorage.getItem("userEmail");
  if (!email) {
    toast.error("Please log in to add items to cart.");
    return { success: false, error: "Not logged in" };
  }
  try {
    const response = await axios.post("http://localhost:8000/api/cart/add/", {
      email,
      food_id: foodId,
      quantity,
      price,
      restaurant_id,
    });
    toast.success("Item added to cart!");
    return { success: true, data: response.data };
  } catch (error) {
    let message = "Failed to add item to cart.";
    if (error.response && error.response.data && error.response.data.error) {
      message = error.response.data.error;
    }
    toast.error(message);
    return { success: false, error: message };
  }
}

// Fetch cart for a user
export async function fetchCart(email) {
  try {
    const response = await axios.get(`http://localhost:8000/api/cart/${email}/`);
    return response.data;
  } catch (error) {
    toast.error("Failed to fetch cart.");
    throw error;
  }
}

// Remove item from cart
export async function removeFromCart(email, foodId) {
  try {
    await axios.delete(`http://localhost:8000/api/cart/remove/${email}/${foodId}/`);
    toast.success("Item removed from cart");
    return { success: true };
  } catch (error) {
    toast.error("Failed to remove item from cart");
    return { success: false, error: error.message };
  }
}

// Update cart item quantity
export async function updateCartItem(email, foodId, quantity) {
  try {
    await axios.put(`http://localhost:8000/api/cart/update/${email}/${foodId}/`, { quantity });
    return { success: true };
  } catch (error) {
    toast.error("Failed to update quantity");
    return { success: false, error: error.message };
  }
}