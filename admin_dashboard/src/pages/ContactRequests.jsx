import React, { useEffect, useState } from "react";
import axios from "axios";
import { Search, Trash, Eye } from "react-bootstrap-icons";

import "../assets/css/pages/ContactRequests.css";

const API_URL = "http://localhost:8080/api/contact";

const ContactRequests = () => {
    const [contacts, setContacts] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // =========================
    // GET CONTACT REQUESTS
    // =========================

    const fetchContacts = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(
                `${API_URL}/getContacts`
            );

            console.log("Contact Requests:", response.data);

            setContacts(response.data.data);

        } catch (error) {
            console.error(
                "Error fetching contact requests:",
                error
            );

            setError(
                "Unable to load contact requests."
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);


    // =========================
    // DELETE REQUEST
    // =========================

    const deleteContact = async (id) => {
    const confirmDelete = window.confirm(
        "Are you sure you ant to delete this contact request?"
    );

    if (!confirmDelete) return;

    try {
        await axios.delete(
            `${API_URL}/deleteContact/${id}`
        );

        setContacts((prevContacts) =>
            prevContacts.filter(
                (contact) => contact._id !== id
            )
        );

        alert("Contact request deleted successfully!");

    } catch (error) {
        console.error(
            "Error deleting contact:",
            error
        );

        alert("Failed to delete contact request.");
    }
};


    // =========================
    // SEARCH
    // =========================

    const filteredContacts = contacts.filter((contact) => {
        const searchText = search.toLowerCase();

        return (
            contact.name
                ?.toLowerCase()
                .includes(searchText) ||

            contact.email
                ?.toLowerCase()
                .includes(searchText) ||

            contact.mobileNo
                ?.toLowerCase()
                .includes(searchText) ||

            contact.subject
                ?.toLowerCase()
                .includes(searchText) ||

            contact.message
                ?.toLowerCase()
                .includes(searchText)
        );
    });


    // =========================
    // VIEW MESSAGE
    // =========================

    const viewMessage = (contact) => {
        window.alert(
            `Name: ${contact.name || "N/A"}

Email: ${contact.email || "N/A"}

Mobile: ${contact.mobileNo || "N/A"}

Subject: ${contact.subject || "N/A"}

Message:

${contact.message || "N/A"}`
        );
    };


    return (
        <div className="contact-requests">

            {/* =========================
                HEADER
            ========================= */}

            <div className="contact-header">

                <div>
                    <h1>Contact Requests</h1>

                    <p>
                        View and manage messages submitted
                        through the Campus2Industry contact form.
                    </p>
                </div>

                <div className="contact-count">

                    <span>Total Requests</span>

                    <strong>
                        {contacts.length}
                    </strong>

                </div>

            </div>


            {/* =========================
                ERROR
            ========================= */}

            {error && (
                <div className="contact-error">
                    {error}
                </div>
            )}


            {/* =========================
                MAIN CARD
            ========================= */}

            <div className="contact-card">

                {/* Card Header */}

                <div className="contact-card-header">

                    <div>
                        <h2>Contact Messages</h2>

                        <p>
                            Requests received from website visitors.
                        </p>
                    </div>


                    {/* Search */}

                    <div className="contact-search">

                        <Search size={18} />

                        <input
                            type="text"
                            placeholder="Search requests..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>

                </div>


                {/* =========================
                    LOADING
                ========================= */}

                {loading ? (

                    <div className="contact-loading">
                        Loading contact requests...
                    </div>


                ) : filteredContacts.length === 0 ? (

                    /* =========================
                       EMPTY
                    ========================= */

                    <div className="no-contacts">

                        <h3>No Contact Requests</h3>

                        <p>
                            {search
                                ? "No requests match your search."
                                : "There are currently no contact requests."
                            }
                        </p>

                    </div>


                ) : (

                    /* =========================
                       TABLE
                    ========================= */

                    <div className="contact-table-wrapper">

                        <table className="contact-table">

                            <thead>

                                <tr>
                                    <th>#</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Mobile No.</th>
                                    <th>Subject</th>
                                    <th>Message</th>
                                    <th>Actions</th>
                                </tr>

                            </thead>


                            <tbody>

                                {filteredContacts.map(
                                    (contact, index) => (

                                        <tr key={contact._id}>

                                            <td>
                                                {index + 1}
                                            </td>

                                            <td className="contact-name">
                                                {contact.name || "N/A"}
                                            </td>

                                            <td>
                                                {contact.email || "N/A"}
                                            </td>

                                            <td>
                                                {contact.mobileNo || "N/A"}
                                            </td>

                                            <td>
                                                {contact.subject || "N/A"}
                                            </td>

                                            <td className="message-cell">
                                                {contact.message || "N/A"}
                                            </td>

                                            <td>

                                                <div className="contact-actions">

                                                    {/* View */}

                                                    <button
                                                        type="button"
                                                        className="view-btn"
                                                        title="View Message"
                                                        onClick={() =>
                                                            viewMessage(contact)
                                                        }
                                                    >
                                                        <Eye size={17} />
                                                    </button>


                                                    {/* Delete */}

                                                    <button
                                                        type="button"
                                                        className="delete-btn"
                                                        title="Delete Request"
                                                        onClick={() =>
                                                            deleteContact(
                                                                contact._id
                                                            )
                                                        }
                                                    >
                                                        <Trash size={17} />
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    )
                                )}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
};

export default ContactRequests;