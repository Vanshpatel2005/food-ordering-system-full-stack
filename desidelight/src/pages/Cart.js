import React, { useEffect, useState } from 'react';
import { fetchCart, removeFromCart, updateCartItem } from '../service/api';
import style from './style.module.css';
import { useNavigate } from 'react-router-dom';

function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const userEmail = localStorage.getItem('userEmail');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCartData();
    // eslint-disable-next-line
  }, []);

  const fetchCartData = async () => {
    if (!userEmail) {
      setCart(null);
      setLoading(false);
      return;
    }
    try {
      const cartData = await fetchCart(userEmail);
      setCart(cartData);
    } catch (error) {
      setCart(null);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (foodId) => {
    await removeFromCart(userEmail, foodId);
    fetchCartData();
  };

  const handleQuantityChange = async (foodId, newQuantity) => {
    if (newQuantity < 1) return;
    await updateCartItem(userEmail, foodId, newQuantity);
    fetchCartData();
  };

  const handleCheckoutClick = () => {
    setShowCheckoutModal(true);
  };

  const closeModal = () => {
    setShowCheckoutModal(false);
  };

  const handleOption = (option) => {
    setShowCheckoutModal(false);
    if (option === 'Pay with GPay') {
      navigate('/gpay');
    }
    if (option === 'Pay with Card') {
      navigate('/payment');
    }
    if (option === 'Cash on Delivery') {
      navigate('/confirmation');
    }
    // Add navigation for other options if needed
  };

  if (loading) return <div className={style.cartPage}><h2>Your Cart</h2><p>Loading...</p></div>;
  if (!userEmail) return <div className={style.cartPage}><h2>Your Cart</h2><p>Please log in to view your cart.</p></div>;
  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className={style.cartPage}>
        <h2>Your Cart</h2>
        <p>Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className={style.cartPage}>
      <h2 style={{ marginBottom: '24px' }}>Your Cart</h2>
      <div className={style.cartItemsContainer}>
        {cart.items.map((item) => (
          <div key={item.id} className={style.cartCard}>
            <div className={style.cartCardImgWrap}>
              {item.food.image ? (
                <img
                  src={`http://localhost:8000${item.food.image}`}
                  alt={item.food.name}
                  className={style.cartCardImg}
                />
              ) : (
                <div className={style.cartCardImgPlaceholder}>No Image</div>
              )}
            </div>
            <div className={style.cartCardDetails}>
              <h4>{item.food.name}</h4>
              <p className={style.cartCardRestaurant}>{item.restaurant ? item.restaurant.name : '-'}</p>
              <div className={style.cartCardRow}>
                <span>Price: <b>{item.price}</b></span>
                <span>Total: <b>{item.get_total_item_price}</b></span>
              </div>
              <div className={style.cartCardRow}>
                <button className={style.cartQtyBtn} onClick={() => handleQuantityChange(item.food.id, item.quantity - 1)}>-</button>
                <span className={style.cartQty}>{item.quantity}</span>
                <button className={style.cartQtyBtn} onClick={() => handleQuantityChange(item.food.id, item.quantity + 1)}>+</button>
                <button className={style.cartRemoveBtn} onClick={() => handleRemove(item.food.id)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className={style.cartTotalSection}>
        <div style={{ width: '100%' }}>
          <h3 style={{ marginBottom: '18px', textAlign: 'right' }}>Total: {cart.total_amt}</h3>
          <button className={style.cartCheckoutBtn} onClick={handleCheckoutClick}>Proceed to Checkout</button>
        </div>
      </div>
      {showCheckoutModal && (
        <div className={style.checkoutModalOverlay} onClick={closeModal}>
          <div className={style.checkoutModal} onClick={e => e.stopPropagation()}>
            <button className={style.closeModalBtn} onClick={closeModal}>&times;</button>
            <h2>Choose Payment Option</h2>
            <div className={style.checkoutOptions}>
              <button className={style.checkoutOptionBtn} onClick={() => handleOption('Pay with Card')}>Pay with Card</button>
              <button className={style.checkoutOptionBtn} onClick={() => handleOption('Pay with GPay')}>Pay with GPay</button>
              <button className={style.checkoutOptionBtn} onClick={() => handleOption('Cash on Delivery')}>Cash on Delivery</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
