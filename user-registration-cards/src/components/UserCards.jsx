import "./UserCards.css";
export function UserCards({ users }) {
    function deleteUser(indexToRemove) {
        console.log("Delete clicked for index:", indexToRemove);
    }
    return(
        <div className="cards-container">
            {users.map((user, index) => (
                <div className="product-card" key={index}>
                    <h2>Name: {user.name}</h2>
                    <p className="email">Email: {user.email}</p>
                    <p className="designation">Designation: {user.designation}</p>
                    <p className="about">About: {user.about}</p>
                    <button onClick={() => deleteUser(index)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}