import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, ShieldCheck, ShoppingBag } from 'lucide-react';
import type { CartItem } from './CartDrawer';
import './CheckoutPage.css';

interface CheckoutPageProps {
  items: CartItem[];
  onBackToCart: () => void;
  onContinueShopping: () => void;
  onOrderComplete: () => void;
}

interface CompletedOrderInfo {
  orderNumber: string;
  customerName: string;
  email: string;
  itemCount: number;
  total: number;
  paymentMethod: string;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  onBackToCart,
  onContinueShopping,
  onOrderComplete,
}) => {
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [postalCode, setPostalCode] = useState<string>('');
  const [country, setCountry] = useState<string>('Pakistan');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [notes, setNotes] = useState<string>('');
  const [completedOrder, setCompletedOrder] = useState<CompletedOrderInfo | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shippingCost = subtotal >= 150 || subtotal === 0 ? 0 : 15;
  const total = subtotal + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setCompletedOrder({
      orderNumber: `HX-2026-${randomCode}`,
      customerName: fullName.trim() || 'Valued Customer',
      email: email.trim(),
      itemCount,
      total,
      paymentMethod:
        paymentMethod === 'cod' ? 'Cash on Delivery' : 'Credit / Debit Card',
    });

    onOrderComplete();
  };

  const handleCloseSuccessModal = () => {
    setCompletedOrder(null);
    onContinueShopping();
  };

  return (
    <div className="checkout-wrapper">
      <div className="checkout-container">
        <div className="checkout-topbar">
          <button
            type="button"
            className="checkout-back-btn"
            onClick={onBackToCart}
          >
            <ArrowLeft size={15} />
            <span>Back to Cart</span>
          </button>
        </div>

        <h1 className="checkout-title">Checkout</h1>

        {items.length === 0 && !completedOrder ? (
          <div className="checkout-empty">
            <ShoppingBag size={46} color="#cbd5e1" />
            <h2>Your bag is empty</h2>
            <p>Add sneakers to your bag before checking out.</p>
            <button
              type="button"
              className="checkout-submit-btn"
              style={{ maxWidth: '240px' }}
              onClick={onContinueShopping}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          !completedOrder && (
            <form className="checkout-grid" onSubmit={handleSubmit}>
              {/* Left Column: Customer & Shipping Form */}
              <div className="checkout-form-col">
                <div className="checkout-section-card">
                  <h2 className="checkout-section-title">Contact Information</h2>
                  <div className="checkout-fields-grid">
                    <div className="checkout-field full-width">
                      <label htmlFor="checkout-name" className="checkout-label">
                        Full Name *
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        required
                        className="checkout-input"
                        placeholder="e.g. Ali Raza"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="checkout-email" className="checkout-label">
                        Email Address *
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        required
                        className="checkout-input"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="checkout-phone" className="checkout-label">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        required
                        className="checkout-input"
                        placeholder="+92 300 1234567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="checkout-section-card">
                  <h2 className="checkout-section-title">Shipping Address</h2>
                  <div className="checkout-fields-grid">
                    <div className="checkout-field full-width">
                      <label htmlFor="checkout-address" className="checkout-label">
                        Street Address *
                      </label>
                      <input
                        id="checkout-address"
                        type="text"
                        required
                        className="checkout-input"
                        placeholder="House / Street / Sector"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                      />
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="checkout-city" className="checkout-label">
                        City *
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        required
                        className="checkout-input"
                        placeholder="e.g. Lahore"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                      />
                    </div>

                    <div className="checkout-field">
                      <label htmlFor="checkout-postal" className="checkout-label">
                        Postal Code *
                      </label>
                      <input
                        id="checkout-postal"
                        type="text"
                        required
                        className="checkout-input"
                        placeholder="e.g. 54000"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                      />
                    </div>

                    <div className="checkout-field full-width">
                      <label htmlFor="checkout-country" className="checkout-label">
                        Country *
                      </label>
                      <input
                        id="checkout-country"
                        type="text"
                        required
                        className="checkout-input"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                      />
                    </div>

                    <div className="checkout-field full-width">
                      <label htmlFor="checkout-notes" className="checkout-label">
                        Order Notes (Optional)
                      </label>
                      <textarea
                        id="checkout-notes"
                        className="checkout-textarea"
                        placeholder="Delivery instructions or preferred sneaker size notes..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="checkout-section-card">
                  <h2 className="checkout-section-title">Payment Method</h2>
                  <div className="payment-options-list">
                    <label
                      className={`payment-option-card ${
                        paymentMethod === 'cod' ? 'active' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                      />
                      <div className="payment-option-text">
                        <span className="payment-option-title">
                          Cash on Delivery
                        </span>
                        <span className="payment-option-desc">
                          Pay when your order arrives
                        </span>
                      </div>
                    </label>

                    <label
                      className={`payment-option-card ${
                        paymentMethod === 'card' ? 'active' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                      />
                      <div className="payment-option-text">
                        <span className="payment-option-title">
                          Card (Demo)
                        </span>
                        <span className="payment-option-desc">
                          Instant demo confirmation
                        </span>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Right Column: Order Summary */}
              <aside className="checkout-summary-card">
                <h2 className="checkout-section-title">Order Summary</h2>

                <div className="checkout-items-list">
                  {items.map((item) => (
                    <div key={item.id} className="checkout-item-row">
                      <div className="checkout-item-thumb">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="checkout-item-meta">
                        <p className="checkout-item-name">{item.name}</p>
                        <p className="checkout-item-sub">
                          {item.variant} • Qty {item.quantity}
                        </p>
                      </div>
                      <span className="checkout-item-total">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="checkout-totals-block">
                  <div className="checkout-total-line">
                    <span>Subtotal</span>
                    <strong>${subtotal.toFixed(2)}</strong>
                  </div>
                  <div className="checkout-total-line">
                    <span>Express Shipping</span>
                    <strong>
                      {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                    </strong>
                  </div>
                </div>

                <div className="checkout-grand-total">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <button type="submit" className="checkout-submit-btn">
                  <ShieldCheck size={18} />
                  <span>Complete Order</span>
                </button>
              </aside>
            </form>
          )
        )}
      </div>

      {/* Order Placed Successfully Modal */}
      {completedOrder && (
        <div
          className="order-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-success-title"
        >
          <div className="order-modal-card">
            <div className="order-success-badge">
              <CheckCircle2 size={36} />
            </div>
            <h2 id="order-success-title" className="order-modal-title">
              Order Placed Successfully!
            </h2>
            <p className="order-modal-subtitle">
              Thank you, <strong>{completedOrder.customerName}</strong>! Your
              HAXON order has been confirmed
              {completedOrder.email
                ? ` and a confirmation has been noted for ${completedOrder.email}.`
                : '.'}
            </p>

            <div className="order-modal-details">
              <div className="order-detail-row">
                <span>Order Number</span>
                <strong>{completedOrder.orderNumber}</strong>
              </div>
              <div className="order-detail-row">
                <span>Items</span>
                <strong>{completedOrder.itemCount}</strong>
              </div>
              <div className="order-detail-row">
                <span>Payment</span>
                <strong>{completedOrder.paymentMethod}</strong>
              </div>
              <div className="order-detail-row">
                <span>Total Paid</span>
                <strong>${completedOrder.total.toFixed(2)}</strong>
              </div>
            </div>

            <button
              type="button"
              className="checkout-submit-btn"
              onClick={handleCloseSuccessModal}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
