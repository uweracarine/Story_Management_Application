import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createStory } from "../services/storyService";

function AddStory() {
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createStory,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["stories"],
      });
      alert("Story created successfully!");
      setAuthorName("");
      setContent("");
      navigate("/");
    },
    onError: (error) => {
      console.error(error);
      alert("Failed to create story.");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate({
      authorName,
      content,
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>✍️ Add New Story</h2>
        <p style={styles.subheading}>Share your imagination with the world</p>
        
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
              placeholder="Write your story here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              style={styles.textarea}
              rows="8"
            />
          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            style={styles.button}
          >
            {mutation.isPending ? "Saving..." : "Save Story"}
          </button>

          {mutation.isError && (
            <p style={styles.errorMessage}>Something went wrong. Please try again.</p>
          )}
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "calc(100vh - 70px)",
    backgroundImage:
      'linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)), url("https://images.unsplash.com/photo-1507842217343-583f20270319?w=1200&q=80")',
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    padding: "40px 20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: "60px",
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.98)",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)",
    width: "100%",
    maxWidth: "600px",
  },
  heading: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#333",
    marginBottom: "5px",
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
  button: {
    padding: "14px 20px",
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
    marginTop: "10px",
    transition: "transform 0.2s, box-shadow 0.2s",
    background: "linear-gradient(135deg, #28a745 0%, #20c997 100%)",
  },
  errorMessage: {
    color: "#dc3545",
    marginTop: "15px",
    fontSize: "14px",
    textAlign: "center",
    padding: "10px",
    backgroundColor: "#f8d7da",
    borderRadius: "4px",
  },
};

export default AddStory;
