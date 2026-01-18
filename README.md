# Signed - Contract Management Platform

A professional, high-performance contract management dashboard designed with a focus on aesthetics, smooth interactions, and solid engineering principles.

## 🚀 Overview

**Signed** is a frontend-centric application that allows users to create contract "blueprints" (templates) and generate actual contracts from them. It features a robust lifecycle management system, taking contracts from `Draft` -> `Approved` -> `Sent` -> `Signed` -> `Locked`.

Key highlights:
- **Ethereal Aesthetics**: Features a custom-engineered CSS-based "Aurora" background animation that is performant and visually striking.
- **Instant State Updates**: Optimized React rendering ensures zero lag when updating contract statuses.
- **Drag & Drop UX**: Modern drag-and-drop interface for initiating new contracts from blueprints.
- **Fully Responsive**: Adapts seamlessly from desktop dashboards to mobile views.

## 🛠️ Tech Stack & Justification

| Technology | Justification |
| :--- | :--- |
| **Next.js 14 (App Router)** | The industry standard for React apps. Provides efficient routing, server components for initial load performance, and SEO capabilities out of the box. |
| **TypeScript** | Ensures type safety across complex data models (Contracts, Blueprints, Fields), reducing runtime errors and improving developer velocity. |
| **Tailwind CSS v4** | Enables rapid UI development with a "Slate/Paper" theme. Version 4 (alpha/beta features used) allows for CSS-variable driven theming directly in CSS files. |
| **Framer Motion** | Powers the smooth "spring" animations for layout transitions, list reordering, and the complex timeline progress bar. |
| **React Context + LocalStorage** | Chosen over Redux/Zustand for this scope. Context provides a "Single Source of Truth" for application state, while LocalStorage ensures data persistence across reloads without a backend. |
| **Shadcn/UI (Radix Primitives)** | Provides accessible, unstyled building blocks (Dialogs, Popovers, dropdowns) that we styled to match the "Signed" brand identity. |
| **React Hook Form + Zod** | Manages complex form validation for dynamic contract fields with ease and performance. |

## 🏗️ Architecture & Design Decisions

### 1. State Management (Context API)
We moved from a localized hook-based approach to a global **Context Provider (`ContractsContext`)**.
*   **Why?** In the initial version, the dashboard stats and the table rows maintained separate instances of state. Updating a row didn't immediately reflect in the "Total Signed" count.
*   **Solution:** The Context acts as a centralized store. When an action is triggered, it updates the single state tree, causing React to efficiently re-render all dependent components (Dashboard cards, Table rows, Details page) simultaneously and instantly.

### 2. Performance Optimizations
*   **Memoization**: The `ContractTable` uses `React.memo` for individual rows. When a single contract status changes, only that specific row re-renders, not the entire list.
*   **CSS vs JS Animations**: The background "Aurora" effect was initially an SVG filter which caused heavy GPU load. It was refactored to use CSS Keyframes and Transforms (`will-change: transform`), reducing CPU usage to near zero while maintaining 60fps.
*   **Optimistic Updates**: Status changes are applied instantly to the UI state before persistence confirms, making the app feel snappy.

### 3. Component Structure
*   `src/app`: Routes (Pages).
*   `src/components/ui`: Low-level atomic components (Buttons, Cards, Inputs).
*   `src/components/contracts`: Domain-specific organisms (ContractTable, StatusTimeline).
*   `src/hooks` & `src/contexts`: Logic and state layers.

## 📦 Setup Instructions

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd contract-management
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```

4.  **Build for Production**:
    To create an optimized production build:
    ```bash
    npm run build
    ```
    Then start the production server:
    ```bash
    npm run start
    ```

5.  **Open in Browser**:
    Navigate to [http://localhost:3000](http://localhost:3000)

## 📋 Features

*   **Dashboard**: Real-time statistics and a filterable list of recent contracts.
*   **Blueprints System**: Create reusable contract templates with flexible fields (Text, Date, Checkbox, Signature).
*   **Contract Lifecycle**:
    *   **Draft**: Initial creation.
    *   **Approve**: Internal review complete.
    *   **Sent**: Shared with the counterparty.
    *   **Signed**: Executed by both parties.
    *   **Locked**: Finalized record (Immutable).
    *   **Revoked**: Cancelled contracts (Restricted to specific lifecycle stages).
*   **Mobile Mobile**: Fully responsive sidebar menus and scrollable tables.

## ⚠️ Assumptions & Limitations

*   **Persistence**: Data is stored in the browser's `localStorage`. Clearing browser cache will delete all data. There is no real backend database.
*   **Single User**: The app assumes a single-user environment. There are no authentication or role-based access controls (RBAC).
*   **Field Types**: The blueprint builder currently supports a core set of fields (Text, Date, Checkbox, Signature). Complex nested fields or file uploads are out of scope.
*   **Date Handling**: All dates are stored as ISO strings and formatted in the user's local timezone.

## 🎨 Design System

The application uses a **"Coffee & Paper"** palette to evoke the feeling of premium stationery:
*   **Primary**: `#48382F` (Deep Mocha)
*   **Background**: `#E8E0D9` (Latte / Paper)
*   **Accents**: `#A1887F` (Taupe)
*   **Typography**: **Playfair Display** for headers (Classy, Serif) and **Inter** for UI text (Clean, Sans-serif).
