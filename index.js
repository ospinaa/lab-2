const form = document.getElementById("postForm");
const postsContainer = document.getElementById("postsContainer");
let posts = [];

function renderPosts() {
  postsContainer.innerHTML = "";
  posts.forEach((post) => renderPost(post));
}

function renderPost({ title, description, imageUrl }) {
  console.log("Mostrando imagen:", imageUrl); // debug

  const post = document.createElement("div");
  post.classList.add("post");

  post.innerHTML = `
    <img src="${imageUrl}" alt="${title}" onerror="this.src='https://via.placeholder.com/400x200?text=Imagen+No+Disponible'">
    <div class="post-content">
      <h2>${title}</h2>
      <p>${description}</p>
      <button class="delete-btn">Eliminar</button>
    </div>
  `;

  post.querySelector(".delete-btn").addEventListener("click", () => {
    deletePost(title);
    post.remove();
  });

  postsContainer.appendChild(post);
}

function deletePost(title) {
  posts = posts.filter((p) => p.title !== title);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const imageUrl = document.getElementById("imageUrl").value.trim();

  if (!title || !description || !imageUrl) {
    alert("Por favor completa todos los campos");
    return;
  }

  const newPost = { title, description, imageUrl };
  posts.push(newPost);

  renderPost(newPost);
  form.reset();
});
