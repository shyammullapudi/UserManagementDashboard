function UserCard({ user, onDelete, viewMode }) {
  return (
    <article className={`user-card ${viewMode}`}>
      <div className="user-content">
        <h3>{user.name}</h3>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>City:</strong> {user.address?.city || 'N/A'}</p>
      </div>
      <button type="button" onClick={() => onDelete(user.id)}>
        Delete
      </button>
    </article>
  );
}

export default UserCard;
