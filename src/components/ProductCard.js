import React, {memo} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {addToCart} from '../store/cartSlice';
import {toggleWishlist} from '../store/wishlistSlice';
import {selectWishlistItems} from '../store/selectors';
import {Colors} from '../constants/colors';
import Toast from 'react-native-toast-message';

const ProductCardComponent = ({product}) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector(selectWishlistItems);
  const inWishlist = wishlistItems.some(item => item.id === product.id);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    Toast.show({
      type: 'success',
      text1: 'Added to Cart',
      text2: `${product.name} added to cart successfully!`,
      position: 'top',
      visibilityTime: 2000,
    });
  };

  const handleToggleWishlist = () => {
    const wasInWishlist = inWishlist;
    dispatch(toggleWishlist(product));
    
    if (wasInWishlist) {
      Toast.show({
        type: 'info',
        text1: 'Removed from Favorites',
        text2: `${product.name} removed from wishlist`,
        position: 'top',
        visibilityTime: 2000,
      });
    } else {
      Toast.show({
        type: 'success',
        text1: 'Added to Favorites',
        text2: `${product.name} added to wishlist!`,
        position: 'top',
        visibilityTime: 2000,
      });
    }
  };

  const renderStars = (rating = 0) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <View style={styles.ratingContainer}>
        {[...Array(fullStars)].map((_, i) => (
          <Text key={`full-${i}`} style={styles.star}>⭐</Text>
        ))}
        {hasHalfStar && <Text style={styles.star}>✨</Text>}
        {[...Array(emptyStars)].map((_, i) => (
          <Text key={`empty-${i}`} style={styles.star}>☆</Text>
        ))}
        <Text style={styles.ratingText}>({rating.toFixed(1)})</Text>
      </View>
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image 
          source={{uri: product.image}} 
          style={styles.image}
        />
        {product.discountPercentage && product.discountPercentage > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>
              -{Math.round(product.discountPercentage)}%
            </Text>
          </View>
        )}
        <TouchableOpacity
          style={[styles.wishlistButton, inWishlist && styles.wishlistButtonActive]}
          onPress={handleToggleWishlist}
          hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
          <Text style={styles.wishlistIcon}>
            {inWishlist ? '❤️' : '🤍'}
          </Text>
        </TouchableOpacity>
        {product.stock !== undefined && product.stock < 10 && product.stock > 0 && (
          <View style={styles.stockBadge}>
            <Text style={styles.stockText}>Only {product.stock} left</Text>
          </View>
        )}
      </View>
      <View style={styles.content}>
        {product.brand && (
          <Text style={styles.brand} numberOfLines={1}>
            {product.brand}
          </Text>
        )}
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        {product.rating && renderStars(product.rating)}
        <View style={styles.priceContainer}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          {product.originalPrice && (
            <Text style={styles.originalPrice}>
              ${product.originalPrice.toFixed(2)}
            </Text>
          )}
        </View>
        <TouchableOpacity
          style={[
            styles.addButton,
            (!product.inStock || product.stock === 0) && styles.addButtonDisabled,
          ]}
          onPress={handleAddToCart}
          disabled={!product.inStock || product.stock === 0}
          activeOpacity={0.8}>
          <Text style={styles.addButtonText}>
            {!product.inStock || product.stock === 0
              ? 'Out of Stock'
              : 'Add to Cart'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  imageContainer: {
    width: '100%',
    height: 180,
    position: 'relative',
    backgroundColor: Colors.backgroundDark,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  discountBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: Colors.error,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  discountText: {
    color: Colors.textLight,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  wishlistButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: Colors.overlayWhite,
    borderRadius: 24,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wishlistButtonActive: {
    backgroundColor: Colors.overlayRed,
  },
  wishlistIcon: {
    fontSize: 22,
  },
  stockBadge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: Colors.badgeWarning,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  stockText: {
    color: Colors.textLight,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  content: {
    padding: 12,
  },
  brand: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 6,
    lineHeight: 20,
    letterSpacing: -0.2,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  star: {
    fontSize: 11,
    marginRight: 1,
  },
  ratingText: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginLeft: 4,
    fontWeight: '600',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 10,
    gap: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: -0.3,
  },
  originalPrice: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textTertiary,
    textDecorationLine: 'line-through',
  },
  addButton: {
    backgroundColor: Colors.buttonPrimary,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButtonDisabled: {
    backgroundColor: Colors.buttonDisabled,
  },
  addButtonText: {
    color: Colors.textLight,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});

const ProductCard = memo(ProductCardComponent);
ProductCard.displayName = 'ProductCard';

export default ProductCard;

