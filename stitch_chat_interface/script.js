
document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app');

    const views = {
        chat: `
            <div class="relative flex h-screen w-full flex-col overflow-hidden">
                <header class="flex items-center bg-background-light dark:bg-background-dark p-4 shadow-md z-10 border-b border-gray-200 dark:border-gray-700">
                    <h1 class="text-xl font-bold text-gray-800 dark:text-white flex-1">File Finder Chat</h1>
                    <button id="settings-view-btn" class="flex items-center justify-center rounded-lg p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                        <span class="material-symbols-outlined">settings</span>
                    </button>
                    <button id="search-view-btn" class="flex items-center justify-center rounded-lg p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                        <span class="material-symbols-outlined">search</span>
                    </button>
                    <button class="flex items-center justify-center rounded-lg p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                        <span class="material-symbols-outlined">delete</span>
                    </button>
                </header>
                <main class="flex-1 overflow-y-auto p-4 space-y-6">
                    <div class="flex items-end gap-3">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10 shrink-0" data-alt="Chatbot avatar" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuD4L5lJmgj0jPskE_CsyjZiyt6i1OaDj9ErNAOT_WZIb_JsxQZSCZPafSVyqpEPqcs5GnGlvpG66WBTIlQO0vT3Fh5BZYLPKy2RdUvtBiMg9_RcdpmaX-PihKgE_HIhIyrSiPpjytqPau9n1CQDnP-E2TlMohhbF6GJhocmmQiZUe-vQ6jsxRsBpkPNazdrzmXI-Djh2MmmyvlFnsmndFynL_yJExDRWpkfPni-V-BnxfBpK0SFfUBzHe6V9UEbX56_WCiQSApV0VE");'></div>
                        <div class="flex flex-1 flex-col gap-1 items-start">
                            <div class="flex flex-col gap-2">
                                <p class="text-sm font-normal text-gray-500 dark:text-gray-400 max-w-[360px]">File Finder</p>
                                <p class="text-base font-normal leading-normal flex max-w-md rounded-lg p-3 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 shadow">
                                    Hello! How can I help you find and read your files today? You can ask me things like 'Find the latest invoice from Acme Corp' or 'Summarize the project proposal from last week'.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div class="flex justify-end items-end gap-3">
                        <div class="flex flex-1 flex-col gap-1 items-end">
                            <div class="flex flex-col gap-2 items-end">
                                <p class="text-sm font-normal text-gray-500 dark:text-gray-400 max-w-[360px]">You</p>
                                <p class="text-base font-normal leading-normal flex max-w-md rounded-lg p-3 bg-primary/20 text-gray-800 dark:text-gray-200 shadow">
                                    Find the latest invoice from Acme Corp
                                </p>
                            </div>
                        </div>
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10 shrink-0" data-alt="User avatar" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuBBmrWX6IsNozUVtFHE3uB91m8EEFw4zVL8BluixZyiJsje52mF7RLLlYGud94Oy8BK-HukWMeHZSMN4r1MvEDaiqPAypg-ugxJgACCQ1EufL2bWKcMqh5bRHOEGMBQ8nj0UqV1ZBQ7CfrKWBZyfbwT9KclxyQPAi4vUxhBcYW5R_lYCLA3i49-lGaiBSsW1RyQ0RXycRnDxROQo7uO4rTheqKkyKNG7j1EjGGmAnjaXNW9xPB8u4-obdl_vCsPq9RH3hsHO9gS4NM");'></div>
                    </div>
                    <div class="flex items-center justify-center">
                        <div class="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                            <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-500 dark:border-gray-400"></div>
                            <span>Searching...</span>
                        </div>
                    </div>
                    <div class="flex items-end gap-3">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10 shrink-0" data-alt="Chatbot avatar" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuDo03S6FqeO_-8_NlEJA_Hz3BI2War7Fi55g6S0EDtY3-nr7Mt7ruwbBsuh06_JFitd2uBtBtMYG4De9-JBMaLCEN8dg5dgIFP7kPopvM3I4HbRYbvIzdw-YScm_WqL-oMDHJidfVVWsa9pf3oJG4tf5aAgWhb58tN_v5KjRh9vXK8o0armkJr3eRNUSr4kkGptotrnGr-TwBkLgUWmXVSgwtAf1rXQIoGMifbYEquvCX-TQjAstVNApLrYMRYX40DqwchwzI4-pZU");'></div>
                        <div class="flex flex-1 flex-col gap-1 items-start">
                            <p class="text-sm font-normal text-gray-500 dark:text-gray-400 max-w-[360px]">File Finder</p>
                            <div class="flex flex-col gap-2 max-w-md rounded-lg p-3 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 shadow">
                                <p class="text-base font-normal leading-normal">
                                    I found one file:
                                </p>
                                <div class="border rounded-lg p-3 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                                    <div class="flex items-center gap-3">
                                        <img alt="PDF icon" class="w-12 h-16 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4Ik_Xm2BdDOsV-jSZ8Gp5eVGaJ7BXDPdNcZOn_UxHva-0tpWHNOA7v3Pe8kenm1kV9-vEjYpSZ3gsnm7kqQDVYvgmE8Kwkl2gEOIRj7JPrpsPlD-rX9_YzFEWmavBv11gBsMvP8rvplWyVOjNSejLX5vE7lHMDLqR4Dny-T4PaJZJrJ2truZpj8c-IEzMDpx14l3ecDR6lSQd6xk_-Yg1I6B8HMDQPQfEEoBrSAn3nWgaYNKhzWWDkOnBTmsGfupGa-LT2--BqDY"/>
                                        <div class="flex-1">
                                            <p class="font-semibold text-gray-800 dark:text-white">Acme_Invoice_2023_Q4.pdf</p>
                                            <p class="text-sm text-gray-500 dark:text-gray-400">/Documents/Invoices/</p>
                                        </div>
                                    </div>
                                    <div class="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700 flex gap-2">
                                        <button class="flex items-center justify-center gap-2 flex-1 rounded-md px-3 py-2 text-sm font-medium bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-white">
                                            <span class="material-symbols-outlined text-base">open_in_new</span> Open File
                                        </button>
                                        <button class="flex items-center justify-center gap-2 flex-1 rounded-md px-3 py-2 text-sm font-medium bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-white">
                                            <span class="material-symbols-outlined text-base">volume_up</span> Read Aloud
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
                <footer class="bg-background-light dark:bg-background-dark p-4 border-t border-gray-200 dark:border-gray-700">
                    <div class="flex items-center gap-3">
                        <label class="flex flex-col min-w-0 h-12 flex-1">
                            <div class="flex w-full flex-1 items-stretch rounded-lg h-full bg-white dark:bg-gray-800 shadow-sm border border-gray-300 dark:border-gray-600 focus-within:ring-2 focus-within:ring-primary">
                                <input class="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-l-lg text-gray-800 dark:text-white focus:outline-0 focus:ring-0 border-none bg-transparent h-full placeholder:text-gray-500 dark:placeholder:text-gray-400 px-4 text-base font-normal leading-normal" placeholder="Ask me to find a file..." value=""/>
                                <div class="flex items-center justify-center pr-2">
                                    <button class="flex items-center justify-center p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                                        <span class="material-symbols-outlined">mic</span>
                                    </button>
                                </div>
                            </div>
                        </label>
                        <button class="flex items-center justify-center rounded-lg h-12 w-12 bg-accent text-white shadow-md hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent disabled:opacity-50" disabled="">
                            <span class="material-symbols-outlined">send</span>
                        </button>
                    </div>
                </footer>
            </div>
        `,
        fileSearch: `
            <div class="relative flex h-screen w-full flex-col overflow-hidden">
                <header class="flex items-center bg-background-light dark:bg-background-dark p-4 shadow-md z-10 border-b border-gray-200 dark:border-gray-700">
                    <button id="back-to-chat-btn" class="flex items-center justify-center rounded-lg p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                        <span class="material-symbols-outlined">arrow_back</span>
                    </button>
                    <h1 class="text-xl font-bold text-gray-800 dark:text-white flex-1 ml-4">Search Results</h1>
                </header>
                <main class="flex-1 overflow-y-auto p-4 space-y-4">
                    <div class="border rounded-lg p-3 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                        <div class="flex items-center gap-3">
                            <img alt="PDF icon" class="w-12 h-16 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4Ik_Xm2BdDOsV-jSZ8Gp5eVGaJ7BXDPdNcZOn_UxHva-0tpWHNOA7v3Pe8kenm1kV9-vEjYpSZ3gsnm7kqQDVYvgmE8Kwkl2gEOIRj7JPrpsPlD-rX9_YzFEWmavBv11gBsMvP8rvplWyVOjNSejLX5vE7lHMDLqR4Dny-T4PaJZJrJ2truZpj8c-IEzMDpx14l3ecDR6lSQd6xk_-Yg1I6B8HMDQPQfEEoBrSAn3nWgaYNKhzWWDkOnBTmsGfupGa-LT2--BqDY"/>
                            <div class="flex-1">
                                <p class="font-semibold text-gray-800 dark:text-white">Acme_Invoice_2023_Q4.pdf</p>
                                <p class="text-sm text-gray-500 dark:text-gray-400">/Documents/Invoices/</p>
                            </div>
                        </div>
                        <div class="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700 flex gap-2">
                            <button id="open-file-btn" class="flex items-center justify-center gap-2 flex-1 rounded-md px-3 py-2 text-sm font-medium bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-white">
                                <span class="material-symbols-outlined text-base">open_in_new</span> Open File
                            </button>
                            <button class="flex items-center justify-center gap-2 flex-1 rounded-md px-3 py-2 text-sm font-medium bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-white">
                                <span class="material-symbols-outlined text-base">volume_up</span> Read Aloud
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        `,
        fileContent: `
            <div class="relative flex h-screen w-full flex-col overflow-hidden">
                <header class="flex items-center bg-background-light dark:bg-background-dark p-4 shadow-md z-10 border-b border-gray-200 dark:border-gray-700">
                    <button id="back-to-search-btn" class="flex items-center justify-center rounded-lg p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                        <span class="material-symbols-outlined">arrow_back</span>
                    </button>
                    <h1 class="text-xl font-bold text-gray-800 dark:text-white flex-1 ml-4">Acme_Invoice_2023_Q4.pdf</h1>
                </header>
                <main class="flex-1 overflow-y-auto p-4">
                    <div class="prose dark:prose-invert max-w-none">
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. ...</p>
                    </div>
                </main>
            </div>
        `,
        settings: `
            <div class="relative flex h-screen w-full flex-col overflow-hidden">
                <header class="flex items-center bg-background-light dark:bg-background-dark p-4 shadow-md z-10 border-b border-gray-200 dark:border-gray-700">
                    <button id="back-to-chat-btn-settings" class="flex items-center justify-center rounded-lg p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                        <span class="material-symbols-outlined">arrow_back</span>
                    </button>
                    <h1 class="text-xl font-bold text-gray-800 dark:text-white flex-1 ml-4">Settings</h1>
                </header>
                <main class="flex-1 overflow-y-auto p-4">
                    <div class="space-y-6">
                        <div>
                            <h2 class="text-lg font-semibold text-gray-800 dark:text-white">Scan Settings</h2>
                            <div class="mt-4 space-y-4">
                                <div class="flex items-center justify-between">
                                    <span class="text-gray-600 dark:text-gray-300">Default Language</span>
                                    <select class="form-select rounded-md bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-800 dark:text-white">
                                        <option>English</option>
                                        <option>Arabic</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h2 class="text-lg font-semibold text-gray-800 dark:text-white">File Indexing</h2>
                            <div class="mt-4">
                                <button class="w-full rounded-md bg-primary px-4 py-2 text-white hover:bg-primary/90">
                                    Re-index Files
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        `
    };

    function renderView(viewName) {
        app.innerHTML = views[viewName];
        if (viewName === 'chat') {
            document.getElementById('search-view-btn').addEventListener('click', () => renderView('fileSearch'));
            document.getElementById('settings-view-btn').addEventListener('click', () => renderView('settings'));
        } else if (viewName === 'fileSearch') {
            document.getElementById('back-to-chat-btn').addEventListener('click', () => renderView('chat'));
            document.getElementById('open-file-btn').addEventListener('click', () => renderView('fileContent'));
        } else if (viewName === 'fileContent') {
            document.getElementById('back-to-search-btn').addEventListener('click', () => renderView('fileSearch'));
        } else if (viewName === 'settings') {
            document.getElementById('back-to-chat-btn-settings').addEventListener('click', () => renderView('chat'));
        }
    }

    // Initial view
    renderView('chat');
});
