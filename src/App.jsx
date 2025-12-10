import React, { useState } from "react";

import Header from "./components/Header";
import FilterContainer from "./components/FilterContainer";
import TimeFilterSection from "./components/TimeFilterSection";
import CategorySentimentSection from "./components/CategorySentimentSection";
import SourceFilterSection from "./components/SourceFilterSection";
import SignalFilterSection from "./components/SignalFilterSection";
import AdditionalFilterSection from "./components/AdditionalFilterSection";
import PaginationApplySection from "./components/PaginationApplySection";

import ProcessedArticlesPage from "./components/ProcessedArticlesPage";

function App() {
  const [showProcessedPage, setShowProcessedPage] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);

  // 🔙 Go back to filters page
  const handleBackToFilters = () => {
    setShowProcessedPage(false);
    setPageNumber(1); // reset to page 1
  };

  // 🔹 Show processed articles page when clicking Apply Filters
  const handleApplyFilters = () => {
    setShowProcessedPage(true);
  };

  return (
    <div>
      <Header />

      {showProcessedPage ? (
        // ⭐ SHOW PROCESSED ARTICLES PAGE
        <ProcessedArticlesPage
          pageNumber={pageNumber}
          setPageNumber={setPageNumber}
          onBack={handleBackToFilters}     // 🔙 this enables back arrow
        />
      ) : (
        // ⭐ SHOW MAIN FILTER PAGE
        <>
          <FilterContainer />
          <TimeFilterSection />
          <CategorySentimentSection />
          <SourceFilterSection />
          <SignalFilterSection />
          <AdditionalFilterSection />

          {/* Apply Filters + Pagination */}
          <PaginationApplySection onApplyFilters={handleApplyFilters} />
        </>
      )}
    </div>
  );
}

export default App;
