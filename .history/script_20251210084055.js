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
const userId_last = "lab_fetch_last_user_id";
const data_memory = "lab_fetch_posts_data";


// TODO 1:
// Función para actualizar el estado en el área de estado
const updateStatus = (message, type = 'default') => {
    const statusMessage = statusArea.querySelector('.status-message');
    statusMessage.textContent = message;
    statusMessage.className = 'status-message'; 

    if (type === 'loading') {
        statusMessage.classList.add('status-message--loading');
    } else if (type === 'error') {
        statusMessage.classList.add('status-message--error');
    } else if (type === 'success') {
        statusMessage.classList.add('status-message--success');
    }
};

const displayPosts = (posts) => {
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
        const messageItem = document.createElement('li');
        messageItem.className = 'post-item';
        messageItem.textContent = 'No se encontraron publicaciones para este usuario.';
        postsList.appendChild(messageItem);
    }
};


const fetchPosts = async (userId) => {
    const URL = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`;

    try {
        updateStatus(`Cargando publicaciones para el usuario ${userId}...`, 'loading');
        const response = await fetch(URL);

        if (!response.ok) {
            // Lanza un error si la respuesta HTTP no es 200-299
            throw new Error(`Error en la petición: ${response.status} ${response.statusText}`);
        }

        const posts = await response.json();

        if (rememberUserCheckbox.checked) {  // si recuerda el userID
            localStorage.setItem(userId_last, userId);
            mensaje_guardado_id = `ID: ${userId} guardado para la próxima visita.`;
        } else {
            localStorage.removeItem(userId_last);
            mensaje_guardado_id = `ID: ${userId} no se guardará.`;
        }

        if (mensaje_guardado_id) {
            updateStatus(mensaje_guardado_id, 'default'); 
        }
        
        displayPosts(posts);
        setTimeout(() => {
            updateStatus(`Éxito: Se cargaron ${posts.length} publicaciones para el usuario ${userId}.`, 'success');
        }, 3000);

    } catch (error) {
        console.error("Hubo un problema con la operación fetch:", error);
        updateStatus(`Error al cargar: ${error.message}`, 'error');
        postsList.innerHTML = '';
        localStorage.removeItem(data_memory
        
        );
    }
};

// Manejar el evento "submit" del formulario.
postForm.addEventListener('submit', (event) => {
    event.preventDefault(); 

    const userId = parseInt(userIdInput.value, 10);
    const min_id = 1;
    const maxId = 10;

    // Validar que esté entre 1 y 10 (o mostrar mensaje de error).
    if (isNaN(userId) || userId < min_id || userId > maxId) {
        updateStatus(`Error: El ID de usuario debe ser un número entre ${min_id} y ${maxId}.`, 'error');
        return; 
    }

    // Llamar a una función que haga la petición fetch a la API.
    fetchPosts(userId);
});

window.addEventListener("DOMContentLoaded", () => {
    const userId_last = localStorage.getItem(userId_last);
    
    if (userId_last) {
        userIdInput.value = userId_last;
        rememberUserCheckbox.checked = true;
    }

    // b) Leer de localStorage los posts guardados (si existen) y mostrarlos en la lista.
    const savedPostsJSON = localStorage.getItem(data_memory
    
    );
    
    if (savedPostsJSON) {
        try {
            const savedPosts = JSON.parse(savedPostsJSON);
            if (savedPosts && savedPosts.length > 0) {
                displayPosts(savedPosts); 
                updateStatus(`Datos cargados desde el historial (usuario ${savedPosts[0].userId}).`, 'success');
            }
        } catch (e) {
            console.error("Error al parsear posts de localStorage:", e);
            localStorage.removeItem(data_memory
            
            ); // Limpiar datos corruptos
        }
    }
});

// TODO 6:
// Agregar un evento al botón "Limpiar resultados" que:
clearResultsBtn.addEventListener('click', () => {
    postsList.innerHTML = '';
    updateStatus("Aún no se ha hecho ninguna petición.", 'default');
    localStorage.removeItem(data_memory
    
    );
});






































// TODO 2:
// Manejar el evento "submit" del formulario.
// - Prevenir el comportamiento por defecto.
// - Leer el valor de userId.
// - Validar que esté entre 1 y 10 (o mostrar mensaje de error).
// - Actualizar el área de estado a "Cargando..." con una clase de loading.
// - Llamar a una función que haga la petición fetch a la API.

// TODO 3:
// Implementar una función async que reciba el userId y:
// - Arme la URL: https://jsonplaceholder.typicode.com/posts?userId=VALOR
// - Use fetch para hacer la petición GET.
// - Valide que la respuesta sea ok (response.ok).
// - Convierta la respuesta a JSON.
// - Actualice el área de estado a "Éxito" o similar.
// - Muestre los resultados en la lista usando otra función (ver TODO 4).
// - Maneje errores (try/catch) y muestre mensaje de error en statusArea.

// TODO 4:
// Crear una función que reciba un arreglo de publicaciones y:
// - Limpie cualquier resultado previo en postsList.
// - Para cada post, cree un <li> con clase "post-item".
// - Dentro agregue un título (h3 o p con clase "post-title") y el cuerpo (p con clase "post-body").
// - Inserte los elementos en el DOM.
// - IMPORTANTE: Después de mostrar los posts, guardarlos en localStorage usando la clave data_memory
//.
//   Recuerda que localStorage solo guarda strings, así que usa JSON.stringify() para convertir el arreglo.

// TODO 5:
// Si el checkbox "rememberUser" está marcado cuando se hace una consulta
// exitosa, guardar el userId en localStorage. Si no, limpiar ese valor.

// TODO 6:
// Agregar un evento al botón "Limpiar resultados" que:
// - Vacíe la lista de publicaciones.
// - Restablezca el mensaje de estado a "Aún no se ha hecho ninguna petición."
// - Elimine los posts guardados en localStorage (usando la clave data_memory
//).

