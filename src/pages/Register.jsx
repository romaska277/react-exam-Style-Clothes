import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Register() {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = () => {
    if (!email || !password) return alert(t("Fill Fields"));
    register(email, password);
    navigate("/");
  };

  return (
    <div className="register-page">
      <h2>{t("Register")}:</h2>
      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"/>
      <input
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder={t("Password")}/>
      <button onClick={submit}>{t("Register Button")}</button>
    </div>
  );
}