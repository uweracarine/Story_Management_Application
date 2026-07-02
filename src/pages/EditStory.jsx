import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import { getStoryById, updateStory } from "../services/storyService";

function EditStory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");

  const { data: story, isLoading, isError } = useQuery({
    queryKey: ["story", id],
    queryFn: () => getStoryById(id),
  });

  useEffect(() => {
    if (story) {
      setAuthorName(story.authorName);
      setContent(story.content);
    }
  }, [story]);

  const updateMutation = useMutation({
    mutationFn: updateStory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stories"] });
      queryClient.invalidateQueries({ queryKey: ["story", id] });
      alert("Story updated successfully!");
      navigate(`/story/${id}`);
    },
    onError: () => {
      alert("Failed to update story.");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateMutation.mutate({
      id,
      storyData: {
        authorName,
        content,
      },
    });
  };

  if (isLoading) {
    return (
      <div style={styles.pageContainer}>
        <div style={styles.container}>Loading story...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div style={styles.pageContainer}>
        <div style={styles.container}>
          <div style={styles.error}>❌ Failed to load story.</div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.pageContainer}>
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.heading}>✏️ Edit Story</h2>
          <p style={styles.subheading}>Update your story details</p>
          
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <label htmlFor="authorName" style={styles.label}>Author Name</label>
              <input
                id="authorName"
                type="text"
                placeholder="Enter author name"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                required
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label htmlFor="content" style={styles.label}>Story Content</label>
              <textarea
                id="content"
                placeholder="Enter story content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                style={styles.textarea}
                rows="10"
              />
            </div>

            <div style={styles.actions}>
              <button
                type="submit"
                disabled={updateMutation.isPending}
                style={styles.updateButton}
              >
                {updateMutation.isPending ? "🔄 Updating..." : "✅ Update Story"}
              </button>
              <button
                type="button"
                onClick={() => navigate(`/story/${id}`)}
                style={styles.cancelButton}
              >
                ✕ Cancel
              </button>
            </div>
          </form>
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
    maxWidth: "600px",
    margin: "0 auto",
    padding: "20px",
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.98)",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)",
  },
  heading: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#333",
    marginBottom: "8px",
  },
  subheading: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "25px",
    fontStyle: "italic",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  formGroup: {
    marginBottom: "20px",
    display: "flex",
    flexDirection: "column",
  },
  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#333",
    marginBottom: "8px",
  },
  input: {
    padding: "12px 15px",
    border: "2px solid #e0e0e0",
    borderRadius: "6px",
    fontSize: "14px",
    fontFamily: "Arial, sans-serif",
    transition: "all 0.3s ease",
    outline: "none",
  },
  textarea: {
    padding: "12px 15px",
    border: "2px solid #e0e0e0",
    borderRadius: "6px",
    fontSize: "14px",
    fontFamily: "Arial, sans-serif",
    resize: "vertical",
    transition: "all 0.3s ease",
    outline: "none",
  },
  actions: {
    display: "flex",
    gap: "12px",
  },
  updateButton: {
    flex: 1,
    padding: "14px 20px",
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
    transition: "transform 0.2s, box-shadow 0.2s",
    background: "linear-gradient(135deg, #28a745 0%, #20c997 100%)",
  },
  cancelButton: {
    flex: 1,
    padding: "14px 20px",
    backgroundColor: "#6c757d",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  error: {
    backgroundColor: "#f8d7da",
    color: "#721c24",
    padding: "20px",
    borderRadius: "8px",
  },
};

export default EditStory;
