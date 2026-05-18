document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.tab');
    const fileItems = document.querySelectorAll('.file-item');
    const editorPanes = document.querySelectorAll('.editor-pane');
    
    const htmlTextarea = document.querySelector('#html-editor textarea');
    const cssTextarea = document.querySelector('#css-editor textarea');
    const jsTextarea = document.querySelector('#js-editor textarea');
    
    const runBtn = document.getElementById('run-btn');
    const previewIframe = document.getElementById('preview-iframe');
    const langStatus = document.getElementById('lang-status');

    // Function to switch tabs
    function switchTab(targetId) {
        // Update Tabs
        tabs.forEach(tab => {
            if (tab.dataset.target === targetId) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });

        // Update Sidebar Files
        fileItems.forEach(item => {
            if (item.dataset.target === targetId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Update Editor Panes
        editorPanes.forEach(pane => {
            if (pane.id === targetId) {
                pane.classList.add('active');
                // Update status bar language
                if(targetId === 'html-editor') langStatus.textContent = 'HTML';
                else if(targetId === 'css-editor') langStatus.textContent = 'CSS';
                else if(targetId === 'js-editor') langStatus.textContent = 'JavaScript';
            } else {
                pane.classList.remove('active');
            }
        });
    }

    // Add Event Listeners for Tabs
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            switchTab(tab.dataset.target);
        });
    });

    // Add Event Listeners for Sidebar File Items
    fileItems.forEach(item => {
        item.addEventListener('click', () => {
            switchTab(item.dataset.target);
        });
    });

    // Run Code Functionality
    function runCode() {
        const htmlCode = htmlTextarea.value;
        const cssCode = cssTextarea.value;
        const jsCode = jsTextarea.value;

        // Create the iframe document structure
        const combinedCode = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Preview</title>
    <style>
        ${cssCode}
    </style>
</head>
<body>
    ${htmlCode}
    <script>
        try {
            ${jsCode}
        } catch(e) {
            console.error("JavaScript Error: ", e);
        }
    <\/script>
</body>
</html>
        `;

        // Write the combined code to the iframe
        const previewDoc = previewIframe.contentWindow.document;
        previewDoc.open();
        previewDoc.write(combinedCode);
        previewDoc.close();
    }

    // Run when button is clicked
    runBtn.addEventListener('click', runCode);

    // Initial Run to clear the iframe and maybe show something
    htmlTextarea.value = '<h1>Hello, World!</h1>\n<p>Start coding to see your preview.</p>\n<button id="alert-btn">Click Me!</button>';
    cssTextarea.value = 'body {\n    font-family: system-ui, sans-serif;\n    text-align: center;\n    margin-top: 50px;\n}\n\nh1 {\n    color: #007acc;\n}\n\nbutton {\n    padding: 8px 16px;\n    background: #007acc;\n    color: white;\n    border: none;\n    border-radius: 4px;\n    cursor: pointer;\n}';
    jsTextarea.value = 'document.getElementById("alert-btn").addEventListener("click", () => {\n    alert("Button clicked! JavaScript is working.");\n});';
    runCode();
    
    // Optional: Add keyboard shortcut (Ctrl/Cmd + Enter) to run code
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            runCode();
            e.preventDefault();
        }
    });
    
    // Auto-indent for textarea (simple version)
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(textarea => {
        textarea.addEventListener('keydown', function(e) {
            if (e.key == 'Tab') {
                e.preventDefault();
                var start = this.selectionStart;
                var end = this.selectionEnd;
                // set textarea value to: text before caret + tab + text after caret
                this.value = this.value.substring(0, start) +
                    "    " + this.value.substring(end);
                // put caret at right position again
                this.selectionStart = this.selectionEnd = start + 4;
            }
        });
    });
});
