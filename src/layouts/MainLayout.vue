<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <q-layout view="hHh Lpr fff">
    <q-header elevated class="bg-white text-dark" style="height: 90px">
      <q-toolbar class="full-height items-center" style="min-height: 90px; height: 90px">
        <q-toolbar-title class="flex items-center justify-start">
          <img src="/freshLogo.png" alt="Fresh Kale Logo" class="logo-img" />
        </q-toolbar-title>

        <!-- Desktop Navigation Links -->
        <div class="desktop-nav">
          <q-btn flat no-caps label="Home" to="/" />
          <div
            class="dropdown-container"
            @mouseenter="showDropdown = true"
            @mouseleave="hideDropdown"
          >
            <q-btn flat no-caps label="Shop" icon-right="keyboard_arrow_down" />

            <q-menu
              v-model="showDropdown"
              anchor="bottom left"
              self="top left"
              :offset="[0, 5]"
              @mouseenter="keepDropdown = true"
              @mouseleave="hideDropdown"
            >
              <q-list style="min-width: 200px">
                <q-item clickable @click="navigateAndClose('/shop/fruits')">
                  <q-item-section>Fruits</q-item-section>
                </q-item>
                <q-item clickable @click="navigateAndClose('/shop/vegetables')">
                  <q-item-section>Vegetables</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </div>
          <q-btn flat no-caps label="Track Order" to="orders" />
          <q-btn flat no-caps label="About Us" to="/about" />
          <q-btn flat no-caps label="Contact Us" to="/contact" />
        </div>

        <!-- Desktop Icons -->
        <div class="desktop-icons">
          <q-btn flat round outline color="black" icon="search" />

          <q-btn flat round outline color="black" icon="favorite">
            <q-badge color="green" floating label="0" />
          </q-btn>

          <q-btn flat round outline color="black" icon="person">
            <q-badge color="green" floating label="0" />
          </q-btn>

          <q-btn flat round outline color="black" icon="shopping_cart">
            <q-badge color="green" floating label="0" />
          </q-btn>
        </div>

        <!-- Mobile Icons (visible on mobile) -->
        <div class="mobile-icons">
          <q-btn flat round outline color="black" icon="search" size="sm" />
          <q-btn flat round outline color="black" icon="shopping_cart" size="sm">
            <q-badge color="green" floating label="0" />
          </q-btn>
          <q-btn
            flat
            round
            outline
            color="black"
            icon="menu"
            size="sm"
            @click="mobileMenuOpen = true"
          />
        </div>
      </q-toolbar>
    </q-header>

    <!-- Mobile Drawer Menu -->
    <q-drawer v-model="mobileMenuOpen" side="right" overlay behavior="mobile" class="mobile-drawer">
      <q-list>
        <q-item-label header class="text-weight-bold">Navigation</q-item-label>

        <q-item clickable @click="navigateAndCloseMobile('/')">
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>
          <q-item-section>Home</q-item-section>
        </q-item>

        <q-expansion-item expand-separator icon="store" label="Shop" class="shop-expansion">
          <q-item clickable @click="navigateAndCloseMobile('/shop/fruits')" class="sub-item">
            <q-item-section avatar>
              <q-icon name="apple" />
            </q-item-section>
            <q-item-section>Fruits</q-item-section>
          </q-item>
          <q-item clickable @click="navigateAndCloseMobile('/shop/vegetables')" class="sub-item">
            <q-item-section avatar>
              <q-icon name="eco" />
            </q-item-section>
            <q-item-section>Vegetables</q-item-section>
          </q-item>
        </q-expansion-item>

        <q-item clickable @click="navigateAndCloseMobile('/orders')">
          <q-item-section avatar>
            <q-icon name="local_shipping" />
          </q-item-section>
          <q-item-section>Track Order</q-item-section>
        </q-item>

        <q-item clickable @click="navigateAndCloseMobile('/about')">
          <q-item-section avatar>
            <q-icon name="info" />
          </q-item-section>
          <q-item-section>About Us</q-item-section>
        </q-item>

        <q-item clickable @click="navigateAndCloseMobile('/contact')">
          <q-item-section avatar>
            <q-icon name="contact_mail" />
          </q-item-section>
          <q-item-section>Contact Us</q-item-section>
        </q-item>

        <q-separator class="q-my-md" />

        <q-item-label header class="text-weight-bold">Account</q-item-label>

        <q-item clickable>
          <q-item-section avatar>
            <q-icon name="favorite" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Wishlist</q-item-label>
            <q-item-label caption>0 items</q-item-label>
          </q-item-section>
        </q-item>

        <q-item clickable>
          <q-item-section avatar>
            <q-icon name="person" />
          </q-item-section>
          <q-item-section>Profile</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <!-- This is where pages get injected -->
      <router-view />
    </q-page-container>

    <!-- Footer -->
    <q-footer class="text-grey-8" style="background-color: #e4f1e6; padding: 40px 20px">
      <div style="max-width: 1200px; margin: 0 auto; padding: 0 20px">
        <div class="row q-col-gutter-lg">
          <!-- About Us Section -->
          <div class="col-12 col-md-3">
            <h6 class="text-green-7 text-weight-bold q-mb-md">ABOUT US</h6>
            <p class="text-body2 line-height-md">
              Fresh Katale is an online store where you can order daily fruits, vegetables, spices
              and herbs, grains and flour, animal products, bread and pastries, dairy products,
              seafood, and many more.
            </p>
          </div>

          <!-- Shop Section -->
          <div class="col-12 col-md-2">
            <h6 class="text-green-7 text-weight-bold q-mb-md">SHOP</h6>
            <div class="column q-gutter-sm">
              <a href="#" class="text-grey-7 text-body2" style="text-decoration: none">Fruits</a>
              <a href="#" class="text-grey-7 text-body2" style="text-decoration: none"
                >Vegetables</a
              >
              <a href="#" class="text-grey-7 text-body2" style="text-decoration: none"
                >Privacy Policy</a
              >
              <a href="#" class="text-grey-7 text-body2" style="text-decoration: none"
                >Refund and Returns Policy</a
              >
            </div>
          </div>

          <!-- Information Section -->
          <div class="col-12 col-md-2">
            <h6 class="text-green-7 text-weight-bold q-mb-md">INFORMATION</h6>
            <div class="column q-gutter-sm">
              <a href="#" class="text-grey-7 text-body2" style="text-decoration: none"
                >My Account</a
              >
              <a href="#" class="text-grey-7 text-body2" style="text-decoration: none">Orders</a>
              <a href="#" class="text-grey-7 text-body2" style="text-decoration: none"
                >Lost password</a
              >
            </div>
          </div>

          <!-- Contact Us Section -->
          <div class="col-12 col-md-3">
            <h6 class="text-green-7 text-weight-bold q-mb-md">CONTACT US</h6>
            <div class="column q-gutter-sm">
              <div class="row items-center q-gutter-xs">
                <q-icon name="phone" size="xs" class="text-grey-6" />
                <span class="text-body2">+256 7</span>
              </div>
              <div class="row items-center q-gutter-xs">
                <q-icon name="chat" size="xs" class="text-grey-6" />
                <span class="text-body2">+256 7</span>
              </div>
              <div class="row items-center q-gutter-xs">
                <q-icon name="email" size="xs" class="text-grey-6" />
                <span class="text-body2">info@freshkatale.com</span>
              </div>
              <div class="row items-center q-gutter-xs">
                <q-icon name="place" size="xs" class="text-grey-6" />
                <span class="text-body2">Nakasero Market</span>
              </div>
              <div class="row items-center q-gutter-xs">
                <q-icon name="schedule" size="xs" class="text-grey-6" />
                <span class="text-body2">Opening Hours: 08:30am - 05:00pm</span>
              </div>
            </div>
          </div>

          <!-- Newsletter Section - Reduced from col-md-3 to col-md-2 -->
          <div class="col-12 col-md-2">
            <h6 class="text-green-7 text-weight-bold q-mb-md">NEWS LETTER</h6>
            <div class="column q-gutter-md">
              <q-input
                v-model="email"
                placeholder="Your email address"
                dense
                borderless
                input-style="color: #666; text-align: center;"
                style="border-radius: 5px; padding: 5px 10px; background: #f8f6f0"
              />

              <q-btn
                class="bg-green-7 text-white"
                label="Sign up"
                no-caps
                style="border-radius: 20px; padding: 8px 24px; max-width: 110px"
              />
            </div>
          </div>
        </div>

        <!-- Copyright Section -->
        <q-separator class="q-my-lg" color="grey-4" />
        <div class="row items-center justify-center">
          <div class="text-body2 text-grey-6">
            Copyright &copy; 2025 | Fresh Katale | All rights reserved.
          </div>
        </div>
      </div>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const showDropdown = ref(false)
