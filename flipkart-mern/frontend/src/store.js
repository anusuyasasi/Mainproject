// src/store.js
import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { composeWithDevTools } from 'redux-devtools-extension';

// User Reducers
import {
    userReducer,
    profileReducer,
    forgotPasswordReducer,
    allUsersReducer,
    userDetailsReducer
} from './reducers/userReducer';

// Product Reducers
import {
    productsReducer,
    productDetailsReducer,
    newReviewReducer,
    reviewReducer,
    productReviewsReducer,
    newProductReducer,
    productReducer
} from './reducers/productReducer';

// Cart & Wishlist Reducers
import { cartReducer } from './reducers/cartReducer';
import { saveForLaterReducer } from './reducers/saveForLaterReducer';
import { wishlistReducer } from './reducers/wishlistReducer';

// Order Reducers
import {
    newOrderReducer,
    myOrdersReducer,
    allOrdersReducer,
    orderDetailsReducer,
    orderReducer,
    paymentStatusReducer
} from './reducers/orderReducer';

// ======================
// Combine All Reducers
// ======================
const reducer = combineReducers({
    user: userReducer,
    profile: profileReducer,
    forgotPassword: forgotPasswordReducer,
    users: allUsersReducer,
    userDetails: userDetailsReducer,

    products: productsReducer,
    productDetails: productDetailsReducer,
    newReview: newReviewReducer,
    review: reviewReducer,
    reviews: productReviewsReducer,
    newProduct: newProductReducer,
    product: productReducer,

    cart: cartReducer,
    saveForLater: saveForLaterReducer,
    wishlist: wishlistReducer,

    newOrder: newOrderReducer,
    myOrders: myOrdersReducer,
    allOrders: allOrdersReducer,
    orderDetails: orderDetailsReducer,
    order: orderReducer,
    paymentStatus: paymentStatusReducer,
});

// ======================
// Load Initial State from localStorage
// ======================
const initialState = {
    cart: {
        cartItems: localStorage.getItem('cartItems')
            ? JSON.parse(localStorage.getItem('cartItems'))
            : [],
        shippingInfo: localStorage.getItem('shippingInfo')
            ? JSON.parse(localStorage.getItem('shippingInfo'))
            : {},
    },
    saveForLater: {
        saveForLaterItems: localStorage.getItem('saveForLaterItems')
            ? JSON.parse(localStorage.getItem('saveForLaterItems'))
            : [],
    },
    wishlist: {
        wishlistItems: localStorage.getItem('wishlistItems')
            ? JSON.parse(localStorage.getItem('wishlistItems'))
            : [],
    },
};

// ======================
// Middleware
// ======================
const middleware = [thunk];

// ======================
// Create Store
// ======================
const store = createStore(
    reducer,
    initialState,
    composeWithDevTools(applyMiddleware(...middleware))
);

export default store;