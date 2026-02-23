# Playwright MCP Visual Tests

This document captures the manual MCP-based visual checks for the main user-facing features.

## Cart Coupon Flow (MCP)

### 1) Open cart page

- `browser_navigate` → `http://localhost:5173/#/cart`
- `browser_snapshot` → Verify page structure renders
- `browser_take_screenshot` → Baseline cart UI

### 2) Apply `WELCOME20` (valid)

- `browser_click` → Coupon chip `WELCOME20`
- `browser_click` → `Apply` button
- `browser_snapshot` → Verify success banner shows `WELCOME20` and success text
- `browser_take_screenshot` → Success state (matches Image #1/#2)
- Verify `Coupon Discount` row appears and value is green

### 3) Remove coupon

- `browser_click` → Remove coupon (X icon)
- `browser_snapshot` → Verify input returns and success banner disappears

### 4) Invalid coupon

- `browser_type` → Coupon input, type `INVALID`
- `browser_click` → `Apply` button
- `browser_snapshot` → Verify error alert shows `Invalid coupon code`
- `browser_take_screenshot` → Error state (matches Image #6)

### 5) `WCM10` (first order only)

- `browser_type` → Coupon input, type `WCM10`
- `browser_click` → `Apply` button
- `browser_snapshot` → Verify success banner (first order default)

If you need the **invalid** WCM10 state, set local storage in DevTools before running step 5:

```js
localStorage.setItem('orderCount', '1');
```

Then refresh the page and apply `WCM10` again; the error banner should show "WCM10 is valid only for first orders".

## Guest Flow (MCP)

### 1) Guest home

- `browser_navigate` → `http://localhost:5173/#/guest`
- `browser_snapshot` → Verify Home layout matches default
- Ensure cart and wishlist badges are hidden

### 2) Guest product sign-in prompt

- `browser_navigate` → `http://localhost:5173/#/product/dell-xps-15?stock=in&guest=1`
- `browser_click` → `Add to Cart`
- `browser_snapshot` → Sign-in prompt toast appears (Image #2)
- `browser_take_screenshot` → Toast visual matches spec
- `browser_click` → `Buy Now`
- `browser_snapshot` → Toast appears again

### 3) Guest cart

- `browser_navigate` → `http://localhost:5173/#/guest-cart`
- `browser_snapshot` → Empty cart UI is visible

## Home Page (MCP)

- `browser_navigate` → `http://localhost:5173/#/`
- `browser_snapshot` → Hero, Featured Products, Promo Slider, Category Grid, Trending, Quick Access all render
- `browser_take_screenshot` → Full page

## Category Page (MCP)

- `browser_navigate` → `http://localhost:5173/#/category/electronics`
- `browser_snapshot` → Category header + product grid render

## Product Detail Page (MCP)

### In stock

- `browser_navigate` → `http://localhost:5173/#/product/dell-xps-15?stock=in`
- `browser_snapshot` → Price, variants, reviews, recently viewed visible

### Out of stock

- `browser_navigate` → `http://localhost:5173/#/product/dell-xps-15?stock=out`
- `browser_snapshot` → Out of stock CTA visible, reviews hidden

## Compare Page (MCP)

- `browser_navigate` → `http://localhost:5173/#/compare`
- `browser_snapshot` → Compare table renders

## Demo Page (MCP)

- `browser_navigate` → `http://localhost:5173/#/demo`
- `browser_snapshot` → Demo widgets render

## Showcase Page (MCP)

- `browser_navigate` → `http://localhost:5173/#/showcase`
- `browser_snapshot` → Showcase sections render

## Sign In Page (MCP)

- `browser_navigate` → `http://localhost:5173/#/signin`
- `browser_snapshot` → Sign in form fields render

## Sign Up Page (MCP)

- `browser_navigate` → `http://localhost:5173/#/signup`
- `browser_snapshot` → Sign up form fields render
