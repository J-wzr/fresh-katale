<template>
  <q-page class="q-pa-md">
    <div class="order-container">
      <!-- Header Section -->
      <div class="row justify-between items-center q-mb-lg header-section">
        <div class="order-header">
          <div class="text-h6 text-weight-bold text-grey-8">Order</div>
          <div class="text-body2 text-primary">#R0374915036</div>
        </div>
        <div class="order-info text-grey-6">
          <div class="text-caption">Order Placed: Thu, 17th Nov 16</div>
        </div>
        <q-btn
          style="background-color: #048830; color: white"
          rounded
          unelevated
          icon="visibility"
          label="TRACK ORDER"
          class="track-btn desktop-track-btn"
        />
      </div>

      <!-- Order Items -->
      <div class="order-items q-mb-lg mobile-track-btn-container">
        <!-- First Item -->
        <div class="order-item row items-center q-mb-lg">
          <div class="item-image q-mr-md">
            <q-img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100&h=100&fit=crop"
              style="width: 100px; height: 100px; border-radius: 8px"
              fit="cover"
            />
          </div>

          <div class="item-info">
            <div class="text-subtitle1 text-weight-medium">Netting Mykonos</div>
            <div class="text-subtitle1 text-weight-medium">Tunic Dress</div>
            <div class="text-body2 text-grey-6">By: Milly Thomas</div>

            <div class="row items-center q-mt-sm item-details">
              <span class="text-body2 text-grey-6 q-mr-md">Size: S</span>
              <span class="text-body2 text-grey-6 q-mr-md">Qty: 1</span>
              <span class="text-h6 text-weight-bold">Rs. 1250</span>
            </div>
          </div>

          <div class="item-status flex justify-between">
            <div>
              <div class="text-caption text-grey-6">Status</div>
              <div class="text-weight-medium text-orange">In - Transit</div>
            </div>
            <div>
              <div class="text-caption text-grey-6">Delivery Expected by</div>
              <div class="text-weight-bold">24 December 2016</div>
            </div>
          </div>
        </div>

        <!-- Second Item -->
        <div class="order-item row items-center q-mb-lg">
          <div class="item-image q-mr-md">
            <q-img
              src="https://images.unsplash.com/photo-1494790108755-2616c78fb5e5?w=100&h=100&fit=crop"
              style="width: 100px; height: 100px; border-radius: 8px"
              fit="cover"
            />
          </div>

          <div class="item-info">
            <div class="text-subtitle1 text-weight-medium">Embroidered</div>
            <div class="text-subtitle1 text-weight-medium">Sequin Mini Dress</div>
            <div class="text-body2 text-grey-6">By: Sonia Agrawal</div>

            <div class="row items-center q-mt-sm item-details">
              <span class="text-body2 text-grey-6 q-mr-md">Size: S</span>
              <span class="text-body2 text-grey-6 q-mr-md">Qty: 1</span>
              <span class="text-h6 text-weight-bold">Rs. 1760</span>
            </div>
          </div>

          <div class="item-status flex justify-between">
            <div>
              <div class="text-caption text-grey-6">Status</div>
              <div class="text-weight-medium text-orange">In - Transit</div>
            </div>
            <div>
              <div class="text-caption text-grey-6">Delivery Expected by</div>
              <div class="text-weight-bold">24 December 2016</div>
            </div>
          </div>
        </div>

        <!-- Mobile Track Button (appears after items on small screens) -->
        <div class="mobile-track-btn-wrapper">
          <q-btn
            style="background-color: #048830; color: white"
            rounded
            unelevated
            icon="visibility"
            label="TRACK ORDER"
            class="track-btn mobile-track-btn"
          />
        </div>
      </div>

      <!-- Footer Section -->
      <q-separator class="q-mb-md" />

      <div class="row justify-between items-center footer-section">
        <div class="row items-center footer-left">
          <q-icon name="close" color="grey-6" size="sm" class="q-mr-xs" />
          <span class="text-grey-6 q-mr-lg cancel-text">CANCEL ORDER</span>
          <span class="text-grey-6 payment-text">Paid using credit card ending with 7343</span>
        </div>

        <div class="text-h5 text-weight-bold total-amount">Rs. 3,010</div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
