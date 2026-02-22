/**
 * Loading spinner component with elegant animation.
 * Matches the mystical theme of the application.
 */
const Loader = () => {
  return (
    <div className="loader-container">
      <div className="loader-spinner">
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
      </div>
      <p className="loader-text">Calculating your numbers...</p>
    </div>
  );
};

export default Loader;
