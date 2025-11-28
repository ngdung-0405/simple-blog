import { Navigate } from "react-router-dom";

function Stats({ user }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Stats View (Protected)</h2>
      <p>Xin chào, {user.username}! Đây là trang chỉ admin mới vào được.</p>
    </div>
  );
}
export default Stats;
