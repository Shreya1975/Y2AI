import React from "react";

const PaginationApplySection = ({ onApplyFilters }) => {
  const styles = {
    wrapper: {
      margin: "0 40px 30px 40px",
    },

    title: {
      fontWeight: "700",
      color: "#450909",
      fontSize: "18px",
      marginBottom: "8px",
      marginLeft: "4px",
    },

    boxRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "30px",
    },

    box: {
      border: "2px solid #450909",
      borderRadius: "12px",
      padding: "15px 20px",
      background: "white",
      boxShadow: "0px 3px 10px rgba(0,0,0,0.1)",
      boxSizing: "border-box",
      minWidth: "645px",       // ✔ Updated width
      display: "flex",
      alignItems: "center",
      gap: "15px",
    },

    label: {
      fontWeight: "600",
      color: "#450909",
      fontSize: "15px",
      whiteSpace: "nowrap",
    },

    inputBox: {
      width: "190px",          // ✔ Updated larger width
      padding: "8px 10px",
      background: "#F5F5F5",
      border: "1px solid #ddd",
      borderRadius: "8px",
      height: "35px",
      fontSize: "14px",
      boxSizing: "border-box",
    },

    applyButton: {
      padding: "12px 28px",
      backgroundColor: "#450909",
      color: "white",
      fontWeight: "700",
      borderRadius: "10px",
      border: "none",
      cursor: "pointer",
      fontSize: "16px",
      boxShadow: "0px 4px 12px rgba(0,0,0,0.25)",
      transition: "0.2s",
      whiteSpace: "nowrap",
    },
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.title}>Pagination Limit & Apply</div>

      {/* 🔥 ROW: Box on left, Button on right */}
      <div style={styles.boxRow}>

        {/* LEFT — Pagination Box */}
        <div style={styles.box}>
          <label style={styles.label}>Pagination Limit :</label>
          <input
            type="number"
            placeholder="Limit"
            style={styles.inputBox}
          />
        </div>

        {/* RIGHT — Apply Filters Button */}
        <button
          style={styles.applyButton}
          onClick={onApplyFilters}
        >
          Apply Filters
        </button>

      </div>
    </div>
  );
};

export default PaginationApplySection;
