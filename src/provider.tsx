import { Routes } from "@generouted/react-router";
import { useState } from "react";
import { queryConfig } from "./lib/react-query";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function Provider() {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: queryConfig,
      }),
  );

  return <QueryClientProvider client={queryClient}><Routes /></QueryClientProvider>
}