# Testing & Validation Guide

## 🧪 Complete Test Scenarios

### Authentication Tests

#### Test 1.1: Valid Manager Login
```
Given: User is on login page
When: User enters "manager@commodities.com" and "password123"
Then: User is redirected to /products page
And: User session is stored in localStorage
And: User info appears in header
```

#### Test 1.2: Valid Store Keeper Login
```
Given: User is on login page
When: User enters "keeper@commodities.com" and "password123"
Then: User is redirected to /products page
And: "Store Keeper" role badge appears in header
And: Dashboard link is NOT visible
```

#### Test 1.3: Invalid Email
```
Given: User is on login page
When: User enters "invalid@example.com" and "password123"
Then: Error message "Invalid email or password" appears
And: User remains on login page
```

#### Test 1.4: Invalid Password
```
Given: User is on login page
When: User enters "manager@commodities.com" and "wrongpass"
Then: Error message appears
And: User is not logged in
```

#### Test 1.5: Empty Fields
```
Given: User is on login page
When: User leaves email/password empty and clicks login
Then: Error message "Please fill in all fields" appears
```

#### Test 1.6: Logout
```
Given: User is logged in
When: User clicks "Logout" button
Then: User is redirected to /login
And: localStorage is cleared
And: User info is removed from header
```

#### Test 1.7: Session Persistence
```
Given: User is logged in
When: User refreshes the page
Then: User remains logged in
And: User data loads from localStorage
```

---

### Role-Based Access Tests

#### Test 2.1: Manager Dashboard Access
```
Given: User is logged in as Manager
When: User navigates to /dashboard
Then: Dashboard page loads successfully
And: Statistics cards display correctly
And: Top products table shows data
```

#### Test 2.2: Store Keeper Dashboard Denial
```
Given: User is logged in as Store Keeper
When: User tries to access /dashboard
Then: User is redirected to /unauthorized
And: 403 error message appears
```

#### Test 2.3: Direct Dashboard URL Access
```
Given: User is logged in as Store Keeper
When: User types "/dashboard" directly in URL
Then: User is redirected to /unauthorized
```

#### Test 2.4: Unauthorized User Access
```
Given: User is NOT logged in
When: User tries to access /dashboard
Then: User is redirected to /login
```

#### Test 2.5: Dashboard Menu Visibility
```
Given: User is logged in as Manager
When: User views navigation menu
Then: "Dashboard" link is visible

Given: User is logged in as Store Keeper
When: User views navigation menu
Then: "Dashboard" link is NOT visible
```

#### Test 2.6: Products Menu Visibility
```
Given: User is logged in (any role)
When: User views navigation menu
Then: "Products" link is visible
```

---

### Product Management Tests

#### Test 3.1: View All Products
```
Given: User is logged in and on /products page
When: Page loads
Then: All 5 mock products display in table
And: Each product shows: name, category, price, quantity, description
And: Total count shows "5"
```

#### Test 3.2: Search Products
```
Given: User is on /products page with all products displayed
When: User types "wheat" in search box
Then: Only "Wheat" product displays
And: Count updates to "1"

When: User clears search
Then: All products reappear
```

#### Test 3.3: Filter by Category
```
Given: User is on /products page
When: User selects "Grain" category filter
Then: Only grain products display (Wheat, Rice, Corn, Barley)
And: Count updates accordingly

When: User selects "Legumes"
Then: Only "Soybean" displays
```

#### Test 3.4: Add New Product (Manager)
```
Given: Manager is logged in
When: Manager clicks "+ Add New Product" button
Then: Product form appears

When: Manager fills all fields:
  - Name: "Oats"
  - Category: "Grain"
  - Price: "12.50"
  - Quantity: "500"
  - Description: "Premium oats"
Then: Success message appears
And: New product appears in table
And: Count increases to 6
```

#### Test 3.5: Add Product with Validation
```
Given: Form is open
When: User leaves "Name" field empty and clicks submit
Then: Error "Product name is required" appears

When: User enters negative price "-10"
Then: Error "Price must be greater than 0" appears

When: User leaves description empty
Then: Error "Description is required" appears
```

#### Test 3.6: Edit Product
```
Given: Product table is visible
When: User clicks "Edit" button on a product
Then: Form populates with product data
And: Button changes to "Update Product"

When: User changes quantity to "2000" and clicks update
Then: Success message appears
And: Table updates with new value
And: Form closes
```

#### Test 3.7: Delete Product
```
Given: Product table is visible
When: User clicks "Delete" button
Then: Confirmation dialog appears
And: Text says "Are you sure you want to delete this product?"

When: User clicks "OK"
Then: Product is removed from table
And: Success message appears
And: Count decreases
```

#### Test 3.8: Low Stock Indicator
```
Given: Product table is displayed
When: Product has quantity < 100
Then: Quantity displays in red color

When: Product has quantity >= 100
Then: Quantity displays in green color
```

#### Test 3.9: Store Keeper Product Actions
```
Given: Store Keeper is logged in
When: Store Keeper views products page
Then: Add, Edit, Delete buttons are visible (bonus feature)
```

---

### UI/UX Tests

#### Test 4.1: Light Mode
```
Given: App loads
Then: Light theme is active by default
And: Background is white
And: Text is dark
And: All buttons styled for light mode
```

#### Test 4.2: Dark Mode Toggle
```
Given: App is in light mode
When: User clicks theme toggle button (moon icon)
Then: Dark mode activates
And: Background becomes dark gray
And: Text becomes light
And: All components update properly
```

#### Test 4.3: Dark Mode Toggle Back
```
Given: App is in dark mode
When: User clicks theme toggle button (sun icon)
Then: Light mode activates
And: All styles revert
```

#### Test 4.4: Theme Persistence
```
Given: User switches to dark mode
When: User refreshes page
Then: Dark mode is still active
```

#### Test 4.5: Theme on Multiple Pages
```
Given: User is in dark mode
When: User navigates between pages (login, dashboard, products)
Then: Dark mode is active on all pages
```

#### Test 4.6: Header Display
```
Given: User is logged in
When: User views header
Then: Logo "CommoditiesHub" displays
And: Navigation links show appropriate menu items
And: User name displays
And: Role badge displays with correct role
And: Theme toggle button is visible
And: Logout button is visible
```

#### Test 4.7: Responsive Design
```
Given: App is loaded on mobile (375px width)
When: User views header
Then: Logo and menu are accessible
And: Navigation stacks vertically or collapses
And: All buttons are touch-friendly

Given: App is loaded on tablet (768px width)
When: User views page
Then: Content displays properly
And: Tables show appropriately

Given: App is loaded on desktop (1920px width)
When: User views page
Then: Layout is optimized for wide screen
```

---

### Dashboard Tests (Manager Only)

#### Test 5.1: Dashboard Statistics
```
Given: Manager is on dashboard
When: Dashboard loads
Then: Shows 4 statistics cards:
  - Total Products: 5
  - Inventory Value: $105,887.50
  - Low Stock Items: 1 (Soybean with 500)
  - Categories: 3 (Grain, Legumes)
```

#### Test 5.2: Dashboard Top Products
```
Given: Manager is viewing dashboard
When: Page loads
Then: Top 5 Products table displays
And: Products sorted by quantity (descending)
And: Shows: Name, Category, Quantity, Price, Total Value

Order should be:
1. Rice (1500)
2. Wheat (1000)
3. Corn (800)
4. Barley (600)
5. Soybean (500)
```

#### Test 5.3: Dashboard Calculations
```
Given: Dashboard is displayed
When: Inventory Value is calculated
Then: Total = Sum of (Price × Quantity) for all products
Expected: (25.50×1000) + (18.75×1500) + (15×800) + 
          (35.25×500) + (22×600) = $105,887.50
```

---

### Error Handling Tests

#### Test 6.1: 403 Unauthorized Page
```
Given: User is logged in as Store Keeper
When: User accesses /unauthorized
Then: 403 error page displays
And: Message "Unauthorized Access" shows
And: "Go Back to Products" link available
And: Clicking link takes to /products
```

#### Test 6.2: Form Validation Errors
```
Given: Product form is open
When: User submits without filling required fields
Then: Specific error messages show under each field
```

#### Test 6.3: Deletion Confirmation
```
Given: User attempts to delete product
When: Confirmation dialog appears
Then: User can cancel or confirm
```

---

### Performance Tests

#### Test 7.1: Page Load Time
```
Given: App is accessed
When: Page loads
Then: Initial load completes in < 3 seconds
And: Login page appears instantly
```

#### Test 7.2: Form Responsiveness
```
Given: Product form is open
When: User types in inputs
Then: Inputs respond immediately
And: No lag in typing
```

#### Test 7.3: Table Rendering
```
Given: Products table with 5 items displays
When: Product is added
Then: Table updates instantly
```

---

### Browser Compatibility Tests

#### Test 8.1: Chrome
```
When: App opens in Chrome
Then: All features work correctly
```

#### Test 8.2: Firefox
```
When: App opens in Firefox
Then: All features work correctly
And: Styling matches Chrome
```

#### Test 8.3: Safari
```
When: App opens in Safari
Then: All features work correctly
And: Theme switcher works
```

#### Test 8.4: Edge
```
When: App opens in Edge
Then: All features work correctly
```

---

### Mobile Device Tests

#### Test 9.1: iPhone
```
When: App accessed on iPhone
Then: Mobile layout activates
And: Touch interactions work
And: Header is accessible
```

#### Test 9.2: Android
```
When: App accessed on Android
Then: All features work
And: Form inputs respond properly
```

---

## ✅ Test Summary Checklist

### Authentication
- [ ] Valid login works
- [ ] Invalid credentials rejected
- [ ] Logout functionality works
- [ ] Session persists on refresh
- [ ] Empty fields validation works

### Authorization
- [ ] Manager can access dashboard
- [ ] Store Keeper cannot access dashboard
- [ ] Unauthorized page works
- [ ] Menu items hide/show correctly

### Products
- [ ] View all products works
- [ ] Search functionality works
- [ ] Category filter works
- [ ] Add product works
- [ ] Edit product works
- [ ] Delete product works
- [ ] Validation works
- [ ] Low stock indicator works

### Theme
- [ ] Light mode loads by default
- [ ] Dark mode toggle works
- [ ] Theme persists on refresh
- [ ] Theme applies to all pages

### Responsive
- [ ] Mobile layout works (375px)
- [ ] Tablet layout works (768px)
- [ ] Desktop layout works (1920px)

### Performance
- [ ] Pages load quickly
- [ ] Forms respond smoothly
- [ ] Tables render properly

### Browsers
- [ ] Chrome works
- [ ] Firefox works
- [ ] Safari works
- [ ] Edge works

---

## 🎯 Test Execution Steps

1. **Login Tests**: Run tests 1.1-1.7
2. **Authorization Tests**: Run tests 2.1-2.6
3. **Product Management**: Run tests 3.1-3.9
4. **UI/UX**: Run tests 4.1-4.7
5. **Dashboard**: Run tests 5.1-5.3
6. **Error Handling**: Run tests 6.1-6.3
7. **Performance**: Run tests 7.1-7.3
8. **Browser**: Run tests 8.1-8.4
9. **Mobile**: Run tests 9.1-9.2

---

**All tests passed = Ready for deployment! ✅**
