import { useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getAllStories, deleteStory } from "../services/storyService";
import { useAuth } from "../context/AuthContext";
import { API_URL } from "../config/api";

function StoryList() {
  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();

  useEffect(() => {
    console.log(`📡 API URL: ${API_URL}`);
  }, []);

  const { data: stories = [], isLoading, isError, error } = useQuery({
    queryKey: ["stories"],
    queryFn: getAllStories,
    retry: 1,
    staleTime: 5 * 60 * 1000,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteStory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stories"] });
      alert("Story deleted successfully!");
    },
    onError: () => {
      alert("Failed to delete story.");
    },
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this story?")) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <div style={styles.container}>
        <div style={styles.loadingMessage}>📚 Loading stories...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div style={styles.container}>
        <div style={styles.error}>
          <h3>Error Loading Stories</h3>
          <p>{error?.message}</p>
          <p style={styles.hint}>
            <strong>Troubleshooting:</strong>
          </p>
          <ul>
            <li>Check that your backend server is running</li>
            <li>Verify the API URL is correct: <code>{API_URL}</code></li>
            <li>Check browser console for more details</li>
            <li>Make sure CORS is enabled on your backend</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.pageContainer}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.pageTitle}>📚 Story Collection</h1>
          <p style={styles.pageSubtitle}>Explore amazing stories from our community</p>
        </div>

        <div style={styles.infoBar}>
          💡 Using Mock Data (Development Mode) - Backend not available
        </div>

        {isAuthenticated && (
          <p style={styles.welcomeMessage}>🎉 Welcome back! You are logged in.</p>
        )}
        {!isAuthenticated && (
          <p style={styles.guestMessage}>
            👤 You are browsing as a guest. <Link to="/login">Login</Link> to create stories.
          </p>
        )}

        {stories.length === 0 ? (
          <div style={styles.emptyState}>
            <p>📖 No stories found. Create one to get started!</p>
            <Link to="/add-story" style={styles.createButton}>Create Your First Story</Link>
          </div>
        ) : (
          <div style={styles.storiesGrid}>
            {stories.map((story) => (
              <div key={story.id} style={styles.storyCard}>
                <div style={styles.storyHeader}>
                  <h3 style={styles.authorName}>By {story.authorName}</h3>
                </div>
                <p style={styles.storyContent}>{story.content.substring(0, 150)}...</p>
                <div style={styles.actions}>
                  <Link
                    to={`/story/${story.id}`}
                    style={styles.viewButton}
                  >
                    👁️ View
                  </Link>
                  <Link
                    to={`/edit-story/${story.id}`}
                    style={styles.editButton}
                  >
                    ✏️ Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(story.id)}
                    style={styles.deleteButton}
                    disabled={deleteMutation.isPending}
                  >
                    {deleteMutation.isPending ? "🗑️ Deleting..." : "🗑️ Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  pageContainer: {
    minHeight: "calc(100vh - 70px)",
    backgroundImage:
      'linear-gradient(rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.85)), url("https://images.unsplash.com/photo-1507842217343-583f20270319?w=1200&q=80")',
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    paddingTop: "20px",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "20px",
  },
  header: {
    textAlign: "center",
    marginBottom: "30px",
  },
  pageTitle: {
    fontSize: "36px",
    fontWeight: "bold",
    color: "#333",
    marginBottom: "10px",
  },
  pageSubtitle: {
    fontSize: "16px",
    color: "#666",
    fontStyle: "italic",
  },
  loadingMessage: {
    textAlign: "center",
    padding: "40px",
    fontSize: "18px",
    color: "#666",
  },
  infoBar: {
    backgroundColor: "#e3f2fd",
    color: "#1976d2",
    padding: "14px",
    borderRadius: "6px",
    marginBottom: "20px",
    fontSize: "14px",
    border: "1px solid #90caf9",
    textAlign: "center",
  },
  welcomeMessage: {
    backgroundColor: "#d4edda",
    color: "#155724",
    padding: "14px",
    borderRadius: "6px",
    marginBottom: "20px",
    textAlign: "center",
  },
  guestMessage: {
    backgroundColor: "#fff3cd",
    color: "#856404",
    padding: "14px",
    borderRadius: "6px",
    marginBottom: "20px",
    textAlign: "center",
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 20px",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  },
  createButton: {
    display: "inline-block",
    marginTop: "20px",
    padding: "12px 30px",
    backgroundColor: "#28a745",
    color: "white",
    textDecoration: "none",
    borderRadius: "6px",
    fontSize: "16px",
    fontWeight: "bold",
    transition: "transform 0.2s",
  },
  storiesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
    gap: "24px",
    marginTop: "30px",
  },
  storyCard: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    border: "1px solid #e0e0e0",
    borderRadius: "10px",
    padding: "24px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
  },
  storyHeader: {
    marginBottom: "15px",
    paddingBottom: "15px",
    borderBottom: "2px solid #f0f0f0",
  },
  authorName: {
    fontSize: "16px",
    fontWeight: "bold",
    color: "#333",
    margin: 0,
  },
  storyContent: {
    fontSize: "14px",
    color: "#666",
    lineHeight: "1.6",
    marginBottom: "20px",
    minHeight: "60px",
  },
  actions: {
    display: "flex",
    gap: "8px",
    justifyContent: "space-between",
  },
  viewButton: {
    flex: 1,
    padding: "10px 12px",
    backgroundColor: "#17a2b8",
    color: "white",
    textDecoration: "none",
    borderRadius: "6px",
    cursor: "pointer",
    border: "none",
    fontSize: "13px",
    textAlign: "center",
    fontWeight: "600",
    transition: "background-color 0.2s",
  },
  editButton: {
    flex: 1,
    padding: "10px 12px",
    backgroundColor: "#ffc107",
    color: "black",
    textDecoration: "none",
    borderRadius: "6px",
    cursor: "pointer",
    border: "none",
    fontSize: "13px",
    textAlign: "center",
    fontWeight: "600",
    transition: "background-color 0.2s",
  },
  deleteButton: {
    flex: 1,
    padding: "10px 12px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600",
    transition: "background-color 0.2s",
  },
  error: {
    backgroundColor: "#f8d7da",
    color: "#721c24",
    padding: "20px",
    borderRadius: "8px",
    border: "1px solid #f5c6cb",
  },
  hint: {
    marginTop: "15px",
    fontSize: "14px",
  },
};

export default StoryList;
