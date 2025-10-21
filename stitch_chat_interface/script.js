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
        views[viewName].classList.remove('hidden');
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

    // Hard-coded navigation for demo purposes
    const searchInput = document.querySelector('input[placeholder="اسألني عن ملف..."]');
    if (searchInput) {
        searchInput.addEventListener('focus', () => {
           if(searchInput.value === 'ابحث عن تقرير المبيعات من الربع الثالث') {
               showView('search');
           }
        });
    }


    // Settings Modal Logic (from original chat_interface/code.html)
    function toggleModal() {
        settingsModal.modal.classList.toggle('hidden');
        settingsModal.modal.classList.toggle('flex');
    }

    // The main settings button in the chat view should open the settings *view*, not the modal.
    // The modal seems to be a duplicate of the settings view. For now, I'll leave the original
    // modal logic tied to the old button, but the primary navigation will use the full-screen view.
    const originalSettingsButton = document.querySelector('#chat-view #settings-button');
    if(originalSettingsButton) {
        // We are re-purposing this button to switch views, but let's keep modal logic just in case
        // originalSettingsButton.addEventListener('click', toggleModal);
    }
    if (settingsModal.closeButton) {
        settingsModal.closeButton.addEventListener('click', toggleModal);
    }
    if (settingsModal.cancelButton) {
        settingsModal.cancelButton.addEventListener('click', toggleModal);
    }
});
