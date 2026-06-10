import { useDispatch } from "react-redux";
import { changeUser } from "../Features/User/userSlice.js";

function ChangeUser() {
  const dispatch = useDispatch();

  return (
    <button onClick={() => dispatch(changeUser("John"))}>Change User</button>
  );
}

export default ChangeUser;
