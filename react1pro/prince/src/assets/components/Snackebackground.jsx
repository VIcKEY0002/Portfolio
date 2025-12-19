import "./Snake.css";

function SnakeBackground() {
  return (
    <div className="snake-container">
      <svg className="snake" viewBox="0 0 1440 320">
        <path
          fill="none"
          stroke="#00eaff"
          strokeWidth="4"
          d="M0,160 C240,250 480,70 720,160 C960,250 1200,70 1440,160"
        />
      </svg>
    </div>
  );
}

export default SnakeBackground;