const keepDropdown = ref(false)
const mobileMenuOpen = ref(false)

const hideDropdown = () => {
  setTimeout(() => {
    if (!keepDropdown.value) {
      showDropdown.value = false
    }
    keepDropdown.value = false
  }, 100) // Small delay to allow mouse to move between elements
}

const navigateAndClose = (path) => {
  router.push(path)
  showDropdown.value = false
  keepDropdown.value = false
}

const navigateAndCloseMobile = (path) => {
  router.push(path)
  mobileMenuOpen.value = false
}
</script>

<style scoped>
.dropdown-container {
  position: relative;
  display: inline-block;
}

/* Logo responsive sizing */
.logo-img {
  width: 160px;
  height: 60px;
  max-width: 100%;
  height: auto;
}

/* Desktop navigation - hidden on mobile */
.desktop-nav {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-right: 60px !important;
}

.desktop-icons {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-right: 60px !important;
}

/* Mobile icons - hidden on desktop */
.mobile-icons {
  display: none;
  align-items: center;
  gap: 8px;
}

/* Mobile drawer styling */
.mobile-drawer {
  width: 280px;
}

.sub-item {
  padding-left: 32px;
}

.shop-expansion :deep(.q-item) {
  padding-left: 16px;
}

/* Responsive breakpoints */
@media (min-width: 1025px) {
  .logo-img {
    margin-left: 60px !important;
  }
}

@media (max-width: 1024px) {
  .desktop-nav {
    display: none;
  }

  .desktop-icons {
    display: none;
  }

  .mobile-icons {
    display: flex;
  }
}

/* Tablet adjustments */
@media (max-width: 768px) {
  .logo-img {
    width: 120px;
    height: 45px;
  }
}

/* Mobile adjustments */
@media (max-width: 480px) {
  .logo-img {
    width: 100px;
    height: 38px;
  }

  .mobile-icons {
    gap: 4px;
  }

  .mobile-icons .q-btn {
    min-width: 40px;
  }
}

/* Very small screens */
@media (max-width: 360px) {
  .logo-img {
    width: 80px;
    height: 30px;
  }

  .mobile-icons .q-btn {
    min-width: 36px;
  }
}

/* Landscape mobile */
@media (max-height: 480px) and (orientation: landscape) {
  .q-header {
    height: 70px !important;
  }

  .q-toolbar {
    min-height: 70px !important;
    height: 70px !important;
  }

  .logo-img {
    height: 35px;
  }
}
</style>
