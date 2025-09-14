function Milestone({ milestone, index, isOpen, onClick }) {
  return (
    <div
      className={`milestone ${index % 2 === 0 ? "left" : "right"} ${
        isOpen ? "open active" : ""
      }`}
      onClick={onClick}
    >
      <h2>{milestone.title}</h2>

      <div className={`milestone-details ${isOpen ? "expanded" : ""}`}>
        <img src={milestone.image} alt={milestone.title} />
        <p>
          <strong>Description:</strong> {milestone.description}
        </p>
        <p>
          <strong>Impact:</strong> {milestone.impact}
        </p>
        <br />
        <a
          href={milestone.reference}
          target="_blank"
          rel="noreferrer"
          className="reference-btn"
        >
          View Reference
        </a>
      </div>
    </div>
  );
}

export default Milestone;