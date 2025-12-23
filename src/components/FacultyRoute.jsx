import ProtectedRoute from "./ProtectedRoute";
export default function FacultyRoute({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
