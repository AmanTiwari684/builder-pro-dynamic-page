// Local Storage Persistence [cite: 12]
let blocksData = JSON.parse(localStorage.getItem('assignment3Data')) || [];

function addBlock(type) {
    const newBlock = {
        id: Date.now(),
        type: type,
        content: type === 'header' ? 'Project Title' : 
                 type === 'image' ? 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800' : 
                 type === 'markdown' ? '### Markdown Preview\n- Feature 1\n- Feature 2' :
                 'Start typing your amazing content here...'
    };
    blocksData.push(newBlock);
    render();
    saveData();
}

function saveData() {
    localStorage.setItem('assignment3Data', JSON.stringify(blocksData)); // Persistence [cite: 12]
}

function updateContent(index, value) {
    blocksData[index].content = value;
    saveData();
}

function move(index, direction) {
    if (index + direction < 0 || index + direction >= blocksData.length) return;
    const temp = blocksData[index];
    blocksData[index] = blocksData[index + direction];
    blocksData[index + direction] = temp;
    render();
    saveData();
}

function deleteBlock(index) {
    if(confirm("Delete this block?")) {
        blocksData.splice(index, 1);
        render();
        saveData();
    }
}

function render() {
    const canvas = document.getElementById('canvas');
    canvas.innerHTML = '';

    if(blocksData.length === 0) {
        canvas.innerHTML = '<div style="text-align:center; color:#94a3b8; margin-top:100px;">Canvas is empty. Add a block to begin!</div>';
    }

    blocksData.forEach((block, index) => {
        const div = document.createElement('div');
        div.className = 'block';

        let contentHTML = '';
        if (block.type === 'header') {
            contentHTML = `<input type="text" value="${block.content}" oninput="updateContent(${index}, this.value)" placeholder="Header">`;
        } else if (block.type === 'text') {
            contentHTML = `<textarea oninput="updateContent(${index}, this.value)" placeholder="Your text here...">${block.content}</textarea>`;
        } else if (block.type === 'markdown') {
            contentHTML = `<p style="font-size:11px; color:#6366f1; font-weight:bold; margin-bottom:8px;">MARKDOWN PREVIEW MODE</p>
                           <textarea class="markdown-editor" oninput="updateContent(${index}, this.value)">${block.content}</textarea>`;
        } else if (block.type === 'image') {
            contentHTML = `<img src="${block.content}" style="width:100%; border-radius:12px; margin-bottom:10px;" onerror="this.src='https://via.placeholder.com/800x400?text=Invalid+Image+URL'">
                           <input type="text" style="font-size:12px; font-weight:400; color:#6366f1;" value="${block.content}" oninput="updateContent(${index}, this.value)" placeholder="Paste Image URL">`;
        }

        div.innerHTML = `
            ${contentHTML}
            <div class="controls">
                <button title="Move Up" onclick="move(${index}, -1)">↑</button>
                <button title="Move Down" onclick="move(${index}, 1)">↓</button>
                <button title="Delete" style="color:#ef4444" onclick="deleteBlock(${index})">✕</button>
            </div>
        `;
        canvas.appendChild(div);
    });
}

render();