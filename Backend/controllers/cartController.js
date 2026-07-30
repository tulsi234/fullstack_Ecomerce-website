import Cart from "../models/cart.js";

// ADD ITEM TO CART
export const addToCart = async (req, res) => {
  try {
    const { userId, productId } = req.body; // 👈 productId use karo

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({
        userId,
        items: [{ productId, quantity: 1 }],
      });
    } else {
      const item = cart.items.find(
        (i) => i.productId.toString() === productId
      );

      if (item) {
        item.quantity += 1;
      } else {
        cart.items.push({ productId, quantity: 1 });
      }
    }

    await cart.save();
    res.json({
      message: "Item added to cart",
      cart
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

//REMOVE ITEMS

export const removeItem = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    // Find cart by userId
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    // Corrected variable name
    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );

    await cart.save();

    res.json({
      message: "Item removed from cart",
      cart
    });
    } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// UPDATE ITEM QUANTITY
export const updateQuantity = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    // Find cart by userId
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    // Find product in cart
    const item = cart.items.find(
      (i) => i.productId.toString() === productId
    );

    if (!item) {
      return res.status(404).json({ message: "Product not found in cart" });
    }

    // Update quantity
    item.quantity = quantity;

    await cart.save();

    res.json({
      message: "Cart item quantity updated",
      cart
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// GET CART BY USER ID
export const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    // Find cart and populate product details
    const cart = await Cart.findOne({ userId }).populate("items.productId");

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};


