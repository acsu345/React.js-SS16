import React, { Component } from "react";
import "../style/shoppingcart.css";
import { products } from "./producList.data";

type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  image: string;
};

type CartItem = Product & {
  quantity: number;
};

type State = {
  cart: CartItem[];
  isCartOpen: boolean;
};

export default class App extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      cart: JSON.parse(localStorage.getItem("cart") || "[]"),
      isCartOpen: false,
    };
  }

  saveCart = (cart: CartItem[]) => {
    localStorage.setItem("cart", JSON.stringify(cart));
  };

  addToCart = (product: Product) => {
    this.setState(
      (prevState) => {
        const existingProduct = prevState.cart.find(
          (item) => item.id === product.id
        );
        let updatedCart: CartItem[];
        if (existingProduct) {
          if (existingProduct.quantity >= product.stock) {
            alert("Số lượng sản phẩm trong kho không đủ");
            return { cart: prevState.cart };
          }
          updatedCart = prevState.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          updatedCart = [
            ...prevState.cart,
            { ...product, quantity: 1 },
          ];
        }
        this.saveCart(updatedCart);
        return { cart: updatedCart };
      }
    );
  };

  removeFromCart = (productId: number) => {
    this.setState((prevState) => {
      const updatedCart = prevState.cart.filter(
        (item) => item.id !== productId
      );
      this.saveCart(updatedCart);
      return { cart: updatedCart };
    });
  };

  updateQuantity = (productId: number, delta: number) => {
    this.setState((prevState) => {
      const updatedCart = prevState.cart.map((item) => {
        if (item.id === productId) {
          let newQuantity = item.quantity + delta;
          if (newQuantity <= 0) newQuantity = 1;
          if (newQuantity > item.stock) {
            alert("Số lượng sản phẩm trong kho không đủ");
            newQuantity = item.stock;
          }
          return { ...item, quantity: newQuantity };
        }
        return item;
      });
      this.saveCart(updatedCart);
      return { cart: updatedCart };
    });
  };

  toggleCart = () => {
    this.setState((prevState) => ({
      isCartOpen: !prevState.isCartOpen,
    }));
  };

  render() {
    const { cart, isCartOpen } = this.state;
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    return (
      <div className="app">
        <header>
          <nav>
            <a href="#">Trang chủ</a>
            <a href="#">Danh sách sản phẩm</a>
            <div className="cart-icon" onClick={this.toggleCart}>
              <span>Cart</span>
              <span className="cart-count">{cart.length}</span>
            </div>
          </nav>
        </header>

        <div className="product-list">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.price.toLocaleString()} đ</p>
              <button onClick={() => this.addToCart(product)}>
                Thêm vào giỏ hàng
              </button>
            </div>
          ))}
        </div>

        {isCartOpen && (
          <div className="cart-modal">
            <div className="cart-content">
              <h2>Cart</h2>
              {cart.length === 0 ? (
                <p>Giỏ hàng trống</p>
              ) : (
                <>
                  {cart.map((item) => (
                    <div key={item.id} className="cart-item">
                      <img src={item.image} alt={item.name} />
                      <div>
                        <h3>{item.name}</h3>
                        <p>
                          {item.price.toLocaleString()} đ x {item.quantity}
                        </p>
                        <div>
                          <button
                            onClick={() =>
                              this.updateQuantity(item.id, -1)
                            }
                          >
                            -
                          </button>
                          <button
                            onClick={() =>
                              this.updateQuantity(item.id, 1)
                            }
                          >
                            +
                          </button>
                          <button
                            onClick={() =>
                              this.removeFromCart(item.id)
                            }
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="cart-total">
                    <strong>
                      Tổng tiền: {total.toLocaleString()} đ
                    </strong>
                  </div>
                </>
              )}
              <button onClick={this.toggleCart} className="close">Close</button>
            </div>
          </div>
        )}
      </div>
    );
  }
}
