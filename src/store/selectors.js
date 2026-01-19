import {createSelector} from '@reduxjs/toolkit';

export const selectCartItems = (state) => state.cart.items;

export const selectCartItemCount = createSelector(
  [selectCartItems],
  items => items.reduce((total, item) => total + item.quantity, 0),
);

export const selectCartTotal = createSelector([selectCartItems], items =>
  items.reduce((total, item) => total + item.product.price * item.quantity, 0),
);

export const selectWishlistItems = (state) => state.wishlist.items;

export const selectWishlistCount = createSelector(
  [selectWishlistItems],
  items => items.length,
);

