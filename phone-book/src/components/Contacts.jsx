import React from "react";

const Contacts = ({ contacts, deleteBtn }) => {
    return (
        <ul>
            {contacts.map(({name, id, number}) => (
                <li id={id}>
                    {name}: {number} <button onClick={() => deleteBtn(id)}>Delete</button>
                </li>
            ))}
        </ul>
    )
}

export default Contacts
