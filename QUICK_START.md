# Quick Start Guide - Commodities Management System

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies
```bash
cd d:\Btech\front-end-challange
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The application will be available at **http://localhost:3000**

### Step 3: Login

Use one of these demo accounts:

**Manager Account (Full Access):**
- Email: `manager@commodities.com`
- Password: `password123`
- Access: Dashboard + Products + All Features

**Store Keeper Account (Limited Access):**
- Email: `keeper@commodities.com`
- Password: `password123`
- Access: Products Only

## 🎯 Key Features to Test

### 1. Authentication
- [ ] Try logging in with invalid credentials
- [ ] Check localStorage after successful login
- [ ] Test logout functionality
- [ ] Verify session persists on page refresh

### 2. Role-Based Access
**As Manager:**
- [ ] Access the Dashboard (statistics, top products)
- [ ] See "Dashboard" link in navigation
- [ ] Add/Edit/Delete products

**As Store Keeper:**
- [ ] Dashboard link should NOT appear
- [ ] View products list
- [ ] Add/Edit/Delete products
- [ ] Try accessing /dashboard directly (should redirect)

### 3. Product Management
- [ ] View all products with search
- [ ] Filter products by category
- [ ] Add a new product
- [ ] Edit an existing product
- [ ] Delete a product
- [ ] See validation errors on form

### 4. Theme Switching
- [ ] Click the moon/sun icon in header
- [ ] Verify theme changes across all pages
- [ ] Refresh page - theme should persist
- [ ] Check both light and dark mode

### 5. UI/UX
- [ ] Test on mobile screen (responsive)
- [ ] Hover effects on buttons
- [ ] Form validation messages
- [ ] Success/error notifications
- [ ] Navigation menu behavior

## 📊 Testing Credentials

### Test Case 1: Manager Dashboard
```
Email: manager@commodities.com
Password: password123
Expected: Access to dashboard and full product management
```

### Test Case 2: Store Keeper Limited Access
```
Email: keeper@commodities.com
Password: password123
Expected: Products only, no dashboard
```

### Test Case 3: Invalid Login
```
Email: test@example.com
Password: wrongpassword
Expected: Error message displayed
```

## 🔧 Useful Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server (after build)
npm start

# Run linting
npm run lint
```

## 📁 Project Structure Overview

```
src/
├── app/                    # Pages and layouts
├── components/             # Reusable React components
├── contexts/              # React Context for state
├── data/                  # Mock data
└── utils/                 # Helper functions
```

## 🔐 Security Notes

- Credentials are hardcoded for demo purposes only
- Do NOT use this authentication in production
- Use proper JWT or OAuth in real applications
- Implement HTTPS for production
- Sanitize all user inputs
- Use proper environment variables

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Kill the process and restart
npm run dev
```

### npm install fails
```bash
# Clear npm cache and retry
npm cache clean --force
npm install
```

### Theme not switching
- Clear browser cache
- Check localStorage is enabled
- Verify JavaScript is enabled

### Product changes not saving on refresh
- This is expected! Data is in-memory only
- For persistence, integrate with a backend API

## 📈 Performance Tips

- Application loads instantly (client-side only)
- No network latency for demo (mock data)
- Optimized CSS with Tailwind
- Code-split pages with Next.js

## 🎨 Customization

### Change Colors
Edit `src/app/globals.css`:
```css
/* Change primary color from blue to any Tailwind color */
.btn-primary {
  @apply bg-purple-600 text-white hover:bg-purple-700;
}
```

### Add New Roles
Edit `src/contexts/AuthContext.tsx`:
```typescript
export interface User {
  id: string;
  email: string;
  role: 'MANAGER' | 'STORE_KEEPER' | 'ADMIN'; // Add new role
  name: string;
}
```

### Add New Products
Edit `src/data/mockProducts.ts`:
```typescript
{
  id: '6',
  name: 'Your Product',
  category: 'Category',
  price: 10.00,
  quantity: 100,
  description: 'Description',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}
```

## 📞 Support

For issues or questions:
1. Check the [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)
2. Review the [README.md](./README.md)
3. Check Next.js documentation: https://nextjs.org/docs

## ✨ What's Next?

- [ ] Deploy to Vercel: `npm install -g vercel && vercel`
- [ ] Connect to a real backend API
- [ ] Add unit tests with Jest
- [ ] Implement real authentication
- [ ] Add more product features
- [ ] Optimize for production

---

**Happy coding!** 🎉
