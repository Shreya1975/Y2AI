import React from "react";

const CategorySentimentSection = () => {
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
  color: "rgba(0,0,0,0.5)",   // 🔥 semi-transparent text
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
  borderTop: "8px solid #450909",   // 🔥 proper sharp dropdown arrow
  pointerEvents: "none",
},

  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.title}>Category & Sentiment</div>

      <div style={styles.box}>
        <div style={styles.row}>
          
          {/* CATEGORY */}
          <div style={{ flex: 1 }}>
            <label style={styles.label}>Category :</label>

            <div style={styles.selectWrapper}>
              <select style={styles.selectBox}>
                <option value="">Select Category</option>
                <option value="spending">Spending</option>
                <option value="constraints">Constraints</option>
                <option value="energy">Energy</option>
                <option value="healthcare">Healthcare</option>
                <option value="infrastructure">Infrastructure</option>
                <option value="technology">Technology</option>
                <option value="education">Education</option>
                <option value="finance">Finance</option>
                <option value="more">More…</option>
              </select>
              <span style={styles.arrowIcon}></span>

            </div>
          </div>

          {/* SENTIMENT (MULTI-SELECT CHECKBOXES) */}
<div style={{ flex: 1 }}>
  <label style={styles.label}>Sentiment :</label>

  <div style={{ 
    display: "flex", 
    gap: "12px", 
    background: "#F5F5F5",
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    alignItems: "center"
  }}>
    
    <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px" }}>
      <input type="checkbox" value="bullish" />
      Bullish
    </label>

    <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px" }}>
      <input type="checkbox" value="bearish" />
      Bearish
    </label>

    <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px" }}>
      <input type="checkbox" value="neutral" />
      Neutral
    </label>

  </div>
</div>

        </div>
      </div>
    </div>
  );
};

export default CategorySentimentSection;
