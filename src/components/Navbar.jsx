import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <div style={styles.logoSection}>
          <Link to="/" style={styles.brand}>
            📖 Story Manager
          </Link>
        </div>

        <div style={styles.linksSection}>
          <Link to="/" style={styles.link}>
            Stories
          </Link>
          <Link to="/add-story" style={styles.link}>
            Add Story
          </Link>

          <div style={styles.authSection}>
            {isAuthenticated ? (
              <>
                <span style={styles.userInfo}>
                  Welcome back, {user?.email}
                </span>
                <button onClick={handleLogout} style={styles.logoutButton}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" style={styles.link}>
                  Login
                </Link>
                <span style={styles.userInfo}>Guest User</span>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    backgroundColor: "#333",
    padding: "15px 0",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoSection: {
    flex: 1,
  },
  brand: {
    color: "white",
    textDecoration: "none",
    fontSize: "24px",
    fontWeight: "bold",
  },
  linksSection: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
    padding: "8px 12px",
    borderRadius: "4px",
    transition: "background-color 0.3s",
  },
  authSection: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginLeft: "20px",
    paddingLeft: "20px",
    borderLeft: "1px solid #555",
  },
  userInfo: {
    color: "#aaa",
    fontSize: "14px",
  },
  logoutButton: {
    padding: "8px 16px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
    transition: "background-color 0.3s",
  },
};

export default Navbar;
