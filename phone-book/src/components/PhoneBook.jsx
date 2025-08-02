import React from "react";
import { nanoid } from 'nanoid'
import styles from '../styles/PhoneBook.module.css'

const Phonebook = ({ name, number, sub, changeN, changeNum }) => {
    return (
        <form className={styles.form} action="" onSubmit={sub}>
                <label className={styles.label} htmlFor="name">Name</label>
                <input
                className={styles.input}
                onChange={changeN}
                  type="text"
                  name="name"
                  value={name}
                  pattern="^[a-zA-Zа-яА-Я]+(([' -][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
                  title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
                  required
                />
                <label className={styles.label} htmlFor="number">Number</label>
                <input
                   className={styles.input}
                   onChange={changeNum}
                   type="tel"
                   name="number"
                   value={number}
                   pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
                   title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
                   required
                />
                <button className={styles.btn} type="submit">Add contact</button>
            </form>  
    )
}

export default Phonebook
