const downloadBtn = document.getElementById('download-btn');
const statusText = document.getElementById('status');
const usersContainer = document.getElementById('users-container');
function fetchUsers() {
    statusText.textContent = 'Loading...';
    fetch('https://randomuser.me/api/?results=5')
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then((data) => {
            statusText.textContent = 'success!';
            renderUsers(data.results);
        })
        .catch((error) => {
            statusText.textContent = 'Error loading data!';
            console.error('Помилка отримання даних:', error);
        });
}
function renderUsers(users) {
    usersContainer.innerHTML = '';
    users.forEach((user) => {
        const card = document.createElement('div');
        card.className = 'user-card';
        card.innerHTML = `
            <img src="${user.picture.large}" alt="User picture">
            <div class="user-info">
                <p><strong>Name:</strong> ${user.name.first} ${user.name.last}</p>
                <p><strong>Country:</strong> ${user.location.country}</p>
                <p><strong>Postcode:</strong> ${user.location.postcode}</p>
                <p><strong>Phone:</strong> ${user.phone}</p>
            </div>
        `;
        usersContainer.appendChild(card);
    });
}
downloadBtn.addEventListener('click', fetchUsers);