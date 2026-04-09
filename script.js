const scriptURL = 'https://script.google.com/macros/s/AKfycbyUgwCetxWhsmwOaWr2ZPZU8Qi_V4K6l-rJfbdfEQDFxqf2seL5ys10FD62H808Q62F6w/exec'; // <--- PASTE YOUR NEW URL HERE
const form = document.getElementById('salaryForm');
const btn = document.getElementById('submitBtn');
const msg = document.getElementById('msg');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // 1. UI Loading State
  btn.disabled = true;
  btn.innerText = "Recording...";
  msg.innerText = "Sending to Google Sheets...";
  msg.style.color = "#b0b0b0";

  // 2. Prepare Data
  const formData = new FormData(form); 
  // Note: Using new FormData(form) automatically picks up 'source', 'amount', and 'notes' 
  // as long as your HTML <input> tags have those 'name' attributes.

  // 3. Post to Google Sheets
  fetch(scriptURL, { 
    method: 'POST', 
    body: formData
  })
    .then(response => {
      // Success UI
      msg.innerText = "✅ Successfully Recorded!";
      msg.style.color = "#00c853";
      form.reset();
      
      btn.disabled = false;
      btn.innerText = "Record Entry";
      
      setTimeout(() => { msg.innerText = ""; }, 3000);
    })
    .catch((error) => {
      // Error UI
      console.error('Error!', error.message);
      msg.innerText = "❌ Error: Connection Failed";
      msg.style.color = "#ff5252";
      btn.disabled = false;
      btn.innerText = "Try Again";
    });
});