import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { FaTimes, FaPrint } from 'react-icons/fa';
import Swal from 'sweetalert2';

const BillGenerator = ({ setShowBill }) => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
    email: ''
  });

  const handleInputChange = (e) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = () => {
    if (customerInfo.name && customerInfo.phone && customerInfo.address) {
      const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  }
});
Toast.fire({
  icon: "success",
  title: "order placed successfully"});       
      clearCart();
      setShowBill(false);
    } else {
      Swal.fire({
  title: 'Error!',
  text: 'Please fill in all required customer information fields.',
  icon: 'error',
  confirmButtonText: 'OK',
  confirmButtonColor: '#00CED1'
});
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const orderDate = new Date().toLocaleDateString();
  const orderId = 'XH' + Date.now();

  return (
    <div className="bill-overlay">
      <div className="bill-container">
        <div className="bill-header">
          <h2>Order Summary & Bill</h2>
          <button onClick={() => setShowBill(false)}><FaTimes /></button>
        </div>

        <div className="bill-content">
          <div className="customer-section">
            <h3>Customer Information</h3>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Full Name *"
                value={customerInfo.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number *"
                value={customerInfo.phone}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={customerInfo.email}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <textarea
                name="address"
                placeholder="Delivery Address *"
                value={customerInfo.address}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="invoice-section">
            <div className="invoice-header">
              <h3>XenHealth Pharmacy</h3>
              <p>Invoice/Bill</p>
              <p>Order ID: {orderId}</p>
              <p>Date: {orderDate}</p>
            </div>

            <table className="invoice-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map(item => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.quantity}</td>
                    <td>₹{item.price}</td>
                    <td>₹{item.price * item.quantity}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="3">Subtotal:</td>
                  <td>₹{getCartTotal()}</td>
                </tr>
                <tr>
                  <td colSpan="3">GST (18%):</td>
                  <td>₹{(getCartTotal() * 0.18).toFixed(2)}</td>
                </tr>
                <tr>
                  <td colSpan="3">Delivery:</td>
                  <td>FREE</td>
                </tr>
                <tr className="total-row">
                  <td colSpan="3"><strong>Total Amount:</strong></td>
                  <td><strong>₹{(getCartTotal() * 1.18).toFixed(2)}</strong></td>
                </tr>
              </tfoot>
            </table>

            <div className="payment-options">
              <h4>Payment Method:</h4>
              <label>
                <input type="radio" name="payment" value="cod" defaultChecked />
                Cash on Delivery
              </label>
              <label>
                <input type="radio" name="payment" value="online" />
                Online Payment
              </label>
            </div>
          </div>
        </div>

        <div className="bill-footer">
          <button className="print-btn" onClick={handlePrint}>
            <FaPrint /> Print Bill
          </button>
          <button className="place-order-btn" onClick={handlePlaceOrder}>
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default BillGenerator;