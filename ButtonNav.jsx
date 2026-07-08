import { useNavigate } from "react-router-dom";

function ButtonNav() {
  const navigate = useNavigate();

  return (
    <div>
      <button
        onClick={() => navigate("/media")}
        style={{
          backgroundColor: "red", color: "white"}}>Media</button>
    </div>
  );
}

export default ButtonNav;