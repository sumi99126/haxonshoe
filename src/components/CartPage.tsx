import React from 'react';
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import type { CartItem } from './CartDrawer';
import './CartPage.css';

interface CartPageProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onContinueShopping: () => void;
  onProceedToCheckout: () => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onContinueShopping,
  onProceedToCheckout,
}) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shippingCost = subtotal >= 150 || subtotal === 0 ? 0 : 15;
  const total = subtotal + shippingCost;

  return (
    <div className="cart-page-wrapper">
      <div className="cart-page-container">
        <div className="cart-page-topbar">
          <button
            type="button"
            className="cart-page-back-btn"
            onClick={onContinueShopping}
          >
            <ArrowLeft size={15} />
            <span>Continue Shopping</span>
          </button>
        </div>

        <div className="cart-page-heading-row">
          <h1 className="cart-page-title">Your Shopping Bag</h1>
          <span className="cart-page-count">
            ({totalCount} {totalCount === 1 ? 'item' : 'items'})
          </span>
        </div>

        {items.length === 0 ? (
          <div className="cart-page-empty">
            <ShoppingBag size={48} className="cart-page-empty-icon" />
            <h2>Your cart is empty</h2>
            <p>Looks like you haven&apos;t added any sneakers to your bag yet.</p>
            <button
              type="button"
              className="cart-primary-btn"
              style={{ maxWidth: '240px' }}
              onClick={onContinueShopping}
            >
              <span>Explore Sneakers</span>
              <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <div className="cart-page-grid">
            {/* Cart Items List */}
            <div className="cart-page-items">
              {items.map((item) => (
                <div key={item.id} className="cart-page-item-card">
                  <div className="cart-page-item-img-wrap">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-page-item-img"
                    />
                  </div>

                  <div className="cart-page-item-info">
                    <div className="cart-page-item-top">
                      <h3 className="cart-page-item-name">{item.name}</h3>
                      <button
                        type="button"
                        className="cart-page-remove-btn"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>

                    <p className="cart-page-item-variant">{item.variant}</p>

                    <div className="cart-page-item-bottom">
                      <div className="cart-page-qty">
                        <button
                          type="button"
                          className="cart-page-qty-btn"
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="cart-page-qty-val">{item.quantity}</span>
                        <button
                          type="button"
                          className="cart-page-qty-btn"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div className="cart-page-item-prices">
                        <span className="cart-page-unit-price">
                          ${item.price.toFixed(2)} each
                        </span>
                        <span className="cart-page-line-price">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="cart-summary-card">
              <h2 className="cart-summary-title">Order Summary</h2>

              <div className="cart-summary-rows">
                <div className="cart-summary-row">
                  <span>Subtotal ({totalCount} items)</span>
                  <strong>${subtotal.toFixed(2)}</strong>
                </div>
                <div className="cart-summary-row">
                  <span>Express Shipping</span>
                  {shippingCost === 0 ? (
                    <span className="cart-summary-free">FREE</span>
                  ) : (
                    <strong>${shippingCost.toFixed(2)}</strong>
                  )}
                </div>
              </div>

              <div className="cart-summary-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <p className="cart-summary-note">
                {subtotal >= 150
                  ? 'You unlocked free express shipping!'
                  : `Add $${(150 - subtotal).toFixed(2)} more for free express shipping.`}
              </p>

              <div className="cart-summary-actions">
                <button
                  type="button"
                  className="cart-primary-btn"
                  onClick={onProceedToCheckout}
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="cart-secondary-btn"
                  onClick={onContinueShopping}
                >
                  Continue Shopping
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
