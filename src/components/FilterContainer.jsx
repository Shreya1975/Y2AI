import React from "react";

const FilterContainer = () => {
  const styles = {
    wrapper: {
      width: "100vw",
      padding: "24px 0",
      textAlign: "center",
      position: "relative",
      boxSizing: "border-box",
    },

    title: {
      fontSize: "28px",
      fontWeight: "700",
      color: "#450909", // Your exact color
      letterSpacing: "1px",
    },

    clearBtn: {
      position: "absolute",
      right: "40px",
      top: "24px",
      border: "2px solid #450909",
      padding: "6px 16px",
      borderRadius: "10px",
      color: "#450909",
      fontWeight: "600",
      cursor: "pointer",
      background: "white",
      fontSize: "14px",
      transition: "0.2s",
    },
  };

  return (
    <div style={styles.wrapper}>
      <span style={styles.title}>FILTER ARTICLES</span>

      <button
        style={styles.clearBtn}
        onClick={() => console.log("Clear Filters Clicked")}
      >
        Clear Filters
      </button>
    </div>
  );
};

export default FilterContainer;
