# Commodities Management System - Front-End

A modern commodities management system built with Next.js, TypeScript, and Tailwind CSS. This application features role-based access control, product management, and a comprehensive dashboard for managers.

## 🎯 Features

### ✅ Authentication & Access (5 Points)
- **Login System**: Email and password-based authentication
- **Mock Authentication**: Pre-configured demo accounts
- **Session Management**: Secure session storage with localStorage
- **Role-Based Access Control**: Different access levels for Manager and Store Keeper roles

### ✅ Core UI Features
- **Dashboard (30 Points)**: Manager-exclusive dashboard with:
  - Key statistics and metrics
  - Inventory overview
  - Product value calculations
  - Top products by quantity
  
- **View All Products (10 Points)**: 
  - Search functionality
  - Category filtering
  - Product listing with details
  - Accessible to both Manager and Store Keeper roles

- **Add/Edit Products (15 Points)**: 
  - Form-based product management
  - Validation and error handling
  - Real-time inventory updates
  - Both roles can add/edit products

### ✅ UI Enhancements
- **Light/Dark Mode (15 Points)**:
  - Theme toggle in header
  - Persistent theme preference
  - System preference detection
  - Smooth transitions

- **Role-Based UI Restrictions (Bonus: 25 Points)**:
  - Dynamic menu visibility based on roles
  - Protected routes with authorization checks
  - Conditional action buttons
  - Unauthorized access handling

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Custom CSS
- **State Management**: React Context API, Zustand-ready
- **Authentication**: Custom Auth Context
- **Theme**: Custom Theme Context
- **Icons**: Emoji-based UI

## 📋 Role-Based Access Matrix

| Feature | Manager | Store Keeper |
|---------|---------|--------------|
| Login | ✅ | ✅ |
| Dashboard | ✅ | ❌ |
| View Products | ✅ | ✅ |
| Add/Edit Products | ✅ | ✅ |
| Delete Products | ✅ | ✅ |
| Light/Dark Mode | ✅ | ✅ |

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Demo Credentials

### Manager Account
- **Email**: manager@commodities.com
- **Password**: password123
- **Access**: Dashboard, Products Management, Full Features

### Store Keeper Account
- **Email**: keeper@commodities.com
- **Password**: password123
- **Access**: Products Management Only

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Home page (redirect)
│   ├── login/
│   │   └── page.tsx            # Login page
│   ├── dashboard/
│   │   └── page.tsx            # Manager dashboard
│   ├── products/
│   │   └── page.tsx            # Products management
│   ├── unauthorized/
│   │   └── page.tsx            # Unauthorized access page
│   └── globals.css             # Global styles
├── components/
│   ├── Header.tsx              # Navigation header with theme toggle
│   ├── ProtectedRoute.tsx       # Route protection wrapper
│   └── ProductForm.tsx         # Product form component
├── contexts/
│   ├── AuthContext.tsx         # Authentication context
│   └── ThemeContext.tsx        # Theme context
├── data/
│   └── mockProducts.ts         # Sample product data
└── utils/
    └── permissions.ts          # Permission utilities
```

## 🔐 Authentication Flow

1. User lands on home page → Redirects to `/login`
2. User enters credentials
3. System validates against mock users
4. Session stored in localStorage
5. Redirect to `/products`
6. Subsequent page loads check localStorage for session

## 🛡️ Route Protection

- **ProtectedRoute Component**: Wraps pages requiring authentication
- **Role Validation**: Checks user role against required permissions
- **Automatic Redirects**: Redirects unauthorized access to `/unauthorized`
- **Loading State**: Shows loading spinner during auth checks

## 🎨 Theme System

- **Automatic Theme Detection**: Checks system preference on first load
- **Manual Toggle**: Users can switch themes via header button
- **Persistence**: Theme preference saved in localStorage
- **Smooth Transitions**: CSS transitions for theme changes
- **Dark Mode Support**: Full Tailwind CSS dark mode implementation

## 📊 Sample Data

The application includes 5 pre-configured commodities:
- **Wheat** - Grain category
- **Rice** - Grain category
- **Corn** - Grain category
- **Soybean** - Legumes category
- **Barley** - Grain category

Each product includes:
- Product name and description
- Category classification
- Price per unit
- Available quantity
- Creation and update timestamps

## 🎯 Implemented Points

- ✅ Login (5 Points)
- ✅ Dashboard (30 Points)
- ✅ View All Products (10 Points)
- ✅ Add/Edit Products (15 Points)
- ✅ Light/Dark Mode (15 Points)
- ✅ Role-Based Menu Restrictions (Bonus: 25 Points)
- ✅ Route Guards & Authorization
- ✅ Sample Data & Mock API

**Total Points: 95+ Points**

## 🚀 Future Enhancements

- [ ] GraphQL integration with Apollo Client
- [ ] Backend API integration (NestJS/Prisma)
- [ ] Real authentication with JWT tokens
- [ ] Product image uploads
- [ ] Advanced filtering and sorting
- [ ] Pagination for large datasets
- [ ] Export functionality (CSV, PDF)
- [ ] Audit logs and history tracking
- [ ] Mobile-responsive optimizations
- [ ] Unit and integration tests

## 📱 Responsive Design

- Mobile-first approach
- Tailwind CSS responsive utilities
- Mobile menu for small screens
- Touch-friendly buttons and controls

## 🔧 Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Linting
npm run lint
```

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built as a take-home challenge for the Slooze Commodities Management System.

---

**Ready to manage your commodities with ease!** 🚀📦
