const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const value = input.value.trim();

  if (value === "") {
    errorMessage.textContent = "Field tidak boleh kosong";
    input.classList.add("invalid");
    input.classList.remove("valid");
    return;
  }

  errorMessage.textContent = "";
  input.classList.remove("invalid");
  input.classList.add("valid");

  const newItem = document.createElement("li");
  newItem.textContent = value;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✖";
  deleteBtn.classList.add("delete-btn");
  newItem.appendChild(deleteBtn);

  list.appendChild(newItem);
  input.value = "";

  deleteBtn.addEventListener("click", function () {
    newItem.style.opacity = "0";
    newItem.style.transform = "translateX(20px)";
    setTimeout(() => newItem.remove(), 300);
  });
});
