import ProtectedRoute from "./ProtectedRoute";
export default function StudentRoute({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
