// Wait until the page loads
document.addEventListener("DOMContentLoaded", () => {
  console.log("Script loaded successfully ✅");

  // Show a welcome message (optional)
  const header = document.querySelector("header");
  const welcomeMsg = document.createElement("p");
  welcomeMsg.textContent = "Welcome! Explore and share these study resources with your friends.";
  welcomeMsg.style.fontSize = "0.9rem";
  welcomeMsg.style.color = "#f1c40f";
  header.appendChild(welcomeMsg);

  // --- Search functionality ---
  const searchBox = document.createElement("input");
  searchBox.type = "text";
  searchBox.placeholder = "Search resources...";
  searchBox.style.width = "100%";
  searchBox.style.padding = "8px";
  searchBox.style.marginBottom = "15px";
  searchBox.style.border = "1px solid #ccc";
  searchBox.style.borderRadius = "5px";

  // Insert search box at the top of <main>
  const main = document.querySelector("main");
  main.insertBefore(searchBox, main.firstChild);

  // Filter list items as user types
  searchBox.addEventListener("input", () => {
    const filter = searchBox.value.toLowerCase();
    document.querySelectorAll("ul li").forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(filter) ? "" : "none";
    });
  });

  // Highlight links on click
  document.querySelectorAll("ul li a").forEach(link => {
    link.addEventListener("click", () => {
      alert(`Opening: ${link.textContent}`);
    });
  });
});
