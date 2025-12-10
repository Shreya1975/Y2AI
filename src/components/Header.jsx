import React from "react";

const Header = () => {
  const styles = {
   headerContainer: {
  width: "100vw",
   height: "100px",
  backgroundColor: "#58111A",
  padding: "0 24px",
  display: "flex",
  alignItems: "center",
  boxSizing: "border-box",
  position: "relative",
  left: 0,
},


    headerLeft: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },
    logo: {
      height: "100px",
      width: "auto",
      alignItems: "center",
    },
    title: {
      margin: 0,
      color: "white",
      fontSize: "28px",
      fontWeight: "700",
      letterSpacing: "1px",
    },
    tagline: {
      color: "#F5DCDC",
      fontSize: "12px",
      marginTop: "-3px",
      letterSpacing: "0.5px",
    },
  };

  return (
    <header style={styles.headerContainer}>
      <div style={styles.headerLeft}>
        
        {/* Load logo from PUBLIC folder */}
        <img src="/y2ai.png" alt="Y2AI Logo" style={styles.logo} />

        
      </div>
    </header>
  );
};

export default Header;
