import React, { useState } from "react";

const SignalFilterSection = () => {
  const [detected, setDetected] = useState(false);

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
      gap: "30px",
    },

    /* LABEL */
    label: {
      fontWeight: "600",
      color: "#450909",
      marginBottom: "6px",
      display: "block",
      fontSize: "15px",
    },

    /* SMALL WIDTH SELECT BOX */
    selectWrapper: {
      position: "relative",
      width: "60%",    // 🔥 reduced width (was full width earlier)
    },

    selectBox: {
      width: "100%",
      padding: "10px 12px",
      background: "#F5F5F5",
      border: "1px solid #ddd",
      borderRadius: "8px",
      fontSize: "14px",
      appearance: "none",
      color: "rgba(0,0,0,0.5)",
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
      borderTop: "8px solid #450909",
      pointerEvents: "none",
    },

    /* SIGNAL DETECTED TEXT + TOGGLE IN ONE LINE */
    toggleContainer: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      minWidth: "180px",
      justifyContent: "flex-end",
    },

    toggleLabel: {
      fontWeight: "600",
      color: "#450909",
      fontSize: "15px",
    },

    toggleOuter: {
      width: "55px",
      height: "28px",
      borderRadius: "30px",
      background: detected ? "#450909" : "#bbb",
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
      left: detected ? "29px" : "3px",
      transition: "0.3s ease",
    },
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.title}>Signal Filter</div>

      <div style={styles.box}>
        <div style={styles.row}>

          {/* LEFT — SMALLER DROPDOWN */}
          <div style={{ flex: 1 }}>
            <label style={styles.label}>Signal Type :</label>

            <div style={styles.selectWrapper}>
              <select style={styles.selectBox}>
                <option value="">Select Signal</option>
                <option value="capex">CAPEX</option>
                <option value="energy">Energy</option>
                <option value="compute">Compute</option>
                <option value="depreciation">Depreciation</option>
                <option value="veto">Veto</option>
              </select>

              <span style={styles.arrowIcon}></span>
            </div>
          </div>

          {/* RIGHT — SIGNAL DETECTED + TOGGLE INLINE */}
          <div style={styles.toggleContainer}>
            <span style={styles.toggleLabel}>Signal Detected :</span>

            <div
              style={styles.toggleOuter}
              onClick={() => setDetected(!detected)}
            >
              <div style={styles.toggleInner}></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SignalFilterSection;
