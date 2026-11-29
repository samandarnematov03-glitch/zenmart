const header = `
<header class="header">
  <div class="container header-main">
    <a class="logo" href="index.html">Zenmart.</a>
    <form class="search">
      <button type="button" class="search-category">All Categories <span>⌄</span></button>
      <input type="search" aria-label="Search products" placeholder="Search products…">
      <button type="submit" class="search-button" aria-label="Search">⌕</button>
    </form>
    <nav class="header-actions" aria-label="Account actions">
      <a href="account.html"><span class="action-icon">♡</span><span><small>Wishlist</small><b>My Items</b></span></a>
      <a href="login.html"><span class="action-icon">♙</span><span><small>Sign In</small><b>Account</b></span></a>
      <a href="cart.html"><span class="action-icon cart-icon">🛒<em>2</em></span><span><small>$200.99</small><b>Total</b></span></a>
    </nav>
  </div>
  <div class="container header-nav">
    <a class="browse" href="shop.html"><b>☰</b> Browse Categories</a>
    <nav aria-label="Primary">
      <a href="index.html">Home</a><a href="shop.html">Shop</a><a href="account.html">Orders</a><a href="about.html">About</a><a href="contact.html">Contact</a>
    </nav>
  </div>
</header>`;

const footer = `
<footer>
  <div class="container footer-top">
    <section><h3>Contact Us</h3><p><b>Monday-Friday: 08am-9pm</b><br>+(1) 123 456 7890</p><p><b>Need help with your order?</b><br>support@zenmart.com</p></section>
    <section><h3>Customer Support</h3><a href="contact.html">Contact Us</a><a href="contact.html">Help Centre</a><a href="contact.html">Returns & Exchanges</a><a href="contact.html">Best Buy Financing</a></section>
    <section><h3>Services</h3><a href="about.html">Geek Squad</a><a href="about.html">In-Home Advisor</a><a href="about.html">Trade-In Program</a><a href="about.html">Electronics Recycling</a></section>
    <section><h3>Follow us</h3><div class="social">f &nbsp; 𝕏 &nbsp; ◎ &nbsp; in</div><h3 class="mobile-title">Mobile Apps</h3><p>iOS App<br>Android App</p></section>
  </div>
  <div class="container footer-bottom"><p>© 2022 Zenmart. All Rights Reserved</p><p>Privacy · Terms · Sitemap</p></div>
</footer>`;

document.body.insertAdjacentHTML("afterbegin", header);
document.body.insertAdjacentHTML("beforeend", footer);
