import { useQuery } from "@tanstack/react-query";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getStoryById } from "../services/storyService";

function StoryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: story, isLoading, isError, error } = useQuery({
    queryKey: ["story", id],
    queryFn: () => getStoryById(id),
  });

  if (isLoading) {
    return <div style={styles.container}>📖 Loading story...</div>;
  }

  if (isError) {
    return (
      <div style={styles.pageContainer}>
        <div style={styles.container}>
          <div style={styles.error}>❌ Error: {error?.message}</div>
        </div>
      </div>
    );
  }

  if (!story) {
    return (
      <div style={styles.pageContainer}>
        <div style={styles.container}>
          <div style={styles.error}>📭 Story not found.</div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.pageContainer}>
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.storyHeader}>
            <h1 style={styles.authorHeading}>By {story.authorName}</h1>
            <p style={styles.storyMeta}>Story #{story.id}</p>
          </div>
          
          <div style={styles.storyBody}>
            <p style={styles.content}>{story.content}</p>
          </div>

          <div style={styles.actions}>
            <Link to={`/edit-story/${story.id}`} style={styles.editButton}>
              ✏️ Edit Story
            </Link>
            <button
              onClick={() => navigate("/")}
              style={styles.backButton}
            >
              ← Back to Stories
            </button>
          </div>
        </div>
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
    maxWidth: "800px",
    margin: "0 auto",
    padding: "20px",
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.98)",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)",
  },
  storyHeader: {
    borderBottom: "3px solid #f0f0f0",
    paddingBottom: "20px",
    marginBottom: "30px",
  },
  authorHeading: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#333",
    marginBottom: "8px",
  },
  storyMeta: {
    fontSize: "13px",
    color: "#999",
    fontStyle: "italic",
  },
  storyBody: {
    marginBottom: "30px",
  },
  content: {
    fontSize: "16px",
    lineHeight: "1.8",
    color: "#555",
    textAlign: "justify",
  },
  actions: {
    display: "flex",
    gap: "12px",
    paddingTop: "20px",
    borderTop: "2px solid #f0f0f0",
  },
  editButton: {
    flex: 1,
    padding: "14px 20px",
    backgroundColor: "#ffc107",
    color: "black",
    textDecoration: "none",
    borderRadius: "6px",
    cursor: "pointer",
    border: "none",
    fontSize: "16px",
    fontWeight: "bold",
    textAlign: "center",
    transition: "background-color 0.2s",
  },
  backButton: {
    flex: 1,
    padding: "14px 20px",
    backgroundColor: "#6c757d",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
    transition: "background-color 0.2s",
  },
  error: {
    backgroundColor: "#f8d7da",
    color: "#721c24",
    padding: "20px",
    borderRadius: "8px",
    fontSize: "16px",
  },
};

export default StoryDetails;
