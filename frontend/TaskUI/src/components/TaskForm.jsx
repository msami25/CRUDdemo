import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function TaskForm({ onSaveTask, editingTask, onCancel }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    isCompleted: false,
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || "",
        description: editingTask.description || "",
        isCompleted: editingTask.isCompleted || false,
      });
    } else {
      setFormData({
        title: "",
        description: "",
        isCompleted: false,
      });
    }
    setErrors({});
  }, [editingTask]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Task title is required";
    } else if (formData.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    } else if (formData.title.trim().length > 100) {
      newErrors.title = "Title must not exceed 100 characters";
    }

    if (formData.description.trim().length > 500) {
      newErrors.description = "Description must not exceed 500 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
      await onSaveTask({
        title: formData.title.trim(),
        description: formData.description.trim(),
        isCompleted: formData.isCompleted,
      });

      // Reset form only if creating new task
      if (!editingTask) {
        setFormData({
          title: "",
          description: "",
          isCompleted: false,
        });
      }
    } catch (error) {
      console.error("Error saving task:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      title: "",
      description: "",
      isCompleted: false,
    });
    setErrors({});
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Title Field */}
      <div className="mb-4">
        <label htmlFor="title" className="form-label fw-bold" style={{ color: "#2c3e50", fontSize: "0.95rem" }}>
          Task Title
          <span className="text-danger ms-1">*</span>
        </label>
        <input
          id="title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter task title..."
          maxLength="100"
          className={`form-control ${errors.title ? "is-invalid" : ""}`}
          disabled={isLoading}
          style={{
            fontSize: "0.95rem",
            padding: "0.7rem 1rem",
            borderRadius: "8px",
            border: errors.title ? "1.5px solid #dc3545" : "1.5px solid #e0e0e0",
            transition: "all 0.2s",
            background: errors.title ? "rgba(220, 53, 69, 0.05)" : "#fff",
          }}
          onFocus={(e) => {
            if (!errors.title) {
              e.target.style.borderColor = "#667eea";
              e.target.style.boxShadow = "0 0 0 3px rgba(102, 126, 234, 0.1)";
            }
          }}
          onBlur={(e) => {
            e.target.style.boxShadow = "none";
          }}
        />
        {errors.title && (
          <div className="invalid-feedback d-block mt-2" style={{ color: "#dc3545", fontSize: "0.85rem" }}>
            <i className="bi bi-exclamation-circle me-1"></i>
            {errors.title}
          </div>
        )}
        <div className="text-muted small mt-2 text-end" style={{ fontSize: "0.8rem" }}>
          {formData.title.length}/100
        </div>
      </div>

      {/* Description Field */}
      <div className="mb-4">
        <label htmlFor="description" className="form-label fw-bold" style={{ color: "#2c3e50", fontSize: "0.95rem" }}>
          Description
          <span className="text-muted ms-2 fw-normal" style={{ fontSize: "0.85rem" }}>
            (Optional)
          </span>
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Add details about this task..."
          maxLength="500"
          rows="4"
          className={`form-control ${errors.description ? "is-invalid" : ""}`}
          disabled={isLoading}
          style={{
            fontSize: "0.95rem",
            padding: "0.7rem 1rem",
            borderRadius: "8px",
            border: errors.description ? "1.5px solid #dc3545" : "1.5px solid #e0e0e0",
            resize: "none",
            transition: "all 0.2s",
            background: errors.description ? "rgba(220, 53, 69, 0.05)" : "#fff",
          }}
          onFocus={(e) => {
            if (!errors.description) {
              e.target.style.borderColor = "#667eea";
              e.target.style.boxShadow = "0 0 0 3px rgba(102, 126, 234, 0.1)";
            }
          }}
          onBlur={(e) => {
            e.target.style.boxShadow = "none";
          }}
        />
        {errors.description && (
          <div className="invalid-feedback d-block mt-2" style={{ color: "#dc3545", fontSize: "0.85rem" }}>
            <i className="bi bi-exclamation-circle me-1"></i>
            {errors.description}
          </div>
        )}
        <div className="text-muted small mt-2 text-end" style={{ fontSize: "0.8rem" }}>
          {formData.description.length}/500
        </div>
      </div>

      {/* Status Checkbox */}
      <div className="mb-4 p-3 rounded" style={{ background: "rgba(102, 126, 234, 0.05)" }}>
        <label className="form-check-label fw-medium" style={{ cursor: "pointer", color: "#2c3e50", fontSize: "0.95rem" }}>
          <input
            type="checkbox"
            name="isCompleted"
            checked={formData.isCompleted}
            onChange={handleChange}
            className="form-check-input me-2"
            disabled={isLoading}
            style={{ cursor: "pointer", width: "1.2rem", height: "1.2rem", accentColor: "#667eea" }}
          />
          Mark as completed
        </label>
      </div>

      {/* Action Buttons */}
      <div className="d-grid gap-2">
        <button
          type="submit"
          disabled={isLoading}
          className="btn fw-bold"
          style={{
            padding: "0.8rem 1rem",
            fontSize: "0.95rem",
            borderRadius: "8px",
            border: "none",
            background: isLoading 
              ? "linear-gradient(135deg, #ccc 0%, #bbb 100%)"
              : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "#fff",
            transition: "all 0.3s",
            cursor: isLoading ? "not-allowed" : "pointer",
          }}
          onMouseEnter={(e) => {
            if (!isLoading) {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 16px rgba(102, 126, 234, 0.3)";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          {isLoading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              Saving...
            </>
          ) : (
            <>
              <i className={`bi me-2 ${editingTask ? "bi-pencil-square" : "bi-plus-circle"}`}></i>
              {editingTask ? "Update Task" : "Create Task"}
            </>
          )}
        </button>

        {editingTask && (
          <button
            type="button"
            onClick={handleCancel}
            disabled={isLoading}
            className="btn fw-bold"
            style={{
              padding: "0.8rem 1rem",
              fontSize: "0.95rem",
              borderRadius: "8px",
              border: "1.5px solid #e0e0e0",
              background: "transparent",
              color: "#667eea",
              transition: "all 0.2s",
              cursor: isLoading ? "not-allowed" : "pointer",
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.currentTarget.style.background = "rgba(102, 126, 234, 0.1)";
                e.currentTarget.style.borderColor = "#667eea";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "#e0e0e0";
            }}
          >
            <i className="bi bi-x-circle me-2"></i>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}