# 🎨 Visual Feature Guide

## 🔐 Authentication Flow

```
┌─────────────────────────────────────┐
│         User Not Logged In          │
└──────────────────┬──────────────────┘
                   │
                   ▼
        ┌──────────────────────┐
        │   / (Home Page)      │
        │   Redirects to /login│
        └──────────────────────┘
                   │
                   ▼
        ┌──────────────────────────────┐
        │     Login Page (/login)      │
        │  • Email input               │
        │  • Password input            │
        │  • Submit button             │
        └──────────────────┬───────────┘
                           │
                ┌──────────┴──────────┐
                ▼                     ▼
      ✅ Valid Credentials   ❌ Invalid Credentials
                │                     │
                ▼                     ▼
      Store in localStorage   Error Message
                │                     │
                ▼                     ▼
      Set User in Context    Stay on /login
                │                     │
                ▼                     ▼
      Redirect to /products  ← ← ← ← ┘
```

---

## 🛣️ Navigation Flow

```
After Authentication
│
├─ Manager (MANAGER role)
│  │
│  ├─ Header Navigation
│  │  ├─ Dashboard ⭐
│  │  ├─ Products
│  │  ├─ Theme Toggle
│  │  └─ Logout
│  │
│  ├─ Dashboard (/dashboard)
│  │  ├─ Statistics Cards
│  │  └─ Top Products Table
│  │
│  └─ Products (/products)
│     ├─ Search Bar
│     ├─ Category Filter
│     ├─ Add Product Button ⭐
│     ├─ Products Table
│     └─ Edit/Delete Actions ⭐
│
└─ Store Keeper (STORE_KEEPER role)
   │
   ├─ Header Navigation
   │  ├─ Products Only (No Dashboard!)
   │  ├─ Theme Toggle
   │  └─ Logout
   │
   ├─ Products (/products)
   │  ├─ Search Bar
   │  ├─ Category Filter
   │  ├─ Add Product Button ⭐
   │  ├─ Products Table
   │  └─ Edit/Delete Actions ⭐
   │
   └─ Try to access /dashboard
      └─ Redirected to /unauthorized ❌
```

---

## 🎯 Role-Based Access Matrix

```
                    MANAGER    STORE_KEEPER
┌─────────────────────────────────────────┐
│ Login              ✅         ✅         │
│ View Products      ✅         ✅         │
│ Add Products       ✅         ✅         │
│ Edit Products      ✅         ✅         │
│ Delete Products    ✅         ✅         │
├─────────────────────────────────────────┤
│ Access Dashboard   ✅         ❌         │
│ See Dashboard Menu ✅         ❌         │
│ View Statistics    ✅         ❌         │
│ View Inventory     ✅         ❌         │
│ Top Products View  ✅         ❌         │
├─────────────────────────────────────────┤
│ Toggle Theme       ✅         ✅         │
│ Logout             ✅         ✅         │
└─────────────────────────────────────────┘
```

---

## 🎨 Dashboard Layout (Manager Only)

```
╔═══════════════════════════════════════════════════════════╗
║                    HEADER / NAVIGATION                    ║
║  Logo  │ Dashboard │ Products │ Theme │ User │ Logout    ║
╚═══════════════════════════════════════════════════════════╝

╔═══════════════════════════════════════════════════════════╗
║              WELCOME & DESCRIPTION                        ║
║  Welcome back, John Manager!                             ║
║  Here's an overview of your commodities inventory.       ║
╚═══════════════════════════════════════════════════════════╝

┌─────────────────┬─────────────────┬─────────────────┬─────────────────┐
│ Total Products  │ Inventory Value │ Low Stock Items │ Categories      │
│      5          │   $105,887.50   │       1         │       3         │
└─────────────────┴─────────────────┴─────────────────┴─────────────────┘

╔═══════════════════════════════════════════════════════════╗
║            TOP 5 PRODUCTS BY QUANTITY                     ║
╟──────────────┬────────────┬──────────┬────────┬───────────╢
║ Name         │ Category   │ Quantity │ Price  │ Total Val │
╟──────────────┼────────────┼──────────┼────────┼───────────╢
║ Rice         │ Grain      │ 1,500    │ $18.75 │ $28,125   ║
║ Wheat        │ Grain      │ 1,000    │ $25.50 │ $25,500   ║
║ Corn         │ Grain      │ 800      │ $15.00 │ $12,000   ║
║ Barley       │ Grain      │ 600      │ $22.00 │ $13,200   ║
║ Soybean      │ Legumes    │ 500      │ $35.25 │ $17,625   ║
╚──────────────┴────────────┴──────────┴────────┴───────────╝
```

