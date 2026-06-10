import { useSelector } from "react-redux";

function Profile() {
  const user = useSelector((state) => state.user.name);

  return <h1>{user}</h1>;
}

export default Profile;
