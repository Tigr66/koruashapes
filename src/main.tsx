import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./routes";
import { StoreProvider } from "./store";
import "./App.css";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <BrowserRouter>
            <StoreProvider>
                <AppRoutes />
            </StoreProvider>
        </BrowserRouter>
    </StrictMode>,
);
