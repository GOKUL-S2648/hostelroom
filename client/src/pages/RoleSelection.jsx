
import { useNavigate } from "react-router-dom";
import { GraduationCap, KeyRound } from "lucide-react";

function RoleSelection() {
  const navigate = useNavigate();

  const cardStyle = {
    width: "220px",
    height: "200px",
    border: "none",
    borderRadius: "25px",
    background: "#f8fafc",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "18px",
    color: "#64748b",
    fontWeight: "800",
    letterSpacing: "3px",
    fontSize: "14px"
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f5f8",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "25px",
      boxSizing: "border-box"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "620px",
        minHeight: "650px",
        background: "#fff",
        borderRadius: "45px",
        padding: "65px 30px",
        boxSizing: "border-box",
        textAlign: "center"
      }}>
        <h1 style={{
          fontSize: "52px",
          lineHeight: "1.1",
          color: "#111827",
          fontWeight: "900",
          margin: "35px 0 65px"
        }}>
          <i>Who are</i>
          <br />
          <span style={{ color: "#5135e8" }}>YOU?</span>
        </h1>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap"
        }}>
          <button
            style={cardStyle}
            onClick={() => navigate("/login", {
              state: { loginRole: "STUDENT" }
            })}
          >
            <GraduationCap size={58} color="#5135e8" />
            RESIDENT
          </button>

          <button
            style={cardStyle}
            onClick={() => navigate("/login", {
              state: { loginRole: "ADMIN" }
            })}
          >
            <KeyRound size={58} color="#e9ae19" />
            ADMIN
          </button>
        </div>

        <div style={{
          margin: "75px auto 0",
          maxWidth: "480px",
          padding: "25px 15px",
          border: "2px dashed #e0e2ef",
          borderRadius: "50px",
          color: "#111827",
          fontWeight: "800",
          fontSize: "13px",
          letterSpacing: "1.5px"
        }}>
          PLEASE SELECT A ROLE ABOVE TO PROCEED
        </div>
      </div>
    </div>
  );
}

export default RoleSelection;
