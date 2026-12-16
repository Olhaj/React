const initialState = {
  products: [
    {
      id: "1",
      name: "Laptop",
      price: 1500,
      image:
        "https://cdn1.technopark.ru/technopark/photos_resized/faq_top_image/1710_1112/1007/1_1007.jpg",
    },
    {
      id: "2",
      name: "Phone",
      price: 800,
      image:
        "https://opis-cdn.tinkoffjournal.ru/mercury/LbHZJjNAoI.11-what-phone.png",
    },
    {
      id: "3",
      name: "Watch",
      price: 300,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwkyzEYVE9f04PTdSPM9e7Z-OHkiSbF7FUJSt8jaonKg&s=10",
    },
    {
      id: "4",
      name: "Table",
      price: 450,
      image:
        "https://s0.rbk.ru/v6_top_pics/media/img/0/81/347405676291810.webp",
    },
  ],
  cart: [],
};

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_TO_CART":
      const existingProduct = state.cart.find(
        (item) => item.id === action.payload.id,
      );

      if (existingProduct) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      } else {
        return {
          ...state,
          cart: [...state.cart, { ...action.payload, quantity: 1 }],
        };
      }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };

    case "UPDATE_CART_QUANTITY":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item,
        ),
      };

    default:
      return state;
  }
};

export default cartReducer;
