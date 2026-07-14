import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./services/taskService";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);

  // Auto-hide message after 4 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage("");
        setMessageType("");
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getTasks();
      setTasks(response.data);
    } catch (error) {
      console.error("Failed to load tasks:", error);
      setError("Failed to load tasks. Please try again.");
      setMessage("Failed to load tasks");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const saveTask = async (task) => {
    try {
      setError(null);
      if (editingTask) {
        await updateTask(editingTask.id, {
          ...task,
          id: editingTask.id,
        });
        setEditingTask(null);
        setMessage("Task updated successfully");
        setMessageType("success");
      } else {
        await createTask(task);
        setMessage("Task created successfully");
        setMessageType("success");
      }
      await loadTasks();
    } catch (error) {
      console.error("Failed to save task:", error);
      setError("Failed to save task. Please try again.");
      setMessage("Operation failed. Please try again");
      setMessageType("error");
    }
  };

  const removeTask = async (id) => {
    try {
      setError(null);
      await deleteTask(id);
      if (selectedTask?.id === id) {
        setSelectedTask(null);
      }
      await loadTasks();
      setMessage("Task deleted successfully");
      setMessageType("success");
      setConfirmDelete(null);
    } catch (error) {
      console.error("Failed to delete task:", error);
      setError("Failed to delete task. Please try again.");
      setMessage("Failed to delete task");
      setMessageType("error");
    }
  };

  // Toggle task completion status
  const toggleTaskCompletion = async (task) => {
    try {
      setError(null);
      await updateTask(task.id, {
        ...task,
        isCompleted: !task.isCompleted,
      });
      await loadTasks();
      // Update selected task if it's open
      if (selectedTask?.id === task.id) {
        setSelectedTask({
          ...selectedTask,
          isCompleted: !selectedTask.isCompleted,
        });
      }
      setMessage(
        `Task marked as ${!task.isCompleted ? "completed" : "pending"}`
      );
      setMessageType("success");
    } catch (error) {
      console.error("Failed to update task:", error);
      setError("Failed to update task. Please try again.");
      setMessage("Failed to update task");
      setMessageType("error");
    }
  };

  const completedCount = tasks.filter((t) => t.isCompleted).length;
  const pendingCount = tasks.filter((t) => !t.isCompleted).length;

  return (
    <div
      className="d-flex flex-column min-vh-100"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        minHeight: "100vh",
      }}
    >
      {/* Navbar Header */}
      <nav
        className="navbar navbar-light shadow-lg sticky-top"
        style={{ backgroundColor: "rgba(255, 255, 255, 0.95)", backdropFilter: "blur(10px)" }}
      >
        <div className="container-lg">
          <div className="w-100 d-flex justify-content-between align-items-center">
            <div>
              <h1
                className="navbar-brand mb-0 h3"
                style={{ fontWeight: "700", color: "#2c3e50" }}
              >
                <i
                  className="bi bi-check2-square me-2"
                  style={{ color: "#667eea", fontSize: "1.8rem" }}
                ></i>
                Task Manager
              </h1>
              <p className="text-muted mb-0 small" style={{ fontSize: "0.9rem" }}>
                Organize your work effortlessly
              </p>
            </div>
            <div className="d-flex gap-2">
              <span
                className="badge"
                style={{
                  padding: "0.6rem 1.2rem",
                  fontSize: "0.9rem",
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "#fff",
                }}
              >
                <i className="bi bi-hourglass-split me-1"></i>
                {pendingCount} Pending
              </span>
              <span
                className="badge"
                style={{
                  padding: "0.6rem 1.2rem",
                  fontSize: "0.9rem",
                  background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                  color: "#fff",
                }}
              >
                <i className="bi bi-check-circle me-1"></i>
                {completedCount} Done
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Feedback Messages */}
      <div className="container-lg" style={{ marginTop: "1rem" }}>
        {message && (
          <div
            style={{
              padding: "1rem 1.2rem",
              marginBottom: "1rem",
              borderRadius: "10px",
              background:
                messageType === "success"
                  ? "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
                  : "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
              color: messageType === "success" ? "#fff" : "#333",
              fontWeight: "600",
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              gap: "0.8rem",
              boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
              border: "none",
              animation: "slideDown 0.3s ease-out",
            }}
          >
            <i
              className={`bi ${
                messageType === "success"
                  ? "bi-check-circle-fill"
                  : "bi-exclamation-circle-fill"
              }`}
              style={{ fontSize: "1.2rem" }}
            ></i>
            <span>{message}</span>
            <button
              onClick={() => setMessage("")}
              style={{
                background: "transparent",
                border: "none",
                color: messageType === "success" ? "#fff" : "#333",
                cursor: "pointer",
                fontSize: "1.2rem",
                marginLeft: "auto",
                padding: "0",
                lineHeight: "1",
              }}
            >
              ×
            </button>
          </div>
        )}

        {error && (
          <div
            className="alert alert-dismissible fade show mb-4 shadow-sm"
            role="alert"
            style={{
              background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
              border: "none",
              borderRadius: "10px",
              color: "#333",
              fontWeight: "600",
            }}
          >
            <i className="bi bi-exclamation-circle me-2"></i>
            <strong>Error:</strong> {error}
            <button
              type="button"
              className="btn-close"
              onClick={() => setError(null)}
              aria-label="Close"
            ></button>
          </div>
        )}
      </div>

      {/* Main Content */}
      <main className="flex-grow-1 py-4">
        <div className="container-lg">
          <div className="row g-4">
            {/* Form Section - Left Column */}
            <div className="col-lg-4">
              <div className="sticky-lg-top" style={{ top: "100px" }}>
                <div
                  className="card shadow-lg border-0"
                  style={{
                    background: "rgba(255, 255, 255, 0.98)",
                    backdropFilter: "blur(10px)",
                    borderRadius: "15px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    className="card-header border-0"
                    style={{
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      color: "#fff",
                      borderRadius: "15px 15px 0 0",
                      padding: "1.25rem",
                    }}
                  >
                    <h5 className="mb-0 fw-bold">
                      <i
                        className={`bi me-2 ${
                          editingTask ? "bi-pencil-square" : "bi-plus-circle"
                        }`}
                      ></i>
                      {editingTask ? "Edit Task" : "New Task"}
                    </h5>
                  </div>
                  <div className="card-body p-4">
                    <TaskForm
                      onSaveTask={saveTask}
                      editingTask={editingTask}
                      onCancel={() => setEditingTask(null)}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Tasks List - Right Column */}
            <div className="col-lg-8">
              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-light mb-3" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="text-light">Loading tasks...</p>
                </div>
              ) : tasks.length === 0 ? (
                <div
                  className="card shadow-lg border-0 text-center py-5"
                  style={{
                    background: "rgba(255, 255, 255, 0.98)",
                    backdropFilter: "blur(10px)",
                    borderRadius: "15px",
                  }}
                >
                  <div className="card-body">
                    <i className="bi bi-inbox" style={{ fontSize: "3.5rem", color: "#ddd" }}></i>
                    <h3 className="mt-3 text-secondary fw-bold">No tasks yet</h3>
                    <p className="text-muted">Create your first task to get started</p>
                  </div>
                </div>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className="card shadow-lg border-0 task-card"
                      style={{
                        cursor: "pointer",
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        borderRadius: "12px",
                        background: "rgba(255, 255, 255, 0.98)",
                        backdropFilter: "blur(10px)",
                        position: "relative",
                        overflow: "hidden",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = "0 1rem 2rem rgba(0, 0, 0, 0.2)";
                        e.currentTarget.style.transform = "translateY(-4px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = "0 0.5rem 1rem rgba(0, 0, 0, 0.1)";
                        e.currentTarget.style.transform = "translateY(0)";
                      }}
                    >
                      {/* Gradient Border */}
                      <div
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          height: "4px",
                          background: task.isCompleted
                            ? "linear-gradient(90deg, #f093fb 0%, #f5576c 100%)"
                            : "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
                        }}
                      ></div>

                      <div className="card-body d-flex align-items-start gap-3 pt-4">
                        {/* Status Icon - CLICKABLE */}
                        <div
                          style={{
                            minWidth: "2.5rem",
                            paddingTop: "0.25rem",
                            cursor: "pointer",
                            transition: "transform 0.2s",
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleTaskCompletion(task);
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "scale(1.1)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "scale(1)";
                          }}
                          title={task.isCompleted ? "Mark as pending" : "Mark as completed"}
                        >
                          {task.isCompleted ? (
                            <div
                              style={{
                                width: "2rem",
                                height: "2rem",
                                borderRadius: "50%",
                                background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#fff",
                                fontSize: "1.2rem",
                                boxShadow: "0 2px 8px rgba(245, 87, 108, 0.3)",
                              }}
                            >
                              <i className="bi bi-check-lg"></i>
                            </div>
                          ) : (
                            <div
                              style={{
                                width: "2rem",
                                height: "2rem",
                                borderRadius: "50%",
                                border: "2px solid #ddd",
                                transition: "all 0.2s",
                              }}
                            ></div>
                          )}
                        </div>

                        {/* Task Content */}
                        <div
                          style={{ flex: 1, minWidth: 0 }}
                          onClick={() => setSelectedTask(task)}
                        >
                          <h6
                            className="card-title mb-1"
                            style={{
                              fontWeight: "600",
                              textDecoration: task.isCompleted ? "line-through" : "none",
                              color: task.isCompleted ? "#999" : "#2c3e50",
                              fontSize: "1rem",
                            }}
                          >
                            {task.title}
                          </h6>
                          <p
                            className="card-text text-muted small mb-2"
                            style={{
                              color: task.isCompleted ? "#bbb" : "#666",
                              wordBreak: "break-word",
                              fontSize: "0.9rem",
                            }}
                          >
                            {task.description}
                          </p>
                          <div>
                            <span
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.4rem",
                                padding: "0.35rem 0.8rem",
                                borderRadius: "20px",
                                fontSize: "0.8rem",
                                fontWeight: "600",
                                background: task.isCompleted
                                  ? "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
                                  : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                color: "#fff",
                              }}
                            >
                              {task.isCompleted ? (
                                <>
                                  <i className="bi bi-check-circle"></i>
                                  Completed
                                </>
                              ) : (
                                <>
                                  <i className="bi bi-clock"></i>
                                  Pending
                                </>
                              )}
                            </span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="d-flex gap-2" style={{ minWidth: "auto" }}>
                          <button
                            className="btn btn-sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedTask(task);
                            }}
                            title="View details"
                            style={{
                              padding: "0.5rem 0.7rem",
                              border: "1.5px solid #667eea",
                              color: "#667eea",
                              background: "transparent",
                              borderRadius: "8px",
                              transition: "all 0.2s",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = "#667eea";
                              e.currentTarget.style.color = "#fff";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "transparent";
                              e.currentTarget.style.color = "#667eea";
                            }}
                          >
                            <i className="bi bi-eye"></i>
                          </button>
                          <button
                            className="btn btn-sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingTask(task);
                            }}
                            title="Edit task"
                            style={{
                              padding: "0.5rem 0.7rem",
                              border: "1.5px solid #ffc107",
                              color: "#ffc107",
                              background: "transparent",
                              borderRadius: "8px",
                              transition: "all 0.2s",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = "#ffc107";
                              e.currentTarget.style.color = "#fff";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "transparent";
                              e.currentTarget.style.color = "#ffc107";
                            }}
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button
                            className="btn btn-sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              setConfirmDelete(task);
                            }}
                            title="Delete task"
                            style={{
                              padding: "0.5rem 0.7rem",
                              border: "1.5px solid #dc3545",
                              color: "#dc3545",
                              background: "transparent",
                              borderRadius: "8px",
                              transition: "all 0.2s",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = "#dc3545";
                              e.currentTarget.style.color = "#fff";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "transparent";
                              e.currentTarget.style.color = "#dc3545";
                            }}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <>
          {/* Backdrop */}
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.5)",
              zIndex: 1040,
              animation: "fadeIn 0.2s ease-out",
            }}
            onClick={() => setConfirmDelete(null)}
          ></div>

          {/* Modal */}
          <div
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 1050,
              width: "90%",
              maxWidth: "450px",
              background: "rgba(255, 255, 255, 0.98)",
              backdropFilter: "blur(10px)",
              borderRadius: "15px",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
              overflow: "hidden",
              animation: "scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            {/* Header */}
            <div
              style={{
                background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
                color: "#333",
                padding: "1.5rem",
                borderBottom: "none",
              }}
            >
              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-exclamation-triangle-fill" style={{ fontSize: "1.5rem" }}></i>
                <h5 className="mb-0 fw-bold">Delete Task?</h5>
              </div>
            </div>

            {/* Body */}
            <div style={{ padding: "1.5rem" }}>
              <p className="mb-1" style={{ color: "#333", fontSize: "0.95rem" }}>
                <strong>Are you sure you want to delete this task?</strong>
              </p>
              <p style={{ color: "#666", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
                <em>"{confirmDelete.title}"</em>
              </p>
              <p
                style={{
                  color: "#999",
                  fontSize: "0.85rem",
                  marginBottom: 0,
                  fontStyle: "italic",
                }}
              >
                This action cannot be undone.
              </p>
            </div>

            {/* Footer */}
            <div
              style={{
                padding: "1rem 1.5rem",
                background: "rgba(102, 126, 234, 0.05)",
                borderTop: "1px solid rgba(0, 0, 0, 0.1)",
                display: "flex",
                gap: "1rem",
              }}
            >
              <button
                onClick={() => setConfirmDelete(null)}
                style={{
                  flex: 1,
                  padding: "0.7rem 1rem",
                  background: "transparent",
                  border: "1.5px solid #667eea",
                  color: "#667eea",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(102, 126, 234, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <i className="bi bi-x-circle me-1"></i>
                Cancel
              </button>
              <button
                onClick={() => removeTask(confirmDelete.id)}
                style={{
                  flex: 1,
                  padding: "0.7rem 1rem",
                  background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
                  border: "none",
                  color: "#333",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 16px rgba(250, 112, 154, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <i className="bi bi-trash me-1"></i>
                Delete
              </button>
            </div>
          </div>

          {/* Animations */}
          <style>{`
            @keyframes fadeIn {
              from {
                opacity: 0;
              }
              to {
                opacity: 1;
              }
            }

            @keyframes scaleIn {
              from {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.9);
              }
              to {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
              }
            }

            @keyframes slideDown {
              from {
                opacity: 0;
                transform: translateY(-20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}</style>
        </>
      )}

      {/* Detail Modal/Offcanvas */}
      {selectedTask && (
        <>
          {/* Backdrop */}
          <div
            className="modal-backdrop fade show"
            onClick={() => setSelectedTask(null)}
            style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}
          ></div>

          {/* Detail Panel */}
          <div
            className="offcanvas offcanvas-end show"
            tabIndex="-1"
            style={{
              visibility: "visible",
              backgroundColor: "rgba(255, 255, 255, 0.98)",
              backdropFilter: "blur(10px)",
              width: "400px",
              maxWidth: "90vw",
              borderRadius: "20px 0 0 20px",
            }}
          >
            <div
              className="offcanvas-header border-0"
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "#fff",
                padding: "1.5rem",
              }}
            >
              <h5 className="offcanvas-title mb-0 fw-bold">
                <i className="bi bi-eye me-2"></i>
                Task Details
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                onClick={() => setSelectedTask(null)}
                aria-label="Close"
              ></button>
            </div>

            <div className="offcanvas-body p-4">
              {/* Status Toggle */}
              <div className="mb-4 p-3 rounded" style={{ background: "rgba(102, 126, 234, 0.1)" }}>
                <div className="d-flex align-items-center gap-3">
                  <div
                    style={{
                      cursor: "pointer",
                      transition: "transform 0.2s",
                    }}
                    onClick={() => toggleTaskCompletion(selectedTask)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "scale(1)";
                    }}
                  >
                    {selectedTask.isCompleted ? (
                      <div
                        style={{
                          width: "2.5rem",
                          height: "2.5rem",
                          borderRadius: "50%",
                          background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#fff",
                          fontSize: "1.3rem",
                          boxShadow: "0 2px 8px rgba(245, 87, 108, 0.3)",
                        }}
                      >
                        <i className="bi bi-check-lg"></i>
                      </div>
                    ) : (
                      <div
                        style={{
                          width: "2.5rem",
                          height: "2.5rem",
                          borderRadius: "50%",
                          border: "2.5px solid #667eea",
                          transition: "all 0.2s",
                        }}
                      ></div>
                    )}
                  </div>
                  <div>
                    <p className="mb-0 fw-bold text-dark">Click to toggle status</p>
                    <p className="mb-0 small text-muted">
                      Currently: <strong>{selectedTask.isCompleted ? "Completed" : "Pending"}</strong>
                    </p>
                  </div>
                </div>
              </div>

              {/* Title */}
              <div className="mb-4">
                <label className="form-label fw-bold text-secondary mb-2">Title</label>
                <p className="fs-6 fw-semibold text-dark">{selectedTask.title}</p>
              </div>

              {/* Description */}
              <div className="mb-4">
                <label className="form-label fw-bold text-secondary mb-2">Description</label>
                <p className="text-muted" style={{ lineHeight: "1.6" }}>
                  {selectedTask.description || (
                    <span className="text-secondary fst-italic">No description</span>
                  )}
                </p>
              </div>

              {/* Status Badge */}
              <div className="mb-4">
                <label className="form-label fw-bold text-secondary mb-2">Status</label>
                <div>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      padding: "0.6rem 1.2rem",
                      borderRadius: "25px",
                      fontSize: "0.9rem",
                      fontWeight: "600",
                      background: selectedTask.isCompleted
                        ? "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
                        : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      color: "#fff",
                    }}
                  >
                    <i
                      className={`bi ${
                        selectedTask.isCompleted ? "bi-check-circle" : "bi-clock"
                      }`}
                    ></i>
                    {selectedTask.isCompleted ? "Completed" : "Pending"}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="d-flex flex-column gap-2 mt-4 pt-3 border-top">
                <button
                  className="btn fw-bold"
                  onClick={() => {
                    setEditingTask(selectedTask);
                    setSelectedTask(null);
                  }}
                  style={{
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "#fff",
                    padding: "0.7rem 1rem",
                    border: "none",
                    borderRadius: "8px",
                  }}
                >
                  <i className="bi bi-pencil-square me-2"></i>
                  Edit Task
                </button>
                <button
                  className="btn fw-bold"
                  onClick={() => {
                    setConfirmDelete(selectedTask);
                    setSelectedTask(null);
                  }}
                  style={{
                    background: "transparent",
                    color: "#dc3545",
                    padding: "0.7rem 1rem",
                    border: "1.5px solid #dc3545",
                    borderRadius: "8px",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#dc3545";
                    e.currentTarget.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "#dc3545";
                  }}
                >
                  <i className="bi bi-trash me-2"></i>
                  Delete Task
                </button>
                <button
                  className="btn fw-bold"
                  onClick={() => setSelectedTask(null)}
                  style={{
                    background: "rgba(102, 126, 234, 0.1)",
                    color: "#667eea",
                    padding: "0.7rem 1rem",
                    border: "none",
                    borderRadius: "8px",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(102, 126, 234, 0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(102, 126, 234, 0.1)";
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;