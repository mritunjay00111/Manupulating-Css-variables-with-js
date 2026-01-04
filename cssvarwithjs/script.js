const input = document.querySelectorAll(".controls input");

function handleChange(){
    console.log(this.value);
    const suffix = this.dataset.sizing || ""
    console.log(suffix);
    document.documentElement.style.setProperty(`--${this.name}`,this.value + suffix);
}

input.forEach((input) => {
  input.addEventListener("change", handleChange);
  input.addEventListener("input",handleChange);
});
