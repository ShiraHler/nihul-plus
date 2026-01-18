import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";
import { useState } from "react";
import "./Register.css";

export default function Register() {
  const [role, setRole] = useState("user");
  const [password, setPassword] = useState("");

  const isValid = password.length >= 8;

  return (
    <div className="page">
      <div className="card">
        <div className="logo">▦</div>

        <h1>הצטרפות לניהול פלוס</h1>
        <p className="subtitle">יצירת חשבון חדש בחינם תוך פחות מדקה</p>

        {/* בחירת תפקיד */}
        <div className="role-switch">
          <button
            type="button"
            className={role === "business" ? "active" : ""}
            onClick={() => setRole("business")}
          >
            בעל עסק
          </button>

          <button
            type="button"
            className={role === "user" ? "active" : ""}
            onClick={() => setRole("user")}
          >
            משתמש
          </button>
        </div>

        {/* שם */}
        <div className="row">
          <input type="text" placeholder="שם פרטי" />
          <input type="text" placeholder="שם משפחה" />
        </div>

        <input type="text" placeholder="שם משתמש" />
        <input type="email" placeholder="אימייל" />

        <select defaultValue="">
          <option value="" disabled>
            בחר תפקיד…
          </option>
          <option value="manager">מנהל</option>
          <option value="worker">עובד</option>
        </select>

        {/* סיסמה */}
        <input
          type="password"
          placeholder="סיסמה"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <small className={isValid ? "ok" : ""}>
          לפחות 8 תווים
        </small>

        <input type="password" placeholder="אישור סיסמה" />

      <button
  className="submit"
  onClick={async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("התחברת בהצלחה ✅");
    } catch (err) {
      alert("אימייל או סיסמה שגויים");
    }
  }}
>
  התחברות ←
</button>

        <span className="login">
          כבר יש לך חשבון? <b>התחבר כאן</b>
        </span>
      </div>
    </div>
  );
}
