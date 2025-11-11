let books = JSON.parse(localStorage.getItem('books')) || [];
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    function saveData() {
      localStorage.setItem('books', JSON.stringify(books));
      localStorage.setItem('cart', JSON.stringify(cart));
    }

    function addBook() {
      const title = document.getElementById('title').value.trim();
      const author = document.getElementById('author').value.trim();
      const price = parseFloat(document.getElementById('price').value);
      const category = document.getElementById('category').value;

      if (!title || !author || !price || !category) {
        alert("Please fill all fields!");
        return;
      }

      books.push({ title, author, price, category });
      saveData();
      displayBooks();

      document.getElementById('title').value = '';
      document.getElementById('author').value = '';
      document.getElementById('price').value = '';
      document.getElementById('category').value = '';
    }

    function displayBooks() {
      const search = document.getElementById('search').value.toLowerCase();
      const filterCategory = document.getElementById('filterCategory').value;
      const minPrice = parseFloat(document.getElementById('minPrice').value) || 0;
      const maxPrice = parseFloat(document.getElementById('maxPrice').value) || Infinity;

      const filtered = books.filter(b => 
        (b.title.toLowerCase().includes(search) || b.author.toLowerCase().includes(search)) &&
        (filterCategory === '' || b.category === filterCategory) &&
        b.price >= minPrice && b.price <= maxPrice
      );

      const table = document.getElementById('bookTable');
      table.innerHTML = '';
      filtered.forEach((b, index) => {
        const row = `
          <tr>
            <td>${b.title}</td>
            <td>${b.author}</td>
            <td>₹${b.price}</td>
            <td>${b.category}</td>
            <td>
              <button onclick="addToCart(${index})">Add to Cart</button>
            </td>
          </tr>`;
        table.innerHTML += row;
      });
      displayCart();
    }

    function addToCart(index) {
      const book = books[index];
      cart.push(book);
      saveData();
      displayCart();
    }

    function displayCart() {
      const list = document.getElementById('cartList');
      list.innerHTML = cart.map(c => `<li>${c.title} - ₹${c.price}</li>`).join('');
    }

    function clearAll() {
      if (confirm("Are you sure you want to clear all data?")) {
        books = [];
        cart = [];
        saveData();
        displayBooks();
        displayCart();
      }
    }

    displayBooks();