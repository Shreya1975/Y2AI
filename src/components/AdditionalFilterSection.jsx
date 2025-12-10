import React, { useState } from "react";

const AdditionalFilterSection = () => {
  const [weekly, setWeekly] = useState(false);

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

    /** MAIN SINGLE ROW FOR ALL 3 ITEMS */
    row: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "30px",
    },

    label: {
      fontWeight: "600",
      color: "#450909",
      fontSize: "15px",
      marginBottom: "6px",
      display: "block",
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
      height: "40px",
      fontSize: "14px",
      color: "rgba(0,0,0,0.5)",
      appearance: "none",
      boxSizing: "border-box",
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
      borderTop: "8px solid #450909",
      pointerEvents: "none",
    },

    inputBox: {
      width: "100%",
      padding: "10px 12px",
      background: "#F5F5F5",
      border: "1px solid #ddd",
      borderRadius: "8px",
      height: "40px",
      fontSize: "14px",
      boxSizing: "border-box",
    },

    /** TOGGLE INLINE */
    toggleContainer: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      width: "30%",
      minWidth: "200px",
    },

    toggleOuter: {
      width: "55px",
      height: "28px",
      borderRadius: "30px",
      background: weekly ? "#450909" : "#bbb",
      position: "relative",
      cursor: "pointer",
      transition: "0.3s",
    },

    toggleInner: {
      width: "22px",
      height: "22px",
      borderRadius: "50%",
      background: "white",
      position: "absolute",
      top: "3px",
      left: weekly ? "29px" : "3px",
      transition: "0.3s ease",
    },

    fieldContainer: {
      flex: 1,
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.title}>Additional Filters</div>

      <div style={styles.box}>
        
        {/* 🔹 EVERYTHING ON ONE LINE */}
        <div style={styles.row}>

          {/* 1️⃣ Include in Weekly */}
          <div style={styles.toggleContainer}>
            <label style={styles.label}>Include in Weekly :</label>
            <div
              style={styles.toggleOuter}
              onClick={() => setWeekly(!weekly)}
            >
              <div style={styles.toggleInner}></div>
            </div>
          </div>

          {/* 2️⃣ Suggested Pillar */}
          <div style={styles.fieldContainer}>
            <label style={styles.label}>Suggested Pillar :</label>
            <div style={styles.selectWrapper}>
              <select style={styles.selectBox}>
                <option value="">Select Pillar</option>
                <option value="software_margin">software_margin</option>
                <option value="physical_assets">physical_assets</option>
                <option value="smart_money">smart_money</option>
              </select>
              <span style={styles.arrowIcon}></span>
            </div>
          </div>

          {/* 3️⃣ Impact Score Min */}
          <div style={styles.fieldContainer}>
            <label style={styles.label}>Impact Score Min :</label>
            <input
              type="number"
              placeholder="Min Score"
              style={styles.inputBox}
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdditionalFilterSection;