// Component logic can be added here if needed
</script>

<style>
.order-container {
  max-width: 1200px;
  margin: 0 auto;
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.order-header .text-h6 {
  margin-bottom: 4px;
}

/* Hide mobile track button on larger screens */
.mobile-track-btn-wrapper {
  display: none;
}

.track-btn {
  text-transform: none;
  font-weight: 600;
  padding: 8px 24px;
}

.order-item {
  padding: 16px 0;
  border-bottom: 1px solid #f0f0f0;
}

.order-item:last-child {
  border-bottom: none;
}

.item-image {
  flex-shrink: 0;
}

.item-info {
  flex: 1;
  padding-right: 10px;
}

.item-status {
  min-width: 600px;
  margin-left: 10px;
  margin-right: 50px;
}

.text-orange {
  color: #ff9800 !important;
}

/* Mobile Styles - 768px and below */
@media (max-width: 768px) {
  .order-container {
    padding: 16px;
    margin: 8px;
    border-radius: 8px;
  }

  /* Hide desktop track button on mobile */
  .desktop-track-btn {
    display: none;
  }

  /* Show mobile track button */
  .mobile-track-btn-wrapper {
    display: block;
    text-align: center;
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid #f0f0f0;
  }

  .mobile-track-btn {
    width: 100%;
    max-width: 300px;
  }

  /* Header responsive layout */
  .header-section {
    flex-direction: column;
    align-items: flex-start !important;
    gap: 16px;
  }

  .header-section .row {
    width: 100%;
  }

  .order-info {
    order: 2;
  }

  /* Order items responsive layout */
  .order-item {
    flex-direction: column;
    align-items: flex-start !important;
    gap: 16px;
  }

  .item-image {
    align-self: center;
    margin-right: 0 !important;
  }

  .item-info {
    width: 100%;
    padding-right: 0;
    text-align: center;
  }

  .item-details {
    justify-content: center;
    flex-wrap: wrap;
    gap: 8px;
  }

  .item-status {
    width: 100%;
    min-width: unset;
    margin-left: 0;
    margin-right: 0;
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }

  /* Footer responsive layout */
  .footer-section {
    flex-direction: column;
    align-items: flex-start !important;
    gap: 16px;
  }

  .footer-left {
    flex-direction: column;
    align-items: flex-start !important;
    gap: 8px;
    width: 100%;
  }

  .payment-text {
    margin-left: 0 !important;
  }

  .total-amount {
    align-self: center;
    font-size: 1.5rem !important;
  }
}

/* Tablet Styles - 769px to 1024px */
@media (min-width: 769px) and (max-width: 1024px) {
  .order-container {
    padding: 20px;
    margin: 12px;
  }

  .item-status {
    min-width: 400px;
  }

  .track-btn {
    padding: 6px 20px;
  }
}

/* Small Mobile Styles - 480px and below */
@media (max-width: 480px) {
  .order-container {
    padding: 12px;
    margin: 4px;
  }

  .item-image q-img {
    width: 80px !important;
    height: 80px !important;
  }

  .text-h6 {
    font-size: 1.1rem !important;
  }

  .text-subtitle1 {
    font-size: 0.95rem !important;
  }

  .track-btn {
    padding: 8px 16px;
    font-size: 0.85rem;
  }

  .cancel-text {
    font-size: 0.8rem;
  }

  .payment-text {
    font-size: 0.75rem;
  }

  .total-amount {
    font-size: 1.3rem !important;
  }
}

/* Large Screen Styles - 1200px and above */
@media (min-width: 1200px) {
  .order-container {
    padding: 32px;
  }
}
</style>
