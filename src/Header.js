import "./TagButtonStyle.css";

export default function Header() {
  return (
    <div
      style={{
        width: "100%",
        background: "teal",
        height: "200px",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "30px",
        boxShadow: "0px 7px 13px rgba(0,0,0,0.4)",
      }}
    >
      <h1 className="title">Beroea Academy</h1>
    </div>
  );
}
