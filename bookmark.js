let arr = {};
const urls = document.getElementById("urls"); 
const enter = document.getElementById("enter");
const fav = document.getElementById("fav");
enter.addEventListener('click', () => {
  alert("enter succesfully");
  const nameid = prompt("enter name of your bookmark:");
  arr[nameid] = urls.value;
  console.log(arr);
  const button = document.createElement("button");
  button.id = nameid;
  button.textContent = nameid;
  // Attach click event immediately
  button.addEventListener("click", () => {
    window.location.href = arr[nameid]; // open in same tab
  });
  fav.appendChild(button);
});
