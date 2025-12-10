import React from "react";

const Table = () => {
  const styles = {
    table: {
      width: "100%",
      borderCollapse: "collapse",
      border: "3px solid #450909",   // 🔥 STRONG FULL OUTER BORDER
      borderRadius: "12px",
      overflow: "hidden",
      marginTop: "20px",
    },

    th: {
      background: "#450909",
      color: "white",
      padding: "10px",
      fontWeight: "600",
      fontSize: "15px",
      borderRight: "1px solid white",
    },

    td: {
      border: "1px solid #450909",  // inner grid lines
      padding: "10px",
      fontSize: "14px",
      height: "45px",
      textAlign: "center",
    },

    greyRow: {
      background: "#E4E4E4",
    },
  };

  const emptyRows = Array.from({ length: 18 });

  return (
    <table style={styles.table}>
      <thead>
        <tr>
          <th style={styles.th}>Title</th>
          <th style={styles.th}>Summary</th>
          <th style={styles.th}>Category</th>
          <th style={styles.th}>Sentiment</th>
          <th style={styles.th}>Impact</th>
          <th style={styles.th}>Source</th>
          <th style={styles.th}>Date</th>
        </tr>
      </thead>

      <tbody>
        <tr style={styles.greyRow}>
          <td style={styles.td}>Y2AI</td>
          <td style={styles.td}>Y2AI</td>
          <td style={styles.td}>Y2AI</td>
          <td style={styles.td}>Y2AI</td>
          <td style={styles.td}>0.2</td>
          <td style={styles.td}>Y2AI</td>
          <td style={styles.td}>10 Dec 25</td>
        </tr>

        {emptyRows.map((_, i) => (
          <tr key={i}>
            <td style={styles.td}></td>
            <td style={styles.td}></td>
            <td style={styles.td}></td>
            <td style={styles.td}></td>
            <td style={styles.td}></td>
            <td style={styles.td}></td>
            <td style={styles.td}></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;
