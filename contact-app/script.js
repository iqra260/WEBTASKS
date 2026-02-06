let contacts = [];
let editIndex = null;

const contactForm = document.getElementById('contactForm');
const contactsTableBody = document.querySelector('#contactsTable tbody');

function renderContacts() {
    contactsTableBody.innerHTML = '';
    contacts.forEach((contact, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${contact.name}</td>
            <td>${contact.email}</td>
            <td>${contact.phone}</td>
            <td>
                <button class="btn btn-sm btn-edit me-2" onclick="editContact(${index})">Edit</button>
                <button class="btn btn-sm btn-delete" onclick="deleteContact(${index})">Delete</button>
            </td>
        `;
        contactsTableBody.appendChild(row);
    });
}

contactForm.onsubmit = function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();

    if (editIndex === null) {
        contacts.push({ name, email, phone });
    } else {
        contacts[editIndex] = { name, email, phone };
        editIndex = null;
        contactForm.querySelector('button[type="submit"]').textContent = 'Add';
    }
    contactForm.reset();
    renderContacts();
};

window.editContact = function(index) {
    const contact = contacts[index];
    document.getElementById('name').value = contact.name;
    document.getElementById('email').value = contact.email;
    document.getElementById('phone').value = contact.phone;
    editIndex = index;
    contactForm.querySelector('button[type="submit"]').textContent = 'Update';
};

window.deleteContact = function(index) {
    if (confirm('Are you sure you want to delete this contact?')) {
        contacts.splice(index, 1);
        renderContacts();
        if (editIndex === index) {
            contactForm.reset();
            editIndex = null;
            contactForm.querySelector('button[type="submit"]').textContent = 'Add';
        }
    }
};

renderContacts();