---

## 📦 Products Page Layout

```
╔═══════════════════════════════════════════════════════════╗
║                    HEADER / NAVIGATION                    ║
║  Logo  │ Dashboard │ Products │ Theme │ User │ Logout    ║
╚═══════════════════════════════════════════════════════════╝

╔═══════════════════════════════════════════════════════════╗
║              PRODUCTS MANAGEMENT                          ║
║  Products Management                    [+ Add Product]   ║
║  Manage your commodity inventory                          ║
╚═══════════════════════════════════════════════════════════╝

┌─────────────────────────────────────────────────────────┐
│ Search                          Filter by Category      │
│ [Search products......]         [All Categories ▼]      │
└─────────────────────────────────────────────────────────┘

╔══════════════════════════════════════════════════════════╗
║                 ALL PRODUCTS (5)                          ║
╟────────────┬────────────┬────────┬──────────┬────────────╢
║ Name       │ Category   │ Price  │ Quantity │ Actions    ║
╟────────────┼────────────┼────────┼──────────┼────────────╢
║ Wheat      │ Grain      │ $25.50 │ 1000     │ Edit Delete║
║ Rice       │ Grain      │ $18.75 │ 1500 ✓   │ Edit Delete║
║ Corn       │ Grain      │ $15.00 │ 800      │ Edit Delete║
║ Soybean    │ Legumes    │ $35.25 │ 500 ⚠️   │ Edit Delete║
║ Barley     │ Grain      │ $22.00 │ 600      │ Edit Delete║
╚────────────┴────────────┴────────┴──────────┴────────────╝

Legend: ✓ Good Stock | ⚠️ Low Stock (< 100 units)
```

---

## 📝 Product Form Layout

```
╔═══════════════════════════════════════════════════════════╗
║                  ADD NEW PRODUCT                          ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  Product Name *                                           ║
║  ┌─────────────────────────────────────────────────────┐ ║
║  │ [                                                 ] │ ║
║  └─────────────────────────────────────────────────────┘ ║
║                                                           ║
║  Category *                  Price (per unit) *           ║
║  ┌───────────────────────┐  ┌───────────────────────┐    ║
║  │ [Select Category ▼ ] │  │ [                   ] │    ║
║  └───────────────────────┘  └───────────────────────┘    ║
║                                                           ║
║  Quantity Available *                                     ║
║  ┌─────────────────────────────────────────────────────┐ ║
║  │ [                                                 ] │ ║
║  └─────────────────────────────────────────────────────┘ ║
║                                                           ║
║  Description *                                            ║
║  ┌─────────────────────────────────────────────────────┐ ║
║  │                                                     │ ║
║  │ [Text area with multiple lines]                   │ ║
║  │                                                     │ ║
║  └─────────────────────────────────────────────────────┘ ║
║                                                           ║
║  ┌─────────────────────────────────────────────────────┐ ║
║  │          [Add Product]           [Cancel]          │ ║
║  └─────────────────────────────────────────────────────┘ ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
```

---

## 🌙 Theme Switching

```
Light Mode                          Dark Mode
─────────────                       ───────────

White Background                    Dark Gray Background
████████████████████               ░░░░░░░░░░░░░░░░░░░░
████████████████████               ░░░░░░░░░░░░░░░░░░░░
Dark Text                           Light Text
████████████████████               ░░░░░░░░░░░░░░░░░░░░
████████████████████               ░░░░░░░░░░░░░░░░░░░░

Blue Buttons                        Blue Buttons (dimmer)
████████████████████               ░░░░░░░░░░░░░░░░░░░░

Smooth Transition: 300ms            Applies to all pages
```

---

## 🔒 Protected Route Flow

```
┌─────────────────────────────┐
│   User Tries to Access      │
│   Protected Route (e.g. /)  │
└────────────┬────────────────┘
             │
             ▼
    ┌────────────────────┐
    │ Check if Logged In │
    └────┬───────────┬───┘
         │           │
    YES  │           │  NO
         ▼           ▼
    ┌─────────┐  ┌────────────────┐
    │ Check   │  │ Redirect to    │
    │ Role    │  │ /login         │
    └────┬────┘  └────────────────┘
         │
    ┌────┴────────────┬───────────┐
    │                 │           │
   YES               NO         NO
    │         (Wrong Role)   (Not Logged)
    ▼                │
┌─────────┐         ▼
│ Allow   │     ┌──────────────────┐
│ Access  │     │ Redirect to      │
│ to Page │     │ /unauthorized    │
└─────────┘     └──────────────────┘
```

---

## 📊 Data Flow

```
┌──────────────────────────────────────────┐
│     AuthContext (User State)             │
│  • user: User | null                     │
│  • login: (email, password) => Promise   │
│  • logout: () => void                    │
│  • isLoading: boolean                    │
│  • error: string | null                  │
└──────────────┬───────────────────────────┘
               │
        ┌──────┴───────┐
        │              │
        ▼              ▼
┌──────────────┐ ┌──────────────────┐
│ Login Page   │ │ ProtectedRoute   │
│              │ │ Wrapper          │
└──────────────┘ └──────────────────┘

┌──────────────────────────────────────────┐
│     ThemeContext (Theme State)           │
│  • theme: 'light' | 'dark'               │
│  • toggleTheme: () => void               │
└──────────────┬───────────────────────────┘
               │
        ┌──────┴────────┐
        │               │
        ▼               ▼
┌──────────────┐ ┌──────────────────┐
│ Header Comp. │ │ Global Styles    │
│ (Toggle)     │ │ (Dark Mode Class)│
└──────────────┘ └──────────────────┘

┌──────────────────────────────────────────┐
│     Mock Data (Products State)           │
│  • 5 pre-configured products             │
│  • Add/Edit/Delete operations            │
│  • Search and filter logic               │
└──────────────────────────────────────────┘
```

---

## 🎯 Feature Status

```
✅ = Implemented  |  ⏳ = In Progress  |  ❌ = Not Implemented

CORE FEATURES
├─ ✅ Authentication (Login/Logout)
├─ ✅ Role-Based Access
├─ ✅ Dashboard (Manager Only)
├─ ✅ Products Management
├─ ✅ Add/Edit/Delete Products
├─ ✅ Search & Filter
├─ ✅ Form Validation
├─ ✅ Error Handling
└─ ✅ Session Management

UI/UX FEATURES
├─ ✅ Light/Dark Mode
├─ ✅ Responsive Design
├─ ✅ Theme Persistence
├─ ✅ Smooth Transitions
├─ ✅ Loading States
├─ ✅ Success/Error Notifications
├─ ✅ Mobile Navigation
└─ ✅ Accessibility

FUTURE ENHANCEMENTS
├─ ⏳ GraphQL Integration
├─ ⏳ Real Authentication
├─ ⏳ Database Integration
├─ ⏳ File Uploads
├─ ⏳ Advanced Filtering
├─ ⏳ Pagination
├─ ⏳ Export to CSV
└─ ⏳ Audit Logs
```

---

## 📱 Responsive Breakpoints

```
Mobile             Tablet             Desktop
(375px)            (768px)            (1920px)

┌──────────┐    ┌─────────────────┐    ┌──────────────────────┐
│ Header   │    │ Header          │    │ Header               │
│ Full     │    │ Optimized       │    │ Full                 │
│ Width    │    │ Layout          │    │ Width                │
└──────────┘    └─────────────────┘    └──────────────────────┘

┌──────────┐    ┌─────────────────┐    ┌──────────────────────┐
│ Single   │    │ 2 Columns       │    │ 4 Columns            │
│ Column   │    │ Layout          │    │ Stats Layout         │
│ Layout   │    │                 │    │                      │
└──────────┘    └─────────────────┘    └──────────────────────┘

┌──────────┐    ┌─────────────────┐    ┌──────────────────────┐
│ Touch    │    │ Touch/Mouse     │    │ Mouse                │
│ Friendly │    │ Support         │    │ Optimized            │
│ Buttons  │    │                 │    │                      │
└──────────┘    └─────────────────┘    └──────────────────────┘

Stack   │        Stack ▼              │    Horizontal
Menu    │        Tablets              │    Menu
        │        Size OK              │
```

---

**Visual Guide Complete!** 🎨

For more details, check the [INDEX.md](./INDEX.md) or other documentation files.
