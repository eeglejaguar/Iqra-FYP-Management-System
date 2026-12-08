import ProtectedRoute from "../../ProtectedRoute";
import MainLayout from "../../layouts/MainLayout";

// Every page inside (main) gets the sidebar/top bar and requires login.
export default function ProtectedAppLayout({ children }) {
  return (
    <ProtectedRoute allowedRoles={["admin", "supervisor", "student"]}>
      <MainLayout>{children}</MainLayout>
    </ProtectedRoute>
  );
}
