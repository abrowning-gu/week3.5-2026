document.getElementById("formsubmit").addEventListener("click", async function (e) {
  e.preventDefault(); 
  // Get input values
  const email = document.getElementById("email").value;
  const password = document.getElementById("pwd").value;
  const messages = document.getElementById("messages");
  messages.innerHTML = "";
  
 
    const request = new Request(window.location +'api/login', {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: email,
        pwd: password
      })
    })
     try {
    const response = await fetch(request);
    const data = await response.json();


    if (data.valid ==true) {
        showMessage(messages,"Login was successful","success");
    } else {
        showMessage(messages,"Login failed: " + (data.message || "Unknown error"),"fail")
    }
  } catch (error) {
    console.error("Error:", error);
    alert("An error occurred while logging in.");
  }
});
//fade in message show for a period then fade out again removing text content.
function showMessage(el, text, type) {
  el.textContent = text;
  el.classList.remove("success", "fail");
  el.classList.add(type);
  el.classList.add("show");

  // Wait 3 seconds, then fade
  setTimeout(() => {
    el.classList.remove("show"); 

    setTimeout(() => {
      el.textContent = "";
      el.classList.remove("success", "fail");
    }, 1000);

  }, 4000);
}