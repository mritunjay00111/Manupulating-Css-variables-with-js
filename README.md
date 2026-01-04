🎨 Update CSS Variables with JavaScript

This project demonstrates how to dynamically update CSS custom properties (variables) using vanilla JavaScript. Users can control spacing, blur, and base color in real time using input controls.

🚀 Live Features

Adjust image padding (spacing) using a range slider

Apply blur effect dynamically

Change the base color instantly

Real-time updates without page reload

Uses modern CSS variables and JavaScript event listeners

🧠 What You’ll Learn

How to define and use CSS variables (--spacing, --blur, --base)

How to access and update CSS variables with JavaScript

Handling input events (input and change)

Using data-* attributes for dynamic unit handling

📁 Project Structure
├── index.html
├── style.css
├── script.js
└── stars.jpg

🧩 How It Works

CSS variables are defined in :root

Input elements control spacing, blur, and color

JavaScript listens for input changes

CSS variables are updated using:

document.documentElement.style.setProperty()


The image updates instantly based on new values

📜 Code Snippet (Core Logic)
const input = document.querySelectorAll(".controls input");

function handleChange() {
  const suffix = this.dataset.sizing || "";
  document.documentElement.style.setProperty(
    `--${this.name}`,
    this.value + suffix
  );
}

input.forEach(input => {
  input.addEventListener("change", handleChange);
  input.addEventListener("input", handleChange);
});

🛠️ Technologies Used

HTML5

CSS3 (CSS Variables)

JavaScript (ES6)

▶️ How to Run

Download the repository

Open index.html in your browser

Move the sliders and pick a color 🎉

📸 Preview

The image updates live as you adjust spacing, blur, and color.

✨ Future Improvements

Add reset button

Add smooth transitions

Support multiple images

Mobile-friendly layout

📄 License

This project is open source and available for educational purpose.
