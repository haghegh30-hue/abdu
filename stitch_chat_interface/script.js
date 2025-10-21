document.addEventListener('DOMContentLoaded', () => {
    const views = {
        chat: document.getElementById('chat-view'),
        search: document.getElementById('search-view'),
        file: document.getElementById('file-view'),
        settings: document.getElementById('settings-view'),
    };

    const buttons = {
        // Chat view buttons
        settingsButton: document.getElementById('settings-button'),
        openFileButton: document.getElementById('open-file-button'),
        sendButton: document.getElementById('send-button'),
        searchInput: document.getElementById('search-input'),

        // Search view buttons
        backToChatButton: document.getElementById('back-to-chat-button'),
        viewFileButtons: document.querySelectorAll('.view-file-button'),

        // File view buttons
        backToSearchButton: document.getElementById('back-to-search-button'),

        // Settings view buttons
        backToChatFromSettingsButton: document.getElementById('back-to-chat-from-settings-button'),
    };

    const settingsModal = {
        modal: document.getElementById('settings-modal'),
        closeButton: document.getElementById('close-modal'),
        cancelButton: document.getElementById('cancel-settings'),
    };

    function showView(viewName) {
        Object.values(views).forEach(view => view.classList.add('hidden'));
        if (views[viewName]) {
            views[viewName].classList.remove('hidden');
        }
    }

    // Navigation logic
    buttons.settingsButton.addEventListener('click', () => showView('settings'));
    buttons.openFileButton.addEventListener('click', () => showView('file'));
    buttons.backToChatButton.addEventListener('click', () => showView('chat'));

    buttons.viewFileButtons.forEach(button => {
        button.addEventListener('click', () => showView('file'));
    });

    buttons.backToSearchButton.addEventListener('click', () => showView('search'));
    buttons.backToChatFromSettingsButton.addEventListener('click', () => showView('chat'));

    // Search functionality
    const goToSearch = () => {
        if (buttons.searchInput.value.trim() !== '') {
            showView('search');
        }
    };

    buttons.searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            goToSearch();
        }
    });

    buttons.sendButton.addEventListener('click', goToSearch);

    // Settings Modal Logic (from original chat_interface/code.html)
    function toggleModal() {
        settingsModal.modal.classList.toggle('hidden');
        settingsModal.modal.classList.toggle('flex');
    }

    if (settingsModal.closeButton) {
        settingsModal.closeButton.addEventListener('click', toggleModal);
    }
    if (settingsModal.cancelButton) {
        settingsModal.cancelButton.addEventListener('click', toggleModal);
    }
});
