# InstaMobileFix

## Current State
The app has Home, Services, BookingPage, MyBookings, Contact, AdminDashboard pages with full booking and admin flows. No pricing page exists.

## Requested Changes (Diff)

### Add
- New `/pricing` page listing repair prices for all major mobile brands
- Organized by: Brand > Model Series > Part/Repair type
- Brands: Apple (iPhone), Samsung (Galaxy A/M/S/F), Oppo (A/F/Reno/Find X), Vivo (Y/V/X), Realme (C/Narzo/GT), Xiaomi/Redmi (Redmi/POCO/Xiaomi), OnePlus (Nord/OnePlus)
- Each entry shows: Market Price (MRP) and InstaMobileFix Price (30% off)
- Filter by brand tabs, searchable by model name or part
- Link to book repair from pricing page
- Add "Pricing" nav link in Layout header and footer

### Modify
- App.tsx: add pricingRoute for /pricing
- Layout.tsx: add Pricing nav link

### Remove
- Nothing removed

## Implementation Plan
1. Create src/frontend/src/pages/Pricing.tsx with complete pricing data for all brands/models/parts
2. Add /pricing route to App.tsx
3. Add Pricing nav link to Layout.tsx
