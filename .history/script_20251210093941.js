// script.js
// Archivo base para el laboratorio.
// NO deben modificar el HTML ni el CSS, solo trabajar aquí.

// API pública: JSONPlaceholder
// Documentación: https://jsonplaceholder.typicode.com/ (solo lectura)
// Ejemplo de endpoint que usaremos:
//   https://jsonplaceholder.typicode.com/posts?userId=1

// Paso 1: Referencias a elementos del DOM (ya tienes los IDs definidos en index.html).
const postForm = document.getElementById("postForm");
const userIdInput = document.getElementById("userIdInput");
const rememberUserCheckbox = document.getElementById("rememberUser");
const statusArea = document.getElementById("statusArea");
const postsList = document.getElementById("postsList");
const clearResultsBtn = document.getElementById("clearResultsBtn");

// Claves para localStorage
const userId_last_data = "lab_fetch_last_user_id";
const data_memory = "lab_fetch_posts_data";

// Función para actualizar el estado en el área de estado
const update_status = (message, type = 'default') => {
    const status_messages = statusArea.querySelector('.status-message');
    status_messages.textContent = message;
    status_messages.className = 'status-message'; 

    if (type === 'loading') {
        status_messages.classList.add('status-message--loading');
    } else if (type === 'error') {
        status_messages.classList.add('status-message--error');
    } else if (type === 'success') {
        status_messages.classList.add('status-message--success');
    }
};

const RenderPost = (posts) => {
    // Limpiar cualquier resultado previo
    postsList.innerHTML = ''; 

    if (posts && posts.length > 0) {
        posts.forEach(post => {
            const listItem = document.createElement('li');
            listItem.className = 'post-item';
            
            const titleElement = document.createElement('p'); 
            titleElement.className = 'post-title';
            titleElement.textContent = post.title;

            const bodyElement = document.createElement('p');
            bodyElement.className = 'post-body';
            bodyElement.textContent = post.body;

            listItem.appendChild(titleElement);
            listItem.appendChild(bodyElement);
            postsList.appendChild(listItem);
        });

        // Guardar los posts en localStorage
        try {
            localStorage.setItem(data_memory, JSON.stringify(posts));
        } catch (e) {
            console.error("Error al guardar posts en localStorage:", e);
        }
    } else {
        const message_item = document.createElement('li');
        message_item.className = 'post-item';
        message_item.textContent = 'No se encontraron publicaciones para este usuario.';
        postsList.appendChild(message_item);
    }
};


const fetchPosts = async (userId) => {
    const URL = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`;

    try {
        update_status(`Cargando publicaciones para el usuario ${userId}...`, 'loading');
        const response = await fetch(URL);

        if (!response.ok) {
            // Lanza un error si la respuesta HTTP no es 200-299
            throw new Error(`Error en la petición: ${response.status} ${response.statusText}`);
        }

        const posts = await response.json();

        if (rememberUserCheckbox.checked) {  // si recuerda el userID
            localStorage.setItem(userId_last_data, userId);
            mensaje_guardado_id = 'ID: ${userId} guardado para la próxima visita.';
        } else {
            localStorage.removeItem(userId_last_data);
            mensaje_guardado_id = 'ID: ${userId} no se guardará.';
        }

        RenderPost(posts);

        update_status(`Éxito: Se cargaron ${posts.length} publicaciones para el usuario ${userId}.`, 'success');

        setTimeout(() => {
            update_status(`'Éxito: Se cargaron ${posts.length} publicaciones para el usuario ${userId}.`, 'success');
        }, 3000);

    } catch (error) {
        update_status(`Error al cargar: ${error.message}`, 'error');
        
        postsList.innerHTML = '';
        localStorage.removeItem(data_memory);
        
        setTimeout(() => {
            update_status("Aún no se ha hecho ninguna petición.", 'default');
        }, 3000);
        postsList.innerHTML = '';
        localStorage.removeItem(data_memory);
    }
};

// Submit
postForm.addEventListener('submit', (event) => {
    event.preventDefault(); 

    const user_id = parseInt(userIdInput.value, 10);
    const min_id = 1;
    const max_id = 10;

    // Validar que esté entre 1 y 10 (o mostrar mensaje de error)
    if (isNaN(user_id) || user_id < min_id || user_id > max_id) {
        update_status(`Error: El ID de usuario debe ser un número entre ${min_id} y ${max_id}.`, 'error');
        return; 
    }

    // Llamar a una función que haga la petición fetch a la API
    fetchPosts(user_id);
});

window.addEventListener("DOMContentLoaded", () => {
    const userId_last = localStorage.getItem(userId_last_data);
    
    if (userId_last) {
        userIdInput.value = userId_last;
        rememberUserCheckbox.checked = true;
    }

    const savedPostsJSON = localStorage.getItem(data_memory);
    
    if (savedPostsJSON) {
        try {
            const savedPosts = JSON.parse(savedPostsJSON);
            if (savedPosts && savedPosts.length > 0) {
                RenderPost(savedPosts); 
                update_status(`Datos cargados desde el historial (usuario ${savedPosts[0].userId}).`, 'success');
            }
        } catch (e) {
            console.error("Error al parsear posts de localStorage:", e);
            localStorage.removeItem(data_memory); 
        }
    }
});

// Limpiar resultados
clearResultsBtn.addEventListener('click', () => {
    postsList.innerHTML = '';
    update_status("Aún no se ha hecho ninguna petición.", 'default');
    localStorage.removeItem(data_memory);
});


































