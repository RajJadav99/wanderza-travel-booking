import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./routes/Mainlayout";
import Home from "./components/pages/Home";
import About from "./components/ui/About";
import Trips from "./components/pages/Trips";
import TripDetail from "./components/pages/TripDetail";
import Inquiry from "./components/pages/Inquiry";
import Auth from "./components/auth/Auth";
import ProtectedRoute from "./routes/ProtectedRoute";
import MyBookings from "./components/pages/MyBookings";
import BookTrip from "./components/pages/BookTrip";
import ErrorPage from "./components/pages/ErrorPage";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: "trips",
          element: <Trips />,
        },
        {
          path: "trip/:id",
          element: <TripDetail />,
        },
        {
          path: "inquiry/:id",
          element: <Inquiry />,
        },
        {
          path: "auth",
          element: <Auth />,
        },
        {
          element: <ProtectedRoute />,
          children: [
            {
              path: "booking/:id",
              element: <BookTrip />,
            },
            {
              path: "my-bookings",
              element: <MyBookings />,
            },
          ],
        },
        {
          path: "*",
          element: <ErrorPage />,
        },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
};

export default App;
