import React from "react";

const SourceFilterSection = () => {
  const styles = {
    wrapper: {
      margin: "0 40px 20px 40px",
    },

    title: {
      fontWeight: "700",
      color: "#450909",
      fontSize: "18px",
      marginBottom: "8px",
      marginLeft: "4px",
    },

    box: {
      border: "2px solid #450909",
      borderRadius: "12px",
      padding: "20px",
      background: "white",
      boxShadow: "0px 3px 10px rgba(0,0,0,0.1)",
      boxSizing: "border-box",
    },

    row: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "20px",
    },

    label: {
      fontWeight: "600",
      color: "#450909",
      marginBottom: "6px",
      display: "block",
      fontSize: "15px",
    },

    selectWrapper: {
      position: "relative",
      width: "100%",
    },

    selectBox: {
      width: "100%",
      padding: "10px 12px",
      background: "#F5F5F5",
      border: "1px solid #ddd",
      borderRadius: "8px",
      fontSize: "14px",
      appearance: "none",
      color: "rgba(0,0,0,0.5)",   // semi-transparent placeholder-like text
      boxSizing: "border-box",
      height: "40px",
    },

    arrowIcon: {
      position: "absolute",
      right: "14px",
      top: "50%",
      transform: "translateY(-50%)",
      width: "0",
      height: "0",
      borderLeft: "6px solid transparent",
      borderRight: "6px solid transparent",
      borderTop: "8px solid #450909", // 🔥 proper dropdown arrow
      pointerEvents: "none",
    },

    inputBox: {
      width: "100%",
      padding: "10px 12px",
      background: "#F5F5F5",
      border: "1px solid #ddd",
      borderRadius: "8px",
      fontSize: "14px",
      color: "#000",
      boxSizing: "border-box",
      height: "40px",
    },
  };

  return (
    <div style={styles.wrapper}>
      {/* 🔹 Section Title */}
      <div style={styles.title}>Source Filter</div>

      {/* 🔹 Box Container */}
      <div style={styles.box}>
        <div style={styles.row}>

          {/* SOURCE TYPE DROPDOWN */}
          <div style={{ flex: 1 }}>
            <label style={styles.label}>Source Type :</label>

            <div style={styles.selectWrapper}>
              <select style={styles.selectBox}>
                <option value="">Select Source Type</option>
                <option value="rss">RSS</option>
                <option value="newsapi">NewsAPI</option>
                <option value="website">Website</option>
                <option value="twitter">Twitter</option>
                <option value="youtube">YouTube</option>
                <option value="custom">Custom</option>
              </select>

              {/* Proper dropdown arrow */}
              <span style={styles.arrowIcon}></span>
            </div>
          </div>

          {/* SOURCE NAME INPUT */}
          <div style={{ flex: 1 }}>
            <label style={styles.label}>Source Name :</label>

            <input
              type="text"
              placeholder="Enter Source Name"
              style={styles.inputBox}
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default SourceFilterSection;
