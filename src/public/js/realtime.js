const socket = io();

const productList = document.getElementById('productList');

socket.on('productList', products => {
  productList.innerHTML = '';
  products.forEach(p => {
    const li = document.createElement('li');
    li.textContent = `${p.title} - $${p.price}`;
    productList.appendChild(li);
  });
});

document.getElementById('addForm').addEventListener('submit', e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  socket.emit('addProduct', data);
  e.target.reset();
});

document.getElementById('deleteForm').addEventListener('submit', e => {
  e.preventDefault();
  const id = new FormData(e.target).get('id');
  socket.emit('deleteProduct', id);
  e.target.reset();
});