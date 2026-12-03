import './CoverPage.css';

const CoverPage = ({ onOpen }) => {
  return (
    <div className="cover-page">
      {/* Decorative watercolor blobs */}
      <div className="cover-blob blob-1"></div>
      <div className="cover-blob blob-2"></div>
      <div className="cover-blob blob-3"></div>
      <div className="cover-blob blob-4"></div>

      <div className="cover-content">
        <p className="cover-verse">
          <em>"I found the one whom my soul loves"</em>
        </p>
        {/* <p className="cover-verse-ref">— Song of Solomon 3:4</p> */}

        <h1 className="cover-names">
          <span>Athul</span>
          <span className="cover-amp">&amp;</span>
          <span>Gayathri</span>
        </h1>

        <p className="cover-date">March 31, 2027</p>

        <button className="cover-btn" onClick={onOpen}>
          Open Invitation
        </button>
      </div>
    </div>
  );
};

export default CoverPage;
