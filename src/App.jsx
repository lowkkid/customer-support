import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {createBrowserRouter, Navigate, RouterProvider} from "react-router-dom";
import {Toaster} from "react-hot-toast";
import ErrorFallback from "./ui/ErrorFallback.jsx";
import AppLayout from "./layout/AppLayout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Tickets from "./pages/Tickets.jsx";
import Ticket from "./pages/Ticket.jsx";
import PageNotFound from "./pages/error/NotFound/PageNotFound.jsx";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            //staleTime: 60 * 1000,
            staleTime: 0,
        },
    },
});

const router = createBrowserRouter([
    {
        path: "/",
        element: (
                <AppLayout />

        ),
        errorElement: <ErrorFallback />,
        children: [
            {
                index: true,
                element: <Navigate to="/dashboard" replace />,
            },
            {
                path: "dashboard",
                element: <Dashboard />,
            },
            {
                path: "tickets",
                element: <Tickets />,
            },
            {
                path: "tickets/:id",
                element: <Ticket />,
            },
        ],
    },
    {
        path: "*",
        element: <PageNotFound />,
    },
]);

function App() {
    return (
        <QueryClientProvider client={queryClient}>
                    <Toaster
                        position="top-center"
                        gutter={12}
                        containerStyle={{ margin: "8px" }}
                        toastOptions={{
                            success: {
                                duration: 3000,
                            },
                            error: {
                                duration: 5000,
                            },
                            style: {
                                fontSize: "16px",
                                maxWidth: "500px",
                                padding: "16px 24px",
                                backgroundColor: "var(--color-grey-0)",
                                color: "var(--color-grey-700)",
                            },
                        }}
                    />
                    <RouterProvider router={router} />
        </QueryClientProvider>
    );
}

export default App;
