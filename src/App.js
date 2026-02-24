// import Container from "@mui/material/Container";
import "./App.css";
import MyNavbar1 from "./navbars/MyNavbar1/MyNavbar1";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <MyNavbar1 />
        <div className="heroTextContainer descriptionContainer ">
          <h1>FLAT 50% OFF</h1>
          <h3>Best Products In Cheap Prices </h3>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            <br />
            Illum voluptate officiis delectus quaerat, aliquam quos
            <br />
            aperiam voluptates ipsam illo modi.
          </p>
          <div className="heroImgContainer">
            <img src="./img/banner_img_01.jpg" alt="" />
          </div>
        </div>
      </header>
      {/* -- About us Section -- */}
      <section class="aboutUsSection">
        <h2>Our Services</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
          <br />
          eiusmod Lorem ipsum dolor sit amet.
        </p>
        <div class="servicesContainer">
          <div class="service">
            <i class="fas fa-truck"></i>
            <h4>Delivery Services</h4>
          </div>
          <div class="service">
            <i class="fas fa-exchange-alt"></i>
            <h4>Shipping&Returns</h4>
          </div>
          <div class="service">
            <i class="fas fa-percentage"></i>
            <h4>Promotion</h4>
          </div>
          <div class="service">
            <i class="fas fa-user"></i>
            <h4>24 Hours Service</h4>
          </div>
        </div>
      </section>

      {/* <!-- Our Brands --> */}
      <section class="our-brands-section">
        <h2>Our Brands</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
          <br />
          eiusmod Lorem ipsum dolor sit amet.
        </p>
        <div class="brands-container">
          <img src="./img/brand_01.png" alt="" />
          <img src="./img/brand_02.png" alt="" />
          <img src="./img/brand_03.png" alt="" />
          <img src="./img/brand_04.png" alt="" />
        </div>
      </section>
      {/* <!-- Categories --> */}
      <section class="categories-section">
        <h2>Categories of The Month</h2>
        <p>
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
          <br />
          officia deserunt mollit anim id est laborum.
        </p>

        <div class="categories-container">
          <div class="category-product">
            <img src="./img/category_img_01.jpg" alt="" />
            <h6>Watches</h6>
            <button>Go Shop</button>
          </div>
          <div class="category-product">
            <img src="./img/category_img_02.jpg" alt="" />
            <h6>Shoes</h6>
            <button>Go Shop</button>
          </div>
          <div class="category-product">
            <img src="./img/category_img_03.jpg" alt="" />
            <h6>Accessories</h6>
            <button>Go Shop</button>
          </div>
        </div>
      </section>
      {/* <!-- Featured Product --> */}
      <section class="featured-product-section">
        <h2>Featured Product</h2>
        <p>
          Reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          <br />
          pariatur. Excepteur sint occaecat cupidatat non proident.
        </p>
        <div class="featured-container">
          <div class="featured-product">
            <img src="./img/feature_prod_01.jpg" alt="" />
            <div class="featured-text-part">
              <div class="stars-price-container">
                <div class="stars">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="price">$240:00</p>
              </div>
              <h4>Gym Weight</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur
                <br />
                adipisicing elit. Sunt in culpa qui officia
                <br />
                deserunt.
              </p>
              <p class="review">Reviews (24)</p>
            </div>
          </div>
          <div class="featured-product">
            <img src="./img/feature_prod_02.jpg" alt="" />
            <div class="featured-text-part">
              <div class="stars-price-container">
                <div class="stars">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="price">$240:00</p>
              </div>
              <h4>Gym Weight</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur
                <br />
                adipisicing elit. Sunt in culpa qui officia
                <br />
                deserunt.
              </p>
              <p class="review">Reviews (24)</p>
            </div>
          </div>
          <div class="featured-product">
            <img src="./img/feature_prod_03.jpg" alt="" />
            <div class="featured-text-part">
              <div class="stars-price-container">
                <div class="stars">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="price">$240:00</p>
              </div>
              <h4>Gym Weight</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur
                <br />
                adipisicing elit. Sunt in culpa qui officia
                <br />
                deserunt.
              </p>
              <p class="review">Reviews (24)</p>
            </div>
          </div>
          <div class="featured-product">
            <img src="./img/feature_prod_04.jpg" alt="" />
            <div class="featured-text-part">
              <div class="stars-price-container">
                <div class="stars">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="price">$240:00</p>
              </div>
              <h4>Gym Weight</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur
                <br />
                adipisicing elit. Sunt in culpa qui officia
                <br />
                deserunt.
              </p>
              <p class="review">Reviews (24)</p>
            </div>
          </div>
          <div class="featured-product">
            <img src="./img/feature_prod_05.jpg" alt="" />
            <div class="featured-text-part">
              <div class="stars-price-container">
                <div class="stars">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="price">$240:00</p>
              </div>
              <h4>Gym Weight</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur
                <br />
                adipisicing elit. Sunt in culpa qui officia
                <br />
                deserunt.
              </p>
              <p class="review">Reviews (24)</p>
            </div>
          </div>
          <div class="featured-product">
            <img src="./img/feature_prod_06.jpg" alt="" />
            <div class="featured-text-part">
              <div class="stars-price-container">
                <div class="stars">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="price">$240:00</p>
              </div>
              <h4>Gym Weight</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur
                <br />
                adipisicing elit. Sunt in culpa qui officia
                <br />
                deserunt.
              </p>
              <p class="review">Reviews (24)</p>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Shop Section --> */}
      <section class="shop-section">
        <h2>Shop Now</h2>
        <p>
          Reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          <br />
          pariatur. Excepteur sint occaecat cupidatat non proident.
        </p>
        <div class="shop-products-container">
          <div class="shop-product">
            <img src="./img/shop_01.jpg" alt="" />
            <div class="shop-text-part">
              <h5>Oupidatat non</h5>
              <h4>M/L/X/XL</h4>
              <div class="shop-star-price">
                <div class="shop-star">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="shop-price">$250.00</p>
              </div>
            </div>
          </div>
          <div class="shop-product">
            <img src="./img/shop_02.jpg" alt="" />
            <div class="shop-text-part">
              <h5>Oupidatat non</h5>
              <h4>M/L/X/XL</h4>
              <div class="shop-star-price">
                <div class="shop-star">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="shop-price">$250.00</p>
              </div>
            </div>
          </div>
          <div class="shop-product">
            <img src="./img/shop_03.jpg" alt="" />
            <div class="shop-text-part">
              <h5>Oupidatat non</h5>
              <h4>M/L/X/XL</h4>
              <div class="shop-star-price">
                <div class="shop-star">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="shop-price">$250.00</p>
              </div>
            </div>
          </div>
          <div class="shop-product">
            <img src="./img/shop_04.jpg" alt="" />
            <div class="shop-text-part">
              <h5>Oupidatat non</h5>
              <h4>M/L/X/XL</h4>
              <div class="shop-star-price">
                <div class="shop-star">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="shop-price">$250.00</p>
              </div>
            </div>
          </div>
          <div class="shop-product">
            <img src="./img/shop_05.jpg" alt="" />
            <div class="shop-text-part">
              <h5>Oupidatat non</h5>
              <h4>M/L/X/XL</h4>
              <div class="shop-star-price">
                <div class="shop-star">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="shop-price">$250.00</p>
              </div>
            </div>
          </div>
          <div class="shop-product">
            <img src="./img/shop_06.jpg" alt="" />
            <div class="shop-text-part">
              <h5>Oupidatat non</h5>
              <h4>M/L/X/XL</h4>
              <div class="shop-star-price">
                <div class="shop-star">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="shop-price">$250.00</p>
              </div>
            </div>
          </div>
          <div class="shop-product">
            <img src="./img/shop_07.jpg" alt="" />
            <div class="shop-text-part">
              <h5>Oupidatat non</h5>
              <h4>M/L/X/XL</h4>
              <div class="shop-star-price">
                <div class="shop-star">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="shop-price">$250.00</p>
              </div>
            </div>
          </div>
          <div class="shop-product">
            <img src="./img/shop_08.jpg" alt="" />
            <div class="shop-text-part">
              <h5>Oupidatat non</h5>
              <h4>M/L/X/XL</h4>
              <div class="shop-star-price">
                <div class="shop-star">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="shop-price">$250.00</p>
              </div>
            </div>
          </div>
          <div class="shop-product">
            <img src="./img/shop_09.jpg" alt="" />
            <div class="shop-text-part">
              <h5>Oupidatat non</h5>
              <h4>M/L/X/XL</h4>
              <div class="shop-star-price">
                <div class="shop-star">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="shop-price">$250.00</p>
              </div>
            </div>
          </div>
          <div class="shop-product">
            <img src="./img/shop_01.jpg" alt="" />
            <div class="shop-text-part">
              <h5>Oupidatat non</h5>
              <h4>M/L/X/XL</h4>
              <div class="shop-star-price">
                <div class="shop-star">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="shop-price">$250.00</p>
              </div>
            </div>
          </div>
          <div class="shop-product">
            <img src="./img/shop_02.jpg" alt="" />
            <div class="shop-text-part">
              <h5>Oupidatat non</h5>
              <h4>M/L/X/XL</h4>
              <div class="shop-star-price">
                <div class="shop-star">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="shop-price">$250.00</p>
              </div>
            </div>
          </div>
          <div class="shop-product">
            <img src="./img/shop_03.jpg" alt="" />
            <div class="shop-text-part">
              <h5>Oupidatat non</h5>
              <h4>M/L/X/XL</h4>
              <div class="shop-star-price">
                <div class="shop-star">
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="fas fa-star"></i>
                  <i class="far fa-star"></i>
                  <i class="far fa-star"></i>
                </div>
                <p class="shop-price">$250.00</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Contact us --> */}

      <section class="contact-us-section">
        <h2>Contact us</h2>
        <p>
          Reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          <br />
          pariatur. Excepteur sint occaecat cupidatat non proident.
        </p>
        <div class="contact-us-container">
          <div class="input-fields">
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Enter Your Email" />
            <input type="text" placeholder="Subject" />
          </div>
          <textarea
            name=""
            id=""
            cols="40"
            rows="10"
            placeholder="Your Message"
          ></textarea>
        </div>
        <button>Let's Talk</button>
      </section>
      {/* <!-- footer --> */}
      <footer class="footer-section">
        <div class="footer-container">
          <div class="menu">
            <h2>Zay Shop</h2>
            <div class="menu-items">
              <i class="fab fa-facebook-square"></i>
              <i class="fab fa-instagram-square"></i>
              <i class="fab fa-twitter-square"></i>
              <i class="fab fa-pinterest-square"></i>
            </div>
          </div>
          <div class="menu">
            <h2>Products </h2>
            <div class="menu-items">
              <a href="https://tech-code24.net/">Men's Shoes</a>
              <a href="https://tech-code24.net/">Women's Shoes</a>
              <a href="https://tech-code24.net/">Popular Dress</a>
              <a href="https://tech-code24.net/">Sport Shoes</a>
            </div>
          </div>
          <div class="menu">
            <h2>Further Info</h2>
            <div class="menu-items">
              <a href="https://tech-code24.net/">Home</a>
              <a href="https://tech-code24.net/">About</a>
              <a href="https://tech-code24.net/">Contact</a>
              <a href="https://tech-code24.net/">FAQs</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
