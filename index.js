
let emojiRowE = document.getElementById("emojiRow");
let dayMsgE = document.getElementById("dayMsg");
let selectedLevel = null;


emojiRowE.querySelectorAll('span').forEach(emoji => {
  emoji.onclick = () => {
    emojiRowE.querySelectorAll('span').forEach(e => e.classList.remove('selected'));
    emoji.classList.add('selected');
    selectedLevel = emoji.dataset.level;
  };
});



function sumbit() {
  
  const note = dayMsgE.value.trim();
  const emoji = emojiRowE.querySelector('.selected')?.textContent;
  if (!note || !selectedLevel) return alert("Something is Empty");


  const entry = `
    <div class="details-con" data-id="${Date.now()}">
      ${new Date().toLocaleString()}<br>
      Reaction: ${emoji} (Stage ${selectedLevel})<br>
      Feel: ${note}
      <button class="delete-btn">Delete</button>
    </div>
  `;

  details.innerHTML = entry + details.innerHTML;
  localStorage.setItem('logItem', details.innerHTML);
  dayMsgE.value = '';
  emojiRowE.querySelectorAll('span').forEach(e => e.classList.remove('selected'));
  selectedLevel = null;
  deleteItem();
}

function deleteItem() {
  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.onclick = () => {
      btn.parentElement.remove();
      localStorage.setItem('logItem', details.innerHTML || 'No entries yet.');
    };
  });
}

function clearAll() {
  if (confirm("Clear all entries?")) {
    localStorage.removeItem('logItem');
    details.innerHTML = 'No entries yet.';
  }
}


details.innerHTML = localStorage.getItem('logItem') || 'No entries yet.';
deleteItem();
