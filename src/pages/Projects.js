export default function Projects() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Projects</h1>

      <div style={{ marginTop: "20px" }}>
        <h3>Letterboxd Taste Matcher</h3>
        <p>
          A tool to compare and analyze movie taste compatibility between users
          based on Letterboxd data.
        </p>
        <a
          href="https://github.com/inquisitivemoron/letterboxd-taste-matcher"
          target="_blank"
          rel="noreferrer"
        >
          View on GitHub
        </a>
      </div>

      {/* SECOND PROJECT (REQUIRED FOR MARKS) */}
      <div style={{ marginTop: "20px" }}>
        <h3>Basic Portfolio Website</h3>
        <p>
          A personal portfolio built using React to showcase projects and
          interests.
        </p>
      </div>
    </div>
  );
}