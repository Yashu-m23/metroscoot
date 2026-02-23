# Playwright MCP Visual Tests

This document captures the manual MCP-based visual checks for the cart coupon flow.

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
