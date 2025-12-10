import React from "react";
import Table from "./table";
import Next from "./next";

const ProcessedArticlesPage = ({ pageNumber, setPageNumber, onBack }) => {
  const styles = {
    wrapper: {
      padding: "30px 40px",
      position: "relative",
    },

    /* TITLE ROW */
    titleRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      marginBottom: "20px",
    },

    /* PERFECT CIRCLE AROUND ARROW */
    backArrowContainer: {
      position: "absolute",
      left: "0px",
      top: "50%",
      transform: "translateY(-50%)",
      width: "55px",
      height: "55px",
      borderRadius: "50%",
      backgroundColor: "#ffffff",
      border: "4px solid #450909",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      boxShadow: "0px 5px 14px rgba(0,0,0,0.28)",   // stronger shadow
      transition: "0.2s ease-in-out",
    },

    /* EXTRA BOLD, BIGGER ARROW */
    backArrow: {
      fontSize: "32px",
      fontWeight: "900",
      color: "#450909",
      lineHeight: "0",                // arrow perfectly centered vertically
    },

    /* CENTER TITLE */
    title: {
      fontSize: "28px",
      color: "#450909",
      fontWeight: "700",
      textAlign: "center",
    },

    /* EXPORT BUTTON */
    exportBtn: {
      position: "absolute",
      right: "40px",
      top: "20px",
      padding: "8px 20px",
      border: "2px solid #450909",
      borderRadius: "10px",
      background: "white",
      color: "#450909",
      fontWeight: "600",
      fontSize: "15px",
      cursor: "pointer",
      transition: "0.2s",
    },
  };

  return (
    <div style={styles.wrapper}>
      
      {/* 🔹 TITLE WITH BACK ARROW */}
      <div style={styles.titleRow}>

        {/* 🔙 BACK BUTTON (CIRCLE + BOLD ARROW) */}
        <div style={styles.backArrowContainer} onClick={onBack}>
          <span style={styles.backArrow}>←</span>
        </div>

        {/* CENTER TITLE */}
        <div style={styles.title}>PROCESSED ARTICLES</div>
      </div>

      {/* 🔹 EXPORT BUTTON */}
      <button style={styles.exportBtn}>Export</button>

      {/* 🔹 TABLE */}
      <Table />

      {/* 🔹 NEXT/BACK PAGINATION */}
      <Next pageNumber={pageNumber} setPageNumber={setPageNumber} />
    </div>
  );
};

export default ProcessedArticlesPage;
