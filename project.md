# WIC-STORE Project Summary

## 1. Overview

**WIC-STORE** is a multi‑tenant SaaS platform that allows merchants to create a professional e‑commerce website in under 10 minutes. It targets Tunisian businesses (restaurants, cafés, boutiques, services) with a full‑featured dashboard for managing their online presence.

## 2. Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER / MERCHANT                        │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                   NEXT.JS FRONTEND (Turbopack)                  │
│   - Admin dashboard (store management, design, content)        │
│   - Public storefront (generated from templates)               │
│   - API proxies (/api/* → backend)                            │
│   - Live preview (iframes + postMessage)                      │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                EXPRESS BACKEND (Node.js + Prisma)              │
│   - REST API (auth, stores, products, categories, templates)   │
│   - Business logic (template selection, data injection)        │
│   - File upload (multer for product images)                   │
│   - JWT authentication                                         │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│              MYSQL DATABASE (via Prisma ORM)                   │
│   - Users, AdminStore, Store, Product, StoreCategory,          │
│   - Template, TempStore, Promotion, Employee, etc.            │
└─────────────────────────────────────────────────────────────────┘
```

## 3. Technology Stack

| Layer          | Technology |
|----------------|------------|
| Frontend       | Next.js 15.5.15 (Turbopack), React, TypeScript |
| Styling        | Tailwind CSS, CSS-in-JS (styled-jsx) |
| State/Context | React Context (DesignProvider) |
| Backend        | Express.js, TypeScript, Prisma ORM |
| Database       | MySQL 8 (inside Docker) |
| File Storage   | Local (public/uploads/) with multer |
| Authentication | JWT (jsonwebtoken) |
| Container      | Docker Compose (3 services: frontend, backend, MySQL) |
| Other          | Framer Motion, Lucide Icons, Swiper, PostMessage (iframe) |

## 4. Key Database Models (Prisma)

### Core Models

```prisma
model User {
  id          Int     @id @default(autoincrement())
  email       String  @unique
  password    String
  role        String  @default("USER")
  // ...
  adminstores AdminStore[]
  employees   Employee[]
}

model AdminStore {
  id      Int     @id
  user_id Int
  stores  Store[]
}

model Store {
  id            Int     @id
  name          String
  address       String?
  phone         String?
  ville         String?
  description   String?
  subdomain     String? @unique
  content       Json?   // store-specific content (slogan, hero_image, cover_image, social_links, opening_hours, categories, etc.)
  latitude      Float?
  longitude     Float?
  adminstore_id Int
  categorie_id  Int      // global category (cafe, restaurant, boutique, etc.)
  // relations
  adminstore    AdminStore
  categorie     Categorie
  products      Product[]
  storeCategories StoreCategory[]
  tempstores    TempStore[]
  promotions    Promotion[]
  employees     Employee[]
}

model TempStore {
  id          Int     @id
  store_id    Int
  template_id String  @db.Char(36)
  json_config Json    // the template’s layout (sections, components)
  data_config Json    // the store’s customised content (texts, images, products)
  color_config Json?  // the store’s design settings (colors, typography, spacing, etc.)
  is_active   Boolean @default(false)
  logo        String?
  // relations
  store       Store
  template    Template
}

model Template {
  id            String  @id @default(dbgenerated("(UUID())"))
  name          String
  display_name  String
  description   String?
  category_id   Int
  json_config   Json    // the base layout
  demo_data     Json?   // default demo content
  design        Json?   // default design settings
  is_active     Boolean @default(true)
  // relations
  category      Categorie
  tempstores    TempStore[]
}

model Product {
  id          Int     @id
  name        String
  description String?  @db.Text
  price       Decimal @db.Decimal(10,2)
  stock       Int     @default(0)
  image       String? @db.VarChar(500)  // relative path (e.g., /uploads/products/xxx.png)
  store_id    Int
  category_id Int?    // FK to StoreCategory
  // relations
  store       Store
  category    StoreCategory? @relation(fields: [category_id], references: [id])
}

model StoreCategory {
  id          Int     @id
  name        String
  description String?
  store_id    Int
  // relations
  store       Store
  products    Product[]
}

model Promotion {
  // ... (not fully implemented yet)
}
```

## 5. Frontend Structure (Key Directories)

```
WIC-STORE-FRONTEND/
├── app/
│   ├── (main)/
│   │   └── adminstore/dashboard/mes-stores/[userId]/[storeId]/page.tsx  ← main dashboard
│   ├── api/
│   │   ├── store/[id]/          ← proxies to backend /api/store/*
│   │   ├── product/[storeId]/   ← proxies for products
│   │   ├── upload/              ← file upload endpoint
│   │   └── templates/           ← proxies for template endpoints
│   └── preview/isolated/[templateId]/  ← live preview iframe
├── components/
│   ├── store/
│   │   ├── TopBar, Sidebar, StoreInfoCard, StatsRow, SectionHeader, ActionCardsGrid, PublishBanner
│   │   ├── TemplateModal/         → select template
│   │   ├── ProductsModal/          → list, add, edit products
│   │   ├── CategoriesModal/        → manage store categories
│   │   ├── StoreSettingsModal/      → edit store info (profile, logo, hours, social, location)
│   │   ├── LiveColorEditor/       → full‑screen color editor (with live preview)
│   │   ├── LiveImageEditor/       → full‑screen image manager (logo, hero, cover)
│   │   ├── LiveTextEditor/        → full‑screen text editor (live update of data_config)
│   │   ├── LayoutModal/           → toggle section visibility (with live preview)
│   │   └── SubdomainModal/        → manage subdomain
│   └── templates/sections/        → all the section components (Hero, Products, Navbar, Footer, etc.)
├── context/
│   └── DesignContext.tsx          → provides design tokens to sections
├── lib/
│   ├── constants.ts               → SECTIONS array (dashboard navigation)
│   ├── template-engine.ts         → replaceVariables() function for {{variables}}
│   └── utils.ts                   → getImageUrl() helper
└── public/uploads/                → uploaded product images
```

## 6. Backend Structure (Key Files)

```
WIC-STORE-BACKEND/
├── src/
│   ├── server.ts                 → Express entry point
│   ├── routes/
│   │   ├── auth.routes.ts        → /api/auth (login, register)
│   │   ├── store.routes.ts       → /api/store (stores, templates, design, layout, settings, categories)
│   │   ├── product.routes.ts     → /api/product (CRUD products)
│   │   └── templates.routes.ts   → /api/templates (list, get by id)
│   ├── controllers/
│   │   ├── store.controller.ts   → store CRUD, template selection, design/layout updates, categories
│   │   ├── product.controller.ts → product CRUD
│   │   └── templates.controller.ts → template listing and retrieval
│   ├── services/
│   │   └── store.service.ts      → helper functions for store updates, subdomain validation
│   ├── middleware/
│   │   ├── auth.middleware.ts    → JWT verification
│   │   └── upload.middleware.ts  → multer configuration
│   └── types/                    → TypeScript types
├── prisma/
│   └── schema.prisma             → database models
└── .env                          → DATABASE_URL, JWT_SECRET, BACKEND_URL
```

## 7. Key Data Flow

### 7.1 Store Creation & Template Assignment
1. Merchant creates a store → `Store` record created with `content` JSON.
2. Merchant selects a template → `TempStore` record created (active).
   - `json_config` = template’s layout
   - `data_config` = template’s demo_data (later merged with store data)
   - `color_config` = template’s design settings
3. Merchant customises design/colors → updates `color_config` in `TempStore`.
4. Merchant customises content/text → updates `data_config` in `TempStore`.
5. Preview uses the active `TempStore` and passes `data_config` + `json_config` to the iframe.

### 7.2 Product Injection
- When fetching `tempstore` (GET `/api/store/:id/tempstore`), the backend **injects** the store’s products (with categories) into `data_config` under the keys:
  - `products.items`
  - `featured_products`
  - `coffees`
- The frontend components use these keys to display products.
- The `replaceVariables()` function replaces `{{products.items}}`, `{{featured_products}}`, etc., with the actual product arrays.

### 7.3 Category Management
- Categories are store‑specific, stored in `StoreCategory` table.
- CRUD via `/api/store/:storeId/categories` (Next.js proxy → backend `/api/stores/:storeId/categories`).
- Used in product creation and display.

### 7.4 Image Upload
- Products: image uploaded via `/api/upload` → stored in `public/uploads/products/`.
- Logo / hero / cover images: uploaded via the same endpoint, saved in `public/uploads/`.

## 8. Important API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/store/:id` | Get store details (content, color_config, etc.) |
| GET | `/api/store/:id/tempstore` | Get active template with injected data_config |
| PUT | `/api/store/:id/settings` | Update store settings (profile, logo, hours, social, location) |
| PUT | `/api/store/:id/design` | Update design settings (colors, typography, spacing) |
| PUT | `/api/store/:id/layout` | Update section visibility |
| PUT | `/api/store/:id/data-config` | Update arbitrary text fields in data_config |
| POST | `/api/templates/select/:id` | Apply a template to a store |
| GET | `/api/store/:storeId/categories` | Get store categories |
| POST | `/api/store/:storeId/categories` | Create a category |
| PUT | `/api/store/:storeId/categories/:categoryId` | Update a category |
| DELETE | `/api/store/:storeId/categories/:categoryId` | Delete a category |
| GET | `/api/product/:storeId/products` | List store products (with categories) |
| POST | `/api/product/add` (Next.js proxy) | Create a product (form‑data, includes image) |
| PUT | `/api/product/:storeId/products/:productId` | Update a product |
| DELETE | `/api/product/:storeId/products/:productId` | Delete a product |

## 9. Design & Customisation

### 9.1 Design Tokens (DesignContext)
- `colors`: primary, secondary, background, text, textLight, border, accent
- `typography`: headingFont, bodyFont, baseFontSize, headingWeights
- `spacing`: containerMaxWidth, sectionPaddingTop, sectionPaddingBottom, gutter
- `effects`: boxShadow, transition, borderRadius
- `buttons`: primary, secondary, outline (each with padding, textColor, backgroundColor, borderColor, borderRadius)
- Each section can also have `componentDesignMap` for fine‑grained overrides (e.g., `HeroParapharma.primaryButtonStyle`).

### 9.2 Live Preview
- Uses iframe with `postMessage` communication.
- Messages: `UPDATE_DESIGN`, `UPDATE_LAYOUT`, `UPDATE_DATA`, `HIGHLIGHT_SECTION`, `HIGHLIGHT_ELEMENT`.
- Preview page (`/preview/isolated/[templateId]`) listens for these messages and re‑renders accordingly.

### 9.3 Highlighting
- In `LiveTextEditor`, focusing on a text input sends `HIGHLIGHT_SECTION` with the section name.
- Preview applies a red outline + yellow background to the corresponding section (via `data-section-type` attribute).

## 10. Current Status (as of last session)

### ✅ Implemented Features
- Store creation and management (basic info, address, phone, ville, latitude/longitude).
- Template selection and application (create `TempStore` row).
- Design customisation (live color editor with preview).
- Layout management (toggle sections on/off).
- Text content editing (live text editor for all text fields in `data_config`).
- Image management (logo, hero, cover images with upload).
- Social links management (toggle platforms, enter URLs).
- Opening hours management (toggle open/closed, time pickers).
- Category management (CRUD per store).
- Product management (CRUD with images, categories, descriptions).
- Products injected into all templates (Vertrin, Parapharmacie, Coffee, Restaurant).
- Image URLs served via `getImageUrl()` helper (prefix with backend URL).
- Subdomain management (set/check availability).
- Live preview highlighting in text editor.

### 🐛 Known Issues / Recent Fixes
- **Product image not displayed**: fixed by adding `getImageUrl()` to all product components.
- **Category not saved in product**: fixed by adding `category_id` field and relation in Prisma, and updating the controller.
- **Opening hours not saved in `data_config`**: fixed by adding `opening_hours` injection in `updateStoreSettings`.
- **Social links not showing in preview**: fixed by ensuring `social_links` is saved to `data_config`.
- **Template JSON conflicts**: resolved by adding `storeCategories` relation in `Store` model.

### 📋 Pending / Future Work
- **Order management** (not started).
- **Payment integration** (not started).
- **Discount/Promotion engine** (partially implemented in schema, but not in UI).
- **Multi‑language support** (already has some structure but not fully used).
- **Analytics / dashboard statistics** (stats are mocked).
- **Employee / member management** (UI exists, backend incomplete).
- **Performance optimisation** (image compression, caching).
- **Deployment to production** (currently using Docker local development).

## 11. Important Code Snippets

### 11.1 `replaceVariables` (template-engine.ts)
Recursively replaces `{{variable.path}}` placeholders in `json_config` with values from `data_config`.

### 11.2 `getImageUrl` (lib/utils.ts)
```ts
export function getImageUrl(path: string | null | undefined): string | undefined {
  if (!path) return undefined;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3100';
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${baseUrl}${normalizedPath}`;
}
```

### 11.3 Product Injection (store.controller.ts – `getstoretemplate`)
```ts
// Fetch products
const products = await prisma.product.findMany({
  where: { store_id: storeIdNum },
  include: { category: true },
  orderBy: { created_at: 'desc' },
});

// Format and inject
const formattedProducts = products.map(p => ({
  id: p.id,
  name: p.name,
  description: p.description,
  price: Number(p.price),
  stock: p.stock,
  image: p.image,
  category: p.category ? { id: p.category.id, name: p.category.name } : null,
}));

dataConfig.products = { items: formattedProducts };
dataConfig.featured_products = formattedProducts;
dataConfig.coffees = formattedProducts;
```

## 12. Development Environment (Docker)

- **Frontend**: `http://localhost:3000`
- **Backend**: `http://localhost:9876` (mapped to `3100` on host)
- **MySQL**: `127.0.0.1:3306` (via `mysql_db` container)
- **phpMyAdmin**: `http://localhost:8081`

### Commands:
```bash
# Start all services
docker compose up

# Rebuild backend
cd WIC-STORE-BACKEND
docker compose build --no-cache
docker compose up

# Run Prisma migrations inside backend container
docker exec -it node_app npx prisma migrate dev --name your_migration_name
docker exec -it node_app npx prisma db push

# Restart frontend
cd WIC-STORE-FRONTEND
docker compose restart next_frontend
```

## 13. Next Steps for AI Model

If you are a new AI model taking over this project, here’s what you should know to continue:

1. **Read the codebase** – especially the backend controllers, frontend components, and Prisma schema.
2. **Understand the data flow** – how `data_config` is used, and how products/categories are injected.
3. **Continue pending features** – promotions, orders, payments, member management.
4. **Fix any bugs** – check the “Known Issues” section.
5. **Improve UI/UX** – continue making modals more professional, responsive, and user‑friendly.
6. **Always test both frontend and backend** – use the live preview to verify changes.
7. **Use the same coding style** – TypeScript, functional components, Tailwind + styled-jsx, and Prisma for DB.
8. **Check the commit history** – to understand what has been added recently.

## 14. Conclusion

WIC‑STORE is a robust, well‑structured platform that covers the core features for a multi‑tenant e‑commerce SaaS. The foundation is solid, and the remaining work is to extend functionality, polish the UX, and prepare for production deployment. With this summary, a new AI model can seamlessly continue development.