/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/library.ts":
/*!************************!*\
  !*** ./src/library.ts ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Library: () => (/* binding */ Library)
/* harmony export */ });
class Library {
    constructor() {
        this.items = [];
    }
    add(item) {
        this.items.push(item);
    }
    remove(id) {
        const index = this.items.findIndex(item => item.id === id);
        if (index !== -1) {
            return this.items.splice(index, 1)[0];
        }
        return undefined;
    }
    findById(id) {
        return this.items.find(item => item.id === id);
    }
    findAll() {
        return this.items;
    }
    clear() {
        this.items = [];
    }
    setAll(items) {
        this.items = items;
    }
}


/***/ }),

/***/ "./src/modal.ts":
/*!**********************!*\
  !*** ./src/modal.ts ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Modal: () => (/* binding */ Modal)
/* harmony export */ });
class Modal {
    constructor() {
        this.modal = document.getElementById('modal');
        this.modalTitle = document.getElementById('modalTitle');
        this.modalContent = document.getElementById('modalContent');
        this.modalActions = document.getElementById('modalActions');
    }
    show(title, content, actions) {
        this.modalTitle.textContent = title;
        this.modalContent.innerHTML = content;
        this.modalActions.innerHTML = '';
        actions.forEach(action => {
            const button = document.createElement('button');
            button.textContent = action.text;
            button.className =
                action.className ||
                    'bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded';
            button.onclick = () => {
                action.onClick();
                this.hide();
            };
            this.modalActions.appendChild(button);
        });
        this.modal.classList.remove('hidden');
        this.modal.classList.add('flex');
    }
    hide() {
        this.modal.classList.add('hidden');
        this.modal.classList.remove('flex');
    }
    showBorrowModal(bookTitle, onBorrow) {
        const content = `
            <label class="block text-gray-700 text-sm font-bold mb-2">
                Введіть ID користувача для позичення книги:
            </label>
            <input 
                class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500" 
                id="borrowUserId" 
                type="text" 
                placeholder="ID">
        `;
        this.show(`Позичити книгу: ${bookTitle}`, content, [
            {
                text: 'Скасувати',
                onClick: () => { },
                className: 'bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded',
            },
            {
                text: 'Зберегти',
                onClick: () => {
                    const input = document.getElementById('borrowUserId');
                    if (input && input.value.trim()) {
                        onBorrow(input.value.trim());
                    }
                },
                className: 'bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded',
            },
        ]);
    }
    showAlert(message) {
        this.show('Повідомлення', `<p class="text-gray-700">${message}</p>`, [
            {
                text: 'Зрозуміло!',
                onClick: () => { },
                className: 'bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded',
            },
        ]);
    }
    showConfirm(message, onConfirm) {
        this.show('Підтвердження', `<p class="text-gray-700">${message}</p>`, [
            {
                text: 'Скасувати',
                onClick: () => { },
                className: 'bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded',
            },
            {
                text: 'Підтвердити',
                onClick: onConfirm,
                className: 'bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded',
            },
        ]);
    }
}


/***/ }),

/***/ "./src/models.ts":
/*!***********************!*\
  !*** ./src/models.ts ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Book: () => (/* binding */ Book),
/* harmony export */   User: () => (/* binding */ User)
/* harmony export */ });
class Book {
    constructor(id, title, author, year, isBorrowed = false, borrowedBy) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
        this.isBorrowed = isBorrowed;
        this.borrowedBy = borrowedBy;
    }
    getInfo() {
        return `${this.title} by ${this.author} (${this.year})`;
    }
    getFullInfo() {
        return `<span class="text-gray-400 text-sm">${this.id}: </span> ${this.title} by ${this.author} (${this.year})`;
    }
    borrow(userId) {
        this.isBorrowed = true;
        this.borrowedBy = userId;
    }
    returnBook() {
        this.isBorrowed = false;
        this.borrowedBy = undefined;
    }
}
class User {
    constructor(id, name, email) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.borrowedBooks = [];
    }
    getInfo() {
        return `<span class="text-gray-400 text-sm">${this.id}: </span> ${this.name} (${this.email})`;
    }
    canBorrowMore() {
        return this.borrowedBooks.length < 3;
    }
    borrowBook(bookId) {
        if (this.canBorrowMore()) {
            this.borrowedBooks.push(bookId);
        }
    }
    returnBook(bookId) {
        this.borrowedBooks = this.borrowedBooks.filter(id => id !== bookId);
    }
}


/***/ }),

/***/ "./src/services.ts":
/*!*************************!*\
  !*** ./src/services.ts ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LibraryService: () => (/* binding */ LibraryService)
/* harmony export */ });
/* harmony import */ var _models__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./models */ "./src/models.ts");
/* harmony import */ var _library__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./library */ "./src/library.ts");
/* harmony import */ var _storage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./storage */ "./src/storage.ts");



var LibraryService;
(function (LibraryService) {
    const booksLibrary = new _library__WEBPACK_IMPORTED_MODULE_1__.Library();
    const usersLibrary = new _library__WEBPACK_IMPORTED_MODULE_1__.Library();
    const booksStorage = new _storage__WEBPACK_IMPORTED_MODULE_2__.StorageService('books');
    const usersStorage = new _storage__WEBPACK_IMPORTED_MODULE_2__.StorageService('users');
    let userIdCounter = 1;
    function generateUserId() {
        const users = getAllUsers();
        if (users.length === 0) {
            userIdCounter = 1;
        }
        else {
            const maxId = users.reduce((max, user) => {
                const numId = parseInt(user.id);
                return isNaN(numId) ? max : Math.max(max, numId);
            }, 0);
            userIdCounter = maxId + 1;
        }
        return userIdCounter.toString();
    }
    LibraryService.generateUserId = generateUserId;
    function initializeData() {
        const savedBooks = booksStorage.load();
        const savedUsers = usersStorage.load();
        if (savedBooks) {
            savedBooks.forEach(bookData => {
                const book = new _models__WEBPACK_IMPORTED_MODULE_0__.Book(bookData.id, bookData.title, bookData.author, bookData.year, bookData.isBorrowed, bookData.borrowedBy);
                booksLibrary.add(book);
            });
        }
        if (savedUsers) {
            savedUsers.forEach(userData => {
                const user = new _models__WEBPACK_IMPORTED_MODULE_0__.User(userData.id, userData.name, userData.email);
                user.borrowedBooks = userData.borrowedBooks || [];
                usersLibrary.add(user);
            });
        }
    }
    LibraryService.initializeData = initializeData;
    function addBook(book) {
        booksLibrary.add(book);
        saveBooks();
    }
    LibraryService.addBook = addBook;
    function removeBook(id) {
        const book = booksLibrary.remove(id);
        if (book) {
            saveBooks();
        }
        return book;
    }
    LibraryService.removeBook = removeBook;
    function getBook(id) {
        return booksLibrary.findById(id);
    }
    LibraryService.getBook = getBook;
    function getAllBooks() {
        return booksLibrary.findAll();
    }
    LibraryService.getAllBooks = getAllBooks;
    function addUser(user) {
        usersLibrary.add(user);
        saveUsers();
    }
    LibraryService.addUser = addUser;
    function removeUser(id) {
        const user = usersLibrary.remove(id);
        if (user) {
            saveUsers();
        }
        return user;
    }
    LibraryService.removeUser = removeUser;
    function getUser(id) {
        return usersLibrary.findById(id);
    }
    LibraryService.getUser = getUser;
    function getAllUsers() {
        return usersLibrary.findAll();
    }
    LibraryService.getAllUsers = getAllUsers;
    function borrowBook(bookId, userId) {
        const book = getBook(bookId);
        const user = getUser(userId);
        if (!book || !user) {
            return { success: false, message: 'Книга або користувач не знайдені.' };
        }
        if (book.isBorrowed) {
            return { success: false, message: 'Книга вже позичена.' };
        }
        if (!user.canBorrowMore()) {
            return {
                success: false,
                message: 'Користувач досяг ліміту позичених книг (максимум 3).',
            };
        }
        book.borrow(userId);
        user.borrowBook(bookId);
        saveBooks();
        saveUsers();
        return {
            success: true,
            message: `${book.getInfo()} has been borrowed by\n${user.getInfo()}.`,
        };
    }
    LibraryService.borrowBook = borrowBook;
    function returnBook(bookId) {
        const book = getBook(bookId);
        if (!book) {
            return { success: false, message: 'Книга не знайдена.' };
        }
        if (!book.isBorrowed) {
            return { success: false, message: 'Книга не позичена.' };
        }
        const userId = book.borrowedBy;
        const user = userId ? getUser(userId) : undefined;
        book.returnBook();
        if (user) {
            user.returnBook(bookId);
        }
        saveBooks();
        saveUsers();
        return {
            success: true,
            message: `${book.getInfo()} has been returned.`,
        };
    }
    LibraryService.returnBook = returnBook;
    function searchBooks(query) {
        const lowerQuery = query.toLowerCase();
        return getAllBooks().filter(book => book.title.toLowerCase().includes(lowerQuery) ||
            book.author.toLowerCase().includes(lowerQuery));
    }
    LibraryService.searchBooks = searchBooks;
    function saveBooks() {
        booksStorage.save(booksLibrary.findAll());
    }
    function saveUsers() {
        usersStorage.save(usersLibrary.findAll());
    }
})(LibraryService || (LibraryService = {}));


/***/ }),

/***/ "./src/storage.ts":
/*!************************!*\
  !*** ./src/storage.ts ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StorageService: () => (/* binding */ StorageService)
/* harmony export */ });
class StorageService {
    constructor(key) {
        this.key = key;
    }
    save(data) {
        localStorage.setItem(this.key, JSON.stringify(data));
    }
    load() {
        const data = localStorage.getItem(this.key);
        return data ? JSON.parse(data) : null;
    }
    remove() {
        localStorage.removeItem(this.key);
    }
    clear() {
        localStorage.clear();
    }
}


/***/ }),

/***/ "./src/validation.ts":
/*!***************************!*\
  !*** ./src/validation.ts ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Validator: () => (/* binding */ Validator)
/* harmony export */ });
var Validator;
(function (Validator) {
    function validateBook(title, author, year) {
        const errors = {};
        if (!title.trim()) {
            errors.title = "Це поле є обов'язковим";
        }
        if (!author.trim()) {
            errors.author = "Це поле є обов'язковим";
        }
        if (!year.trim()) {
            errors.year = "Це поле є обов'язковим";
        }
        else if (!/^\d{4}$/.test(year)) {
            errors.year = 'Рік має бути у форматі РРРР (наприклад, 2024)';
        }
        else {
            const yearNum = parseInt(year);
            const currentYear = new Date().getFullYear();
            if (yearNum < 1000 || yearNum > currentYear) {
                errors.year = `Рік має бути між 1000 та ${currentYear}`;
            }
        }
        return {
            isValid: Object.keys(errors).length === 0,
            errors,
        };
    }
    Validator.validateBook = validateBook;
    function validateUser(name, email) {
        const errors = {};
        if (!name.trim()) {
            errors.name = "Це поле є обов'язковим";
        }
        if (!email.trim()) {
            errors.email = "Це поле є обов'язковим";
        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errors.email = 'Невірний формат email';
        }
        return {
            isValid: Object.keys(errors).length === 0,
            errors,
        };
    }
    Validator.validateUser = validateUser;
})(Validator || (Validator = {}));


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!********************!*\
  !*** ./src/app.ts ***!
  \********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _models__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./models */ "./src/models.ts");
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./services */ "./src/services.ts");
/* harmony import */ var _validation__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./validation */ "./src/validation.ts");
/* harmony import */ var _modal__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./modal */ "./src/modal.ts");




class LibraryApp {
    constructor() {
        this.currentPage = { books: 1, users: 1 };
        this.itemsPerPage = 5;
        this.searchQuery = '';
        this.modal = new _modal__WEBPACK_IMPORTED_MODULE_3__.Modal();
        _services__WEBPACK_IMPORTED_MODULE_1__.LibraryService.initializeData();
        this.initializeEventListeners();
        this.render();
    }
    initializeEventListeners() {
        const bookForm = document.getElementById('bookForm');
        bookForm.addEventListener('submit', e => {
            e.preventDefault();
            this.handleAddBook();
        });
        const userForm = document.getElementById('userForm');
        userForm.addEventListener('submit', e => {
            e.preventDefault();
            this.handleAddUser();
        });
        const searchBtn = document.getElementById('searchBtn');
        searchBtn === null || searchBtn === void 0 ? void 0 : searchBtn.addEventListener('click', () => this.handleSearch());
        const clearSearchBtn = document.getElementById('clearSearchBtn');
        clearSearchBtn === null || clearSearchBtn === void 0 ? void 0 : clearSearchBtn.addEventListener('click', () => this.handleClearSearch());
        const searchInput = document.getElementById('searchInput');
        searchInput === null || searchInput === void 0 ? void 0 : searchInput.addEventListener('keypress', e => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });
    }
    handleAddBook() {
        const titleInput = document.getElementById('bookTitle');
        const authorInput = document.getElementById('bookAuthor');
        const yearInput = document.getElementById('bookYear');
        const validation = _validation__WEBPACK_IMPORTED_MODULE_2__.Validator.validateBook(titleInput.value, authorInput.value, yearInput.value);
        this.clearErrors(['bookTitle', 'bookAuthor', 'bookYear']);
        if (!validation.isValid) {
            this.showErrors({
                bookTitle: validation.errors.title,
                bookAuthor: validation.errors.author,
                bookYear: validation.errors.year,
            });
            return;
        }
        const book = new _models__WEBPACK_IMPORTED_MODULE_0__.Book(Date.now().toString(), titleInput.value.trim(), authorInput.value.trim(), parseInt(yearInput.value));
        _services__WEBPACK_IMPORTED_MODULE_1__.LibraryService.addBook(book);
        this.modal.showAlert('Книга успішно додана!');
        titleInput.value = '';
        authorInput.value = '';
        yearInput.value = '';
        this.render();
    }
    handleAddUser() {
        const nameInput = document.getElementById('userName');
        const emailInput = document.getElementById('userEmail');
        const validation = _validation__WEBPACK_IMPORTED_MODULE_2__.Validator.validateUser(nameInput.value, emailInput.value);
        this.clearErrors(['userName', 'userEmail']);
        if (!validation.isValid) {
            this.showErrors({
                userName: validation.errors.name,
                userEmail: validation.errors.email,
            });
            return;
        }
        const userId = _services__WEBPACK_IMPORTED_MODULE_1__.LibraryService.generateUserId();
        const user = new _models__WEBPACK_IMPORTED_MODULE_0__.User(userId, nameInput.value.trim(), emailInput.value.trim());
        _services__WEBPACK_IMPORTED_MODULE_1__.LibraryService.addUser(user);
        this.modal.showAlert('Користувача успішно додано!');
        nameInput.value = '';
        emailInput.value = '';
        this.render();
    }
    handleBorrowBook(bookId) {
        const book = _services__WEBPACK_IMPORTED_MODULE_1__.LibraryService.getBook(bookId);
        if (!book)
            return;
        this.modal.showBorrowModal(book.getInfo(), userId => {
            const result = _services__WEBPACK_IMPORTED_MODULE_1__.LibraryService.borrowBook(bookId, userId);
            this.modal.showAlert(result.message);
            if (result.success) {
                this.render();
            }
        });
    }
    handleReturnBook(bookId) {
        const result = _services__WEBPACK_IMPORTED_MODULE_1__.LibraryService.returnBook(bookId);
        this.modal.showAlert(result.message);
        if (result.success) {
            this.render();
        }
    }
    handleDeleteBook(bookId) {
        const book = _services__WEBPACK_IMPORTED_MODULE_1__.LibraryService.getBook(bookId);
        if (!book)
            return;
        this.modal.showConfirm(`Ви впевнені, що хочете видалити книгу "${book.title}"?`, () => {
            _services__WEBPACK_IMPORTED_MODULE_1__.LibraryService.removeBook(bookId);
            this.modal.showAlert('Книга видалена!');
            this.render();
        });
    }
    handleDeleteUser(userId) {
        const user = _services__WEBPACK_IMPORTED_MODULE_1__.LibraryService.getUser(userId);
        if (!user)
            return;
        if (user.borrowedBooks.length > 0) {
            this.modal.showAlert('Неможливо видалити користувача, який має позичені книги!');
            return;
        }
        this.modal.showConfirm(`Ви впевнені, що хочете видалити користувача "${user.name}"?`, () => {
            _services__WEBPACK_IMPORTED_MODULE_1__.LibraryService.removeUser(userId);
            this.modal.showAlert('Користувача видалено!');
            this.render();
        });
    }
    handleSearch() {
        const searchInput = document.getElementById('searchInput');
        this.searchQuery = searchInput.value.trim();
        this.currentPage.books = 1;
        this.render();
    }
    handleClearSearch() {
        this.searchQuery = '';
        const searchInput = document.getElementById('searchInput');
        searchInput.value = '';
        this.currentPage.books = 1;
        this.render();
    }
    showErrors(errors) {
        Object.keys(errors).forEach(key => {
            if (errors[key]) {
                const errorElement = document.getElementById(`${key}Error`);
                const inputElement = document.getElementById(key);
                if (errorElement && inputElement) {
                    errorElement.textContent = errors[key];
                    errorElement.classList.remove('hidden');
                    inputElement.classList.add('border-red-500');
                }
            }
        });
    }
    clearErrors(fields) {
        fields.forEach(field => {
            const errorElement = document.getElementById(`${field}Error`);
            const inputElement = document.getElementById(field);
            if (errorElement && inputElement) {
                errorElement.textContent = '';
                errorElement.classList.add('hidden');
                inputElement.classList.remove('border-red-500');
            }
        });
    }
    render() {
        this.renderBooks();
        this.renderUsers();
    }
    renderBooks() {
        const booksList = document.getElementById('booksList');
        if (!booksList)
            return;
        const books = this.searchQuery
            ? _services__WEBPACK_IMPORTED_MODULE_1__.LibraryService.searchBooks(this.searchQuery)
            : _services__WEBPACK_IMPORTED_MODULE_1__.LibraryService.getAllBooks();
        const totalPages = Math.ceil(books.length / this.itemsPerPage);
        const startIndex = (this.currentPage.books - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const paginatedBooks = books.slice(startIndex, endIndex);
        if (paginatedBooks.length === 0) {
            booksList.innerHTML = '<p class="text-gray-500 text-center">Книг не знайдено</p>';
        }
        else {
            booksList.innerHTML = paginatedBooks
                .map(book => `
                <div class="border rounded-lg p-4 ${book.isBorrowed ? 'bg-yellow-50' : 'bg-white'} flex items-center justify-between">
                    <p class="font-semibold text-gray-800">${book.getFullInfo()}</p>
                    <div class="mt-3 flex gap-2">
                        ${book.isBorrowed
                ? `<button 
                                    onclick="window.app.returnBook('${book.id}')"
                                    class="bg-yellow-500 hover:bg-yellow-700 text-black text-sm font-bold py-1 px-3 rounded transition-colors duration-50">
                                    Повернути
                                </button>`
                : `<button 
                                    onclick="window.app.borrowBook('${book.id}')"
                                    class="bg-blue-500 hover:bg-blue-700 text-white text-sm font-bold py-1 px-3 rounded transition-colors duration-50">
                                    Позичити
                                </button>`}
                        <button 
                            onclick="window.app.deleteBook('${book.id}')"
                            class="bg-red-500 hover:bg-red-700 text-white text-sm font-bold py-1 px-3 rounded transition-colors duration-50">
                            Видалити
                        </button>
                    </div>
                </div>
            `)
                .join('');
        }
        this.renderPagination('booksPagination', totalPages, this.currentPage.books, page => {
            this.currentPage.books = page;
            this.render();
        });
    }
    renderUsers() {
        const usersList = document.getElementById('usersList');
        if (!usersList)
            return;
        const users = _services__WEBPACK_IMPORTED_MODULE_1__.LibraryService.getAllUsers();
        const totalPages = Math.ceil(users.length / this.itemsPerPage);
        const startIndex = (this.currentPage.users - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const paginatedUsers = users.slice(startIndex, endIndex);
        if (paginatedUsers.length === 0) {
            usersList.innerHTML =
                '<p class="text-gray-500 text-center">Користувачів не знайдено</p>';
        }
        else {
            usersList.innerHTML = paginatedUsers
                .map(user => `
                <div class="border rounded-lg p-4 bg-white flex items-center justify-between">
                    <div>
                        <p class="font-semibold text-gray-800">${user.getInfo()}</p>
                        <p class="text-sm text-gray-600 mt-1">Позичено книг: ${user.borrowedBooks.length}/3</p>
                    </div>
                    <div class="mt-3">
                        <button 
                            onclick="window.app.deleteUser('${user.id}')"
                            class="bg-red-500 hover:bg-red-700 text-white text-sm font-bold py-1 px-3 rounded transition-colors duration-50">
                            Видалити
                        </button>
                    </div>
                </div>
            `)
                .join('');
        }
        this.renderPagination('usersPagination', totalPages, this.currentPage.users, page => {
            this.currentPage.users = page;
            this.render();
        });
    }
    renderPagination(elementId, totalPages, currentPage, _onPageChange) {
        const pagination = document.getElementById(elementId);
        if (!pagination || totalPages <= 1) {
            if (pagination)
                pagination.innerHTML = '';
            return;
        }
        let html = '';
        if (currentPage > 1) {
            html += `<button onclick="window.app.changePage('${elementId}', ${currentPage - 1})" 
                class="px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded">Попередня</button>`;
        }
        for (let i = 1; i <= totalPages; i++) {
            if (i === currentPage) {
                html += `<button class="px-3 py-1 bg-blue-500 text-white rounded">${i}</button>`;
            }
            else {
                html += `<button onclick="window.app.changePage('${elementId}', ${i})" 
                    class="px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded">${i}</button>`;
            }
        }
        if (currentPage < totalPages) {
            html += `<button onclick="window.app.changePage('${elementId}', ${currentPage + 1})" 
                class="px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded">Наступна</button>`;
        }
        pagination.innerHTML = html;
    }
    borrowBook(bookId) {
        this.handleBorrowBook(bookId);
    }
    returnBook(bookId) {
        this.handleReturnBook(bookId);
    }
    deleteBook(bookId) {
        this.handleDeleteBook(bookId);
    }
    deleteUser(userId) {
        this.handleDeleteUser(userId);
    }
    changePage(paginationType, page) {
        if (paginationType === 'booksPagination') {
            this.currentPage.books = page;
        }
        else {
            this.currentPage.users = page;
        }
        this.render();
    }
}
window.addEventListener('DOMContentLoaded', () => {
    window.app = new LibraryApp();
});

})();

/******/ })()
;
//# sourceMappingURL=bundle.js.map