import React from "react";

const TimeFilterSection = () => {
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
      padding: "16px",
      boxSizing: "border-box",
      background: "white",
      boxShadow: "0px 3px 10px rgba(0,0,0,0.1)",  // 🔥 Attractive shadow
    },

    label: {
      fontWeight: "600",
      color: "#450909",
      marginRight: "8px",
      fontSize: "15px",
    },

    row: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "20px",
      marginTop: "10px",
    },

   inputBox: {
  background: "#F5F5F5",
  padding: "10px 12px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  width: "100%",
  fontSize: "14px",
  boxSizing: "border-box",
  color: "#00000099",
  height: "40px",          // 🔥 add this
  lineHeight: "40px",      // 🔥 makes placeholder vertically centered
},


    calendarWrapper: {
      position: "relative",
      width: "100%",
    },

    placeholder: {
      position: "absolute",
      left: "12px",
      top: "50%",
      transform: "translateY(-50%)",
      color: "#00000066",     // 🔥 more transparent placeholder
      pointerEvents: "none",
      fontSize: "14px",
    },

    transparentDateInput: {
      opacity: 0,       // hide actual date text so placeholder shows until selected
      width: "100%",
      height: "100%",
      position: "absolute",
      top: 0,
      left: 0,
      cursor: "pointer",
    },

    calendarIcon: {
      position: "absolute",
      right: "10px",
      top: "50%",
      transform: "translateY(-50%)",
      fontSize: "18px",
      color: "#450909",
      pointerEvents: "none",
    },
  };

  return (
    <div style={styles.wrapper}>
      {/* 🔹 Title outside the box */}
      <div style={styles.title}>Time Filter</div>

      <div style={styles.box}>
        <div style={styles.row}>
          {/* HOURS */}
          <div style={{ flex: 1 }}>
            <label style={styles.label}>Hours :</label>
            <input
              type="text"
              placeholder="Articles before N hours"
              style={styles.inputBox}
            />
          </div>

          {/* AFTER DATE */}
          <div style={{ flex: 1, position: "relative" }}>
            <label style={styles.label}>After :</label>

            <div style={{ position: "relative" }}>
              <div style={styles.inputBox}></div>

              {/* custom placeholder */}
              <span style={styles.placeholder}>dd-mm-yy</span>

              {/* hidden date input */}
              <input type="date" style={styles.transparentDateInput} />

              <span style={styles.calendarIcon}>📅</span>
            </div>
          </div>

          {/* BEFORE DATE */}
          <div style={{ flex: 1, position: "relative" }}>
            <label style={styles.label}>Before :</label>

            <div style={{ position: "relative" }}>
              <div style={styles.inputBox}></div>

              {/* custom placeholder */}
              <span style={styles.placeholder}>dd-mm-yy</span>

              {/* hidden date input */}
              <input type="date" style={styles.transparentDateInput} />

              <span style={styles.calendarIcon}>📅</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeFilterSection;
