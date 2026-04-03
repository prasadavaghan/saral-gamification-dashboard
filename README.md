# Saral Gamification Dashboard

A high-fidelity, interactive dashboard built to empower brands by gamifying their ambassador campaigns. This project allows users to configure automated rewards based on specific ambassador behaviors like sales targets, social media engagement, and successful onboarding.

## 🚀 Overview

The **Saral Gamification Dashboard** provides a seamless interface for managing ambassador incentives. It features a multi-step configuration modal that guides users through setting up "Reward Triggers" and "Incentives," ensuring every campaign milestone is properly incentivized with a focus on ease of use.

## 🏗️ Technical Architecture (Frontend)

The project leverages a robust frontend stack to deliver a "pixel-perfect" user experience with a focus on performance and maintainability.

### 🧠 State Management (Redux)
Global application state is managed using **Redux Toolkit** (`@reduxjs/toolkit`). This architecture handles:
- **Complex Modal Logic**: Deep state for nested dropdowns (Event Selection -> Event Configuration -> Reward Selection -> Reward Configuration).
- **Synchronized Data**: Ensures reward labels, amounts, and dates are consistent across the dashboard and configurations.
- **State-Based Actions**: Logic for validation (e.g., preventing submission until prerequisites are saved) and conditional UI rendering (e.g., disabling specific reward options based on the selected event).
- **Context-Aware Feedback**: Manages dynamic tooltips and success notifications (toast) that provide real-time user feedback.

### 🎨 Styling & UI (Tailwind CSS)
The visual layer is built with **Tailwind CSS**, prioritizing:
- **High-Fidelity Layouts**: A custom-designed sidebar and topbar using precise color palettes and modern spacing tokens.
- **Dynamic Interactions**: Hover effects, smooth transitions, and complex SVG patterns (e.g., wavy backgrounds) implemented entirely via CSS and data URIs.
- **Component-Driven Design**: Reusable elements like `HeroSection` and `FeatureCard` designed to be both visually consistent and responsive.

## ✨ Key Features

- **Dynamic Reward System**: Configure rewards based on $ targets, post frequency, or onboarding status.
- **Interactive Configuration Flow**: A multi-step modal with built-in validation and "Save" states for complex setups.
- **Ambassador Tier Management**: Easily upgrade ambassadors to higher commission tiers as they hit milestones.
- **Time-Bound Incentives**: Set expiration dates for rewards to create urgency and drive performance.
- **Global Success Notifications**: Real-time toast feedback upon successful reward creation.

## 🛠️ Detailed Tech Stack

- **Framework**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Global State**: [Redux Toolkit](https://redux-toolkit.js.org/)
- **Visuals**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Build System**: [Vite](https://vitejs.dev/)

## 🏁 How to Run

### Installation
1. Clone the repository or extract the project files.
2. Open your terminal in the project directory.
3. Install dependencies:
   ```bash
   npm install
   ```

### Development
Start the development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
The application will be available at `http://localhost:5173`.

### Production Build
Create an optimized build for production:
```bash
npm run build
```

## 📁 Project Structure

- `src/features/dashboard`: Home to `dashboard-slice.ts`, the central source of truth for all dashboard interactions.
- `src/components/dashboard`: Core UI components (Sidebar, Topbar, Reward Modal).
- `src/pages`: Main entry point for the Gamification Dashboard view.
- `src/app`: Redux store configuration and custom hooks (`useAppDispatch`, `useAppSelector`).
