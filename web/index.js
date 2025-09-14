import { BrowserRouter } from "react-router-dom";
import { AppProvider } from "@shopify/polaris";
import { Provider as AppBridgeProvider } from "@shopify/app-bridge-react";
import { App } from "./App";
import "@shopify/polaris/build/esm/styles.css";

export default function AppProviderWrapper() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppBridgeProvider
          config={{
            apiKey: process.env.SHOPIFY_API_KEY,
            host: new URLSearchParams(location.search).get("host"),
            forceRedirect: true,
          }}
        >
          <App />
        </AppBridgeProvider>
      </AppProvider>
    </BrowserRouter>
  );
}
