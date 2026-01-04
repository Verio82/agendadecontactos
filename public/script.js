const API_URL = '/api/contacts'; // URL base para las solicitudes

const form = document.getElementById('contact-form');  //Formulario para agregar contactos
const contactsTable = document.getElementById('contacts-table');

//Funcion para obtener los contactos desde el back
async function fetchContacts() {
    const res = await fetch(API_URL); //Realiza una solicitud GET al back
    const contacts = await res.json() // Convierte la respuesta en un array
    renderContacts(contacts);
}

//Renderizamos los contactos en la tabla
function renderContacts(contacts) {
    contactsTable.innerHTML = contacts.map(contact => `
        <tr>
            <td>${contact.name}</td>
            <td>${contact.email}</td>
            <td>${contact.phone}</td>
            <td>
                <button class="delete-btn" onclick="deleteContact('${contact.id}')">Eliminar</button>
            </td>
        </tr>
        `).join('');
}

//Manejar el evento de enviar el formulario para agregar un contacto
form.addEventListener('submit', async (e) => {
    e.preventDefault(); //Evita que la pagina se recargue automaticamente
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;

    //Enviar la solicitud POST al back
    await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json'},
    body: JSON.stringify({ id: Date.now().toString(), name, email, phone}),
    });

    form.reset();
    fetchContacts();
});

//Funcion para eliminar un contacto
async function deleteContact(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchContacts();
}

fetchContacts(); //Cargar los contactos al iniciar la pagina