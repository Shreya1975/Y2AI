import React from "react";

const Next = ({ pageNumber, setPageNumber }) => {
  const styles = {
    wrapper: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: "20px",
      marginTop: "15px",
      fontSize: "18px",
      color: "#450909",
    },

    btn: {
      backgroundColor: "#450909",
      color: "white",
      padding: "8px 18px",
      borderRadius: "8px",
      cursor: "pointer",
      border: "none",
      fontWeight: "600",
      boxShadow: "0px 4px 12px rgba(0,0,0,0.25)",
    },
  };

  return (
    <div style={styles.wrapper}>

      {/* BACK BUTTON */}
      <button
        style={styles.btn}
        onClick={() => {
          if (pageNumber > 1) setPageNumber(pageNumber - 1);
        }}
      >
        Back
      </button>

      {/* PAGE INDICATOR */}
      <span>{`< ${pageNumber} / 20 >`}</span>

      {/* NEXT BUTTON */}
      <button
        style={styles.btn}
        onClick={() => setPageNumber(pageNumber + 1)}
      >
        Next
      </button>

    </div>
  );
};

export default Next;
