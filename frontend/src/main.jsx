import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import CartProvider from "./context/CartContext.jsx";
import { LocationProvider } from "./context/LocationContext.jsx";
import { BookedProvider } from "./context/BookedContext.jsx";
import { ReportProvider } from "./context/ReportContext.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <CartProvider>
      <LocationProvider>
        <BookedProvider>
          <ReportProvider>
            <QueryClientProvider client={queryClient}>
              <App />
            </QueryClientProvider>
          </ReportProvider>
        </BookedProvider>
      </LocationProvider>
    </CartProvider>
  </BrowserRouter>,
);
