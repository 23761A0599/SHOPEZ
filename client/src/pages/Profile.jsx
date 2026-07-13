import { Navigate } from "react-router-dom";

function Profile() {
  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  if (!userInfo) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="form-container">
      <h1 style={{ color: "#000" }}>
        My Profile
      </h1>

      <div
        style={{
          background: "#ffffff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow:
            "0 2px 8px rgba(0,0,0,0.1)",
          marginTop: "20px",
        }}
      >
        <h3 style={{ color: "#000" }}>
          Name
        </h3>

        <p style={{ color: "#333" }}>
          {userInfo.name}
        </p>

        <h3 style={{ color: "#000" }}>
          Email
        </h3>

        <p style={{ color: "#333" }}>
          {userInfo.email}
        </p>
      </div>
    </div>
  );
}

export default Profile;