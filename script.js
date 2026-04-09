const scriptURL = 'https://script.google.com/macros/s/AKfycbyUgwCetxWhsmwOaWr2ZPZU8Qi_V4K6l-rJfbdfEQDFxqf2seL5ys10FD62H808Q62F6w/exec';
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
  const formData = new FormData();
  formData.append('source', document.getElementById('source').value);
  formData.append('amount', document.getElementById('amount').value);
  formData.append('notes', document.getElementById('notes').value);

  // 3. Post to Google Sheets
  fetch(scriptURL, { 
    method: 'POST', 
    body: formData,
    mode: 'no-cors' // Use this if you get CORS errors; it allows the data through
  })
    .then(() => {
      // 4. Success UI
      msg.innerText = "✅ Successfully Recorded!";
      msg.style.color = "#00c853";
      form.reset();
      
      // Reset button
      btn.disabled = false;
      btn.innerText = "Record Entry";
      
      // Clear success message after 3 seconds
      setTimeout(() => { msg.innerText = ""; }, 3000);
    })
    .catch((error) => {
      // 5. Error UI
      msg.innerText = "❌ Error: " + error.message;
      msg.style.color = "#ff5252";
      btn.disabled = false;
      btn.innerText = "Try Again";
    });
});