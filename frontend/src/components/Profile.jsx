import "./Profile.css";

function Profile(props) {
  return (
    <div className="profile-page">
      <div className="profile-card">

        <div className="profile-avatar">
          👤
        </div>

        <h1>My Profile</h1>

        <div className="profile-details">
          <p><strong>Name:</strong> {props.name || "Guest User"}</p>
          <p><strong>Email:</strong> {props.email || "Not provided"}</p>
        </div>

        <button onClick={props.onOrdersClick}>
          My Orders
        </button>

        <button
          className="profile-back"
          onClick={props.onBack}
        >
          Back to Shopping
        </button>

      </div>
    </div>
  );
}

export default Profile;