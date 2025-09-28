// Subject data
const subjectsData = {
    "Algorytmy i struktury danych": {"Wykład": 18, "Laboratorium": 22, "Ćwiczenia": 0, "Inne": 0, "Razem": 40},
    "Architektura i organizacja komputerów": {"Wykład": 20, "Laboratorium": 32, "Ćwiczenia": 0, "Inne": 0, "Razem": 52},
    "Bazy danych": {"Wykład": 14, "Laboratorium": 26, "Ćwiczenia": 12, "Inne": 0, "Razem": 52},
    "Fizyka 1": {"Wykład": 0, "Laboratorium": 0, "Ćwiczenia": 0, "Inne": 4, "Razem": 4},
    "Fizyka 2": {"Wykład": 30, "Laboratorium": 40, "Ćwiczenia": 20, "Inne": 0, "Razem": 90},
    "Język angielski": {"Wykład": 0, "Laboratorium": 0, "Ćwiczenia": 30, "Inne": 0, "Razem": 30},
    "Język obcy (II) międzywydziałowy": {"Wykład": 0, "Laboratorium": 0, "Ćwiczenia": 30, "Inne": 0, "Razem": 30},
    "Programowanie obiektowe": {"Wykład": 20, "Laboratorium": 32, "Ćwiczenia": 0, "Inne": 0, "Razem": 52},
    "Rezerwacja": {"Wykład": 0, "Laboratorium": 0, "Ćwiczenia": 0, "Inne": 6, "Razem": 6},
    "Systemy Operacyjne": {"Wykład": 26, "Laboratorium": 26, "Ćwiczenia": 0, "Inne": 0, "Razem": 52},
    "Statystyka matematyczna": {"Wykład": 16, "Laboratorium": 14, "Ćwiczenia": 0, "Inne": 0, "Razem": 30},
    "Teoria informacji i kodowania": {"Wykład": 18, "Laboratorium": 12, "Ćwiczenia": 10, "Inne": 0, "Razem": 40}
};

// Syllabi data
const syllabi = {
    "Algorytmy i struktury danych": {
        "description": "Nauka podstawowych algorytmów, struktur danych i analizy złożoności obliczeniowej",
        "topics": ["Wprowadzenie do algorytmiki i złożoności obliczeniowej", "Techniki projektowania algorytmów - dziel i rządź", "Programowanie dynamiczne i algorytmy zachłanne", "Przeszukiwanie z nawrotami (backtracking)", "Analiza złożoności czasowej i przestrzennej", "Klasy złożoności obliczeniowej (P, NP, NP-zupełność)", "Struktury danych liniowe - listy, kolejki, stosy", "Drzewa binarne i operacje na nich", "Drzewa AVL i czerwono-czarne (zbalansowane)", "Kopce binarne i kolejki priorytetowe", "Drzewa wielokierunkowe (B-drzewa)", "Algorytmy sortowania (quick sort, merge sort, heap sort)", "Tablice z haszowaniem i funkcje skrótu", "Algorytmy na tekstach i wzorcach", "Podstawowe algorytmy grafowe (DFS, BFS)", "Algorytmy najkrótszych ścieżek (Dijkstra, Floyd-Warshall)"]
    },
    "Architektura i organizacja komputerów": {
        "description": "Zasady budowy i funkcjonowania systemów komputerowych od poziomów logicznych po architekturalne",
        "topics": ["Cyfrowy zapis informacji i systemy liczbowe", "Funkcje logiczne i algebra Boole'a", "Metody minimalizacji funkcji logicznych", "Układy arytmetyczne i konwersji kodów", "Multipleksery, demultipleksery i kodery", "Schemat blokowy komputera i model von Neumanna", "Architektura języka wewnętrznego procesora", "Formaty rozkazów i tryby adresacji", "Maszynowa reprezentacja danych", "Realizacja operacji arytmetycznych i logicznych", "Organizacja jednostki centralnej (CPU)", "Sterowanie przewodowe i mikroprogramowe", "Hierarchia pamięci i pamięć podręczna", "Pamięć wirtualna i mechanizmy stronicowania", "Przetwarzanie potokowe i hazardy", "Architektury CISC, RISC i VLIW", "Systemy wieloprocesorowe i równoległość"]
    },
    "Bazy danych": {
        "description": "Projektowanie, implementacja i zarządzanie systemami baz danych",
        "topics": ["Podstawowe pojęcia teorii baz danych", "Modele danych - hierarchiczny, sieciowy, relacyjny", "Relacyjny model danych i algebra relacyjna", "Normalizacja baz danych (1NF, 2NF, 3NF, BCNF)", "Projektowanie logiczne i fizyczne baz danych", "Języki zapytań - SQL (DDL, DML, DCL)", "Zaawansowane konstrukcje SQL", "Indeksy i optymalizacja zapytań", "Transakcje i właściwości ACID", "Kontrola współbieżności i blokady", "Odzyskiwanie danych po awariach", "Rozproszone bazy danych", "Hurtownie danych i OLAP", "Bazy danych NoSQL", "Integracja danych i ETL", "Bezpieczeństwo baz danych"]
    },
    "Fizyka 1": {
        "description": "Podstawy fizyki klasycznej z zastosowaniem matematyki do opisu zjawisk",
        "topics": ["Metodologia fizyki i układy jednostek", "Metodologia pomiarów i niepewności pomiarowe", "Kinematyka punktu materialnego", "Ruch prostoliniowy jednostajny i jednostajnie zmienny", "Wektory i skalary w fizyce", "Ruch w dwóch i trzech wymiarach", "Ruch krzywoliniowy i rzut ukośny", "Układy inercjalne i nieinercjalne", "Transformacje Galileusza i Lorentza", "Dynamika punktu materialnego - zasady Newtona", "Tarcie i analiza sił", "Praca, energia kinetyczna i moc", "Dynamika bryły sztywnej i moment bezwładności", "Zasady zachowania w mechanice", "Pola zachowawcze i energia potencjalna", "Drgania harmoniczne swobodne i wymuszone", "Pole elektryczne i prawo Coulomba", "Potencjał elektryczny i pojemność", "Prąd elektryczny i prawa Kirchhoffa", "Pole magnetyczne i indukcja elektromagnetyczna"]
    },
    "Fizyka 2": {
        "description": "Zaawansowane działy fizyki: kwantowa, termodynamika, optyka i fizyka ciała stałego",
        "topics": ["Obwody prądów zmiennych i transformatory", "Ruch falowy i równanie fali", "Fale elektromagnetyczne i widmo", "Optyka falowa - dyfrakcja i interferencja", "Optyka geometryczna i elementy optyczne", "Polaryzacja światła i ośrodki anizotropowe", "Dualizm korpuskularno-falowy", "Promieniowanie ciała doskonale czarnego", "Zjawisko fotoelektryczne i efekt Comptona", "Falowa natura materii i postulat de Broglie'a", "Model Bohra atomu wodoru", "Mechanika kwantowa i równanie Schrödingera", "Funkcja falowa i zasada nieoznaczoności", "Cząstka w studni potencjału i efekt tunelowy", "Liczby kwantowe i struktura atomu", "Podstawy fizyki ciała stałego", "Pasmowa teoria przewodnictwa", "Termodynamika i przemiany fazowe", "Podstawy fizyki jądrowej"]
    },
    "Język angielski": {
        "description": "Rozwijanie kompetencji językowych w języku angielskim na poziomie B2",
        "topics": ["Powtórzenie i systematyzacja gramatyki", "Czasy gramatyczne i narracja", "Strona czynna i bierna", "Mowa zależna i niezależna", "Tryb warunkowy i okresy warunkowe", "Tworzenie pytań i negacji", "Kolokacje i związki frazeologiczne", "Zdania złożone i szyk wyrazów", "Czasowniki modalne i frazowe", "Słownictwo techniczne i informatyczne", "Wyrażanie opinii i argumentowanie", "Prezentacje i wystąpienia publiczne", "Korespondencja formalna i biznesowa", "Czytanie tekstów technicznych", "Komunikacja w środowisku zawodowym", "Przygotowanie do certyfikatów językowych"]
    },
    "Język obcy (II) międzywydziałowy": {
        "description": "Nauka drugiego języka obcego (niemiecki lub rosyjski) dla studentów z odpowiednim poziomem angielskiego",
        "topics": ["Podstawy gramatyki wybranego języka", "Słownictwo podstawowe i techniczne", "Komunikacja w sytuacjach codziennych", "Czytanie tekstów prostych", "Pisanie krótkich tekstów", "Rozumienie ze słuchu", "Mówienie w podstawowych sytuacjach", "Kultura krajów obszaru językowego", "Terminologia informatyczna", "Prezentacje w języku obcym", "Korespondencja podstawowa", "Przygotowanie do egzaminów certyfikacyjnych", "Rozumienie instrukcji technicznych", "Komunikacja w środowisku międzynarodowym", "Słownictwo branżowe IT", "Praktyczne zastosowania języka"]
    },
    "Programowanie obiektowe": {
        "description": "Paradygmat programowania obiektowego z zastosowaniem języków C++ i Java",
        "topics": ["Koncepcja i zasady programowania obiektowego", "Klasy i obiekty - definicje i implementacja", "Hermetyzacja danych i metod", "Konstruktory i destruktory", "Dziedziczenie klas i hierarchie", "Polimorfizm i funkcje wirtualne", "Przeciążanie funkcji i operatorów", "Szablony funkcji i klas (templates)", "Obsługa wyjątków (exceptions)", "Biblioteka STL w C++", "Wzorce projektowe (design patterns)", "Modelowanie w UML", "Projektowanie obiektowe", "Refaktoryzacja kodu", "Testowanie oprogramowania obiektowego", "Dokumentacja kodu i projektów"]
    },
    "Rezerwacja": {
        "description": "Spotkania organizacyjne dotyczące planowania zajęć i koordynacji studiów",
        "topics": ["Organizacja planu zajęć", "Koordynacja między przedmiotami", "Planowanie projektów zespołowych", "Ustalanie terminów zaliczeń", "Informacje o praktykach zawodowych", "Przygotowanie do egzaminów", "Konsultacje z promotorami prac", "Planowanie prac dyplomowych", "Organizacja laboratoriów", "Koordynacja zasobów technicznych", "Harmonogram semestrów", "Procedury zaliczeniowe", "Rekrutacja do projektów badawczych", "Planowanie wycieczek technicznych", "Organizacja konferencji studenckich", "Sprawy administracyjne studiów"]
    },
    "Systemy Operacyjne": {
        "description": "Budowa, zasady działania i administracja systemów operacyjnych",
        "topics": ["Wprowadzenie do systemów operacyjnych", "Struktura i komponenty systemów OS", "Procesy i zarządzanie procesami", "Wątki i programowanie wielowątkowe", "Szeregowanie procesów i algorytmy", "Synchronizacja procesów i wątków", "Problem zakleszczenia (deadlock)", "Zarządzanie pamięcią operacyjną", "Pamięć wirtualna i stronicowanie", "System plików i organizacja danych", "Urządzenia wejścia-wyjścia", "Sterowniki urządzeń", "Ochrona i bezpieczeństwo systemu", "Systemy czasu rzeczywistego", "Systemy rozproszone i sieciowe", "Administracja systemów Unix/Linux i Windows"]
    },
    "Statystyka matematyczna": {
        "description": "Metody statystyczne w analizie danych i wnioskowanie statystyczne",
        "topics": ["Podstawowe pojęcia statystyki", "Populacja, próba i schemat losowania", "Statystyki opisowe i rozkłady", "Miary tendencji centralnej", "Miary rozproszenia i zmienności", "Rozkłady prawdopodobieństwa", "Estymacja punktowa parametrów", "Estymacja przedziałowa", "Testowanie hipotez statystycznych", "Testy parametryczne i nieparametryczne", "Analiza wariancji (ANOVA)", "Analiza korelacji i regresji", "Regresja liniowa i nieliniowa", "Testy zgodności rozkładów", "Statystyka w eksploracji danych", "Zastosowania w informatyce"]
    },
    "Teoria informacji i kodowania": {
        "description": "Teoretyczne podstawy przesyłania i zabezpieczania informacji",
        "topics": ["Podstawowe pojęcia teorii informacji", "Miara informacji i entropia", "Kodowanie źródeł informacji", "Standardy kodowania znaków (ASCII, Unicode)", "Kompresja bezstratna - algorytmy Shannona i Huffmana", "Kodowanie arytmetyczne", "Kodowanie słownikowe (LZ77, LZ78, LZW)", "Kodowanie nadmiarowe i kody korekcyjne", "Kody liniowe i kody Hamminga", "Kody cykliczne i wielomiany generujące", "Kody BCH i Reed-Solomon", "Kodowanie kanałowe", "Pojemność kanału komunikacyjnego", "Twierdzenie Shannona o kodowaniu źródła", "Twierdzenie o kodowaniu kanałowym", "Zastosowania w systemach telekomunikacyjnych"]
    }
};

// Progress tracking - stores completion state for each subject's topics
let progressData = {};

// File storage - stores files for each subject's topics
let filesData = {};

// Supported file types and maximum file size
const SUPPORTED_FILE_TYPES = ['.txt', '.pdf', '.doc', '.docx', '.md', '.rtf'];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB in bytes

// DOM elements
let subjectsGrid;
let totalHoursElement;
let mainView;
let detailView;
let subjectTitle;
let hoursGrid;
let backBtn;
let subjectDescriptionText;
let syllabusChecklist;
let progressText;
let progressPercentage;
let progressFill;
let clearProgressBtn;
let markAllBtn;

// Current subject being viewed
let currentSubject = '';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    subjectsGrid = document.getElementById('subjects-grid');
    totalHoursElement = document.getElementById('total-hours');
    mainView = document.getElementById('main-view');
    detailView = document.getElementById('detail-view');
    subjectTitle = document.getElementById('subject-title');
    hoursGrid = document.getElementById('hours-grid');
    backBtn = document.getElementById('back-btn');
    subjectDescriptionText = document.getElementById('subject-description-text');
    syllabusChecklist = document.getElementById('syllabus-checklist');
    progressText = document.getElementById('progress-text');
    progressPercentage = document.getElementById('progress-percentage');
    progressFill = document.getElementById('progress-fill');
    clearProgressBtn = document.getElementById('clear-progress-btn');
    markAllBtn = document.getElementById('mark-all-btn');

    // Set up event listeners
    backBtn.addEventListener('click', showMainView);
    clearProgressBtn.addEventListener('click', clearProgress);
    markAllBtn.addEventListener('click', markAll);

    // Initialize progress data and files data
    initializeProgressData();
    initializeFilesData();

    // Render the application
    renderSubjects();
    calculateTotalHours();
});

// Initialize progress data structure
function initializeProgressData() {
    Object.keys(syllabi).forEach(subjectName => {
        progressData[subjectName] = {};
        syllabi[subjectName].topics.forEach((topic, index) => {
            progressData[subjectName][index] = false;
        });
    });
}

// Initialize files data structure
function initializeFilesData() {
    Object.keys(syllabi).forEach(subjectName => {
        filesData[subjectName] = {};
        syllabi[subjectName].topics.forEach((topic, index) => {
            filesData[subjectName][index] = [];
        });
    });
}

// Render all subjects as cards
function renderSubjects() {
    subjectsGrid.innerHTML = '';
    
    Object.keys(subjectsData).forEach(subjectName => {
        const subjectData = subjectsData[subjectName];
        const card = createSubjectCard(subjectName, subjectData.Razem);
        subjectsGrid.appendChild(card);
    });
}

// Create a subject card element
function createSubjectCard(name, totalHours) {
    const card = document.createElement('div');
    card.className = 'subject-card';
    card.addEventListener('click', () => showSubjectDetail(name));
    
    card.innerHTML = `
        <div class="subject-name">${name}</div>
        <div class="subject-hours">
            <span class="hours-label">Łączne godziny:</span>
            <div>
                <span class="hours-value">${totalHours}</span>
                <span class="hours-unit">godz.</span>
            </div>
        </div>
    `;
    
    return card;
}

// Calculate and display total hours across all subjects
function calculateTotalHours() {
    const total = Object.values(subjectsData).reduce((sum, subject) => {
        return sum + subject.Razem;
    }, 0);
    
    totalHoursElement.textContent = total + ' godz.';
}

// Show subject detail view
function showSubjectDetail(subjectName) {
    currentSubject = subjectName;
    const subjectData = subjectsData[subjectName];
    const syllabusData = syllabi[subjectName];
    
    // Set subject title
    subjectTitle.textContent = subjectName;
    
    // Set subject description
    subjectDescriptionText.textContent = syllabusData.description;
    
    // Clear and populate hours grid
    hoursGrid.innerHTML = '';
    
    // Class type labels in Polish
    const classTypes = {
        'Wykład': 'Wykład',
        'Laboratorium': 'Laboratorium', 
        'Ćwiczenia': 'Ćwiczenia',
        'Inne': 'Inne'
    };
    
    // Add rows for each class type that has hours > 0
    Object.keys(classTypes).forEach(type => {
        if (subjectData[type] > 0) {
            const row = createHoursRow(classTypes[type], subjectData[type], false);
            hoursGrid.appendChild(row);
        }
    });
    
    // Add total row
    const totalRow = createHoursRow('Razem', subjectData.Razem, true);
    hoursGrid.appendChild(totalRow);
    
    // Render syllabus checklist
    renderSyllabusChecklist(subjectName);
    
    // Update progress display
    updateProgressDisplay();
    
    // Switch views
    mainView.classList.add('hidden');
    detailView.classList.remove('hidden');
}

// Create a hours breakdown row
function createHoursRow(label, hours, isTotal = false) {
    const row = document.createElement('div');
    row.className = isTotal ? 'hours-row hours-row--total' : 'hours-row';
    
    row.innerHTML = `
        <div class="hours-cell hours-cell--label">${label}</div>
        <div class="hours-cell hours-cell--value">${hours}</div>
        <div class="hours-cell hours-cell--unit">godz.</div>
    `;
    
    return row;
}

// Render syllabus checklist for a subject
function renderSyllabusChecklist(subjectName) {
    const syllabusData = syllabi[subjectName];
    syllabusChecklist.innerHTML = '';
    
    syllabusData.topics.forEach((topic, index) => {
        const item = document.createElement('div');
        item.className = 'checklist-item';
        
        // Main checklist content
        const mainContent = document.createElement('div');
        mainContent.className = 'checklist-main';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'checklist-checkbox';
        checkbox.id = `topic-${index}`;
        checkbox.checked = progressData[subjectName][index];
        checkbox.addEventListener('change', () => {
            progressData[subjectName][index] = checkbox.checked;
            updateChecklistItemState(item, checkbox.checked);
            updateProgressDisplay();
        });
        
        const label = document.createElement('label');
        label.className = 'checklist-text';
        label.htmlFor = `topic-${index}`;
        label.textContent = topic;
        
        mainContent.appendChild(checkbox);
        mainContent.appendChild(label);
        
        // Topic indicators (completion + files)
        const indicators = document.createElement('div');
        indicators.className = 'topic-indicators';
        
        const addNotesBtn = document.createElement('button');
        addNotesBtn.className = 'add-notes-btn';
        addNotesBtn.innerHTML = '📎 Dodaj notatki';
        addNotesBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFileManagement(item, subjectName, index);
        });
        
        indicators.appendChild(addNotesBtn);
        
        // File management section
        const fileManagement = createFileManagementSection(subjectName, index);
        
        item.appendChild(mainContent);
        item.appendChild(indicators);
        item.appendChild(fileManagement);
        
        // Set initial state
        updateChecklistItemState(item, checkbox.checked);
        updateFileIndicators(item, subjectName, index);
        
        syllabusChecklist.appendChild(item);
    });
}

// Create file management section for a topic
function createFileManagementSection(subjectName, topicIndex) {
    const section = document.createElement('div');
    section.className = 'file-management';
    section.id = `file-management-${topicIndex}`;
    
    const uploadSection = document.createElement('div');
    uploadSection.className = 'file-upload-section';
    
    // Hidden file input
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.className = 'file-input';
    fileInput.multiple = true;
    fileInput.accept = SUPPORTED_FILE_TYPES.join(',');
    fileInput.id = `file-input-${topicIndex}`;
    
    // File upload area with drag and drop
    const uploadArea = document.createElement('div');
    uploadArea.className = 'file-upload-area';
    uploadArea.innerHTML = `
        <div class="upload-icon">📁</div>
        <div class="upload-text">Przeciągnij pliki tutaj lub kliknij aby wybrać</div>
        <div class="upload-hint">Obsługiwane formaty: ${SUPPORTED_FILE_TYPES.join(', ')} (max 10MB)</div>
    `;
    
    // File upload event listeners
    uploadArea.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        fileInput.click();
    });
    
    fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length > 0) {
            handleFileUpload(e.target.files, subjectName, topicIndex);
            e.target.value = ''; // Reset input to allow same file selection again
        }
    });
    
    // Drag and drop event listeners
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.stopPropagation();
        uploadArea.classList.add('drag-over');
    });
    
    uploadArea.addEventListener('dragleave', (e) => {
        e.preventDefault();
        e.stopPropagation();
        uploadArea.classList.remove('drag-over');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        e.stopPropagation();
        uploadArea.classList.remove('drag-over');
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFileUpload(e.dataTransfer.files, subjectName, topicIndex);
        }
    });
    
    // File list container
    const fileList = document.createElement('div');
    fileList.className = 'file-list';
    fileList.id = `file-list-${topicIndex}`;
    
    uploadSection.appendChild(fileInput);
    uploadSection.appendChild(uploadArea);
    uploadSection.appendChild(fileList);
    section.appendChild(uploadSection);
    
    return section;
}

// Toggle file management section visibility
function toggleFileManagement(item, subjectName, topicIndex) {
    const fileManagement = item.querySelector(`#file-management-${topicIndex}`);
    const addBtn = item.querySelector('.add-notes-btn');
    
    if (fileManagement.classList.contains('open')) {
        fileManagement.classList.remove('open');
        addBtn.classList.remove('active');
        addBtn.innerHTML = '📎 Dodaj notatki';
    } else {
        fileManagement.classList.add('open');
        addBtn.classList.add('active');
        addBtn.innerHTML = '📎 Ukryj notatki';
        renderFileList(subjectName, topicIndex);
    }
}

// Handle file upload
function handleFileUpload(files, subjectName, topicIndex) {
    const validFiles = [];
    const errors = [];
    
    Array.from(files).forEach(file => {
        // Check file type
        const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
        if (!SUPPORTED_FILE_TYPES.includes(fileExtension)) {
            errors.push(`${file.name}: Nieobsługiwany typ pliku`);
            return;
        }
        
        // Check file size
        if (file.size > MAX_FILE_SIZE) {
            errors.push(`${file.name}: Plik zbyt duży (max 10MB)`);
            return;
        }
        
        // Check for duplicates
        const existingFiles = filesData[subjectName][topicIndex];
        if (existingFiles.some(f => f.name === file.name)) {
            errors.push(`${file.name}: Plik o tej nazwie już istnieje`);
            return;
        }
        
        validFiles.push(file);
    });
    
    // Show errors if any
    if (errors.length > 0) {
        alert('Błędy podczas przesyłania plików:\n' + errors.join('\n'));
    }
    
    // Process valid files
    validFiles.forEach(file => {
        const fileObj = {
            id: Date.now() + Math.random(),
            name: file.name,
            size: file.size,
            type: file.type,
            lastModified: file.lastModified
        };
        
        filesData[subjectName][topicIndex].push(fileObj);
    });
    
    // Update UI
    if (validFiles.length > 0) {
        renderFileList(subjectName, topicIndex);
        updateFileIndicators(document.querySelector(`#topic-${topicIndex}`).closest('.checklist-item'), subjectName, topicIndex);
    }
}

// Render file list for a topic
function renderFileList(subjectName, topicIndex) {
    const fileList = document.getElementById(`file-list-${topicIndex}`);
    const files = filesData[subjectName][topicIndex];
    
    if (!fileList) return;
    
    fileList.innerHTML = '';
    
    files.forEach(file => {
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        
        const fileInfo = document.createElement('div');
        fileInfo.className = 'file-info';
        
        const fileIcon = document.createElement('div');
        fileIcon.className = `file-icon ${getFileIconClass(file.name)}`;
        
        const fileDetails = document.createElement('div');
        fileDetails.className = 'file-details';
        
        const fileName = document.createElement('div');
        fileName.className = 'file-name';
        fileName.textContent = file.name;
        
        const fileMeta = document.createElement('div');
        fileMeta.className = 'file-meta';
        fileMeta.textContent = `${formatFileSize(file.size)} • ${getFileType(file.name)}`;
        
        fileDetails.appendChild(fileName);
        fileDetails.appendChild(fileMeta);
        
        fileInfo.appendChild(fileIcon);
        fileInfo.appendChild(fileDetails);
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'file-remove';
        removeBtn.innerHTML = '×';
        removeBtn.title = 'Usuń plik';
        removeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            removeFile(subjectName, topicIndex, file.id);
        });
        
        fileItem.appendChild(fileInfo);
        fileItem.appendChild(removeBtn);
        
        fileList.appendChild(fileItem);
    });
}

// Remove file
function removeFile(subjectName, topicIndex, fileId) {
    filesData[subjectName][topicIndex] = filesData[subjectName][topicIndex].filter(f => f.id !== fileId);
    renderFileList(subjectName, topicIndex);
    const item = document.querySelector(`#topic-${topicIndex}`);
    if (item) {
        updateFileIndicators(item.closest('.checklist-item'), subjectName, topicIndex);
    }
}

// Get file icon class based on file extension
function getFileIconClass(fileName) {
    const extension = fileName.split('.').pop().toLowerCase();
    switch (extension) {
        case 'pdf': return 'pdf';
        case 'doc':
        case 'docx': return 'doc';
        case 'txt':
        case 'md': return 'txt';
        case 'rtf': return 'rtf';
        default: return 'default';
    }
}

// Get file type display name
function getFileType(fileName) {
    const extension = fileName.split('.').pop().toLowerCase();
    const types = {
        'pdf': 'PDF',
        'doc': 'Word',
        'docx': 'Word',
        'txt': 'Tekst',
        'md': 'Markdown',
        'rtf': 'RTF'
    };
    return types[extension] || extension.toUpperCase();
}

// Format file size for display
function formatFileSize(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

// Update file indicators for a topic
function updateFileIndicators(item, subjectName, topicIndex) {
    if (!item) return;
    
    const files = filesData[subjectName][topicIndex];
    const indicators = item.querySelector('.topic-indicators');
    
    if (!indicators) return;
    
    // Remove existing file indicator
    const existingIndicator = indicators.querySelector('.file-indicator');
    if (existingIndicator) {
        existingIndicator.remove();
    }
    
    // Add file indicator if files exist
    if (files.length > 0) {
        const indicator = document.createElement('div');
        indicator.className = 'file-indicator';
        indicator.innerHTML = `📎 ${files.length} ${files.length === 1 ? 'plik' : 'pliki'}`;
        indicators.appendChild(indicator);
        item.classList.add('has-files');
    } else {
        item.classList.remove('has-files');
    }
}

// Update checklist item visual state
function updateChecklistItemState(item, isCompleted) {
    if (isCompleted) {
        item.classList.add('completed');
    } else {
        item.classList.remove('completed');
    }
}

// Update progress display
function updateProgressDisplay() {
    if (!currentSubject || !progressData[currentSubject]) return;
    
    const totalTopics = Object.keys(progressData[currentSubject]).length;
    const completedTopics = Object.values(progressData[currentSubject]).filter(completed => completed).length;
    const percentage = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
    
    progressText.textContent = `${completedTopics} / ${totalTopics} tematów ukończonych`;
    progressPercentage.textContent = `${percentage}%`;
    progressFill.style.width = `${percentage}%`;
}

// Clear all progress for current subject
function clearProgress() {
    if (!currentSubject) return;
    
    // Reset progress data
    Object.keys(progressData[currentSubject]).forEach(topicIndex => {
        progressData[currentSubject][topicIndex] = false;
    });
    
    // Update checkboxes
    const checkboxes = syllabusChecklist.querySelectorAll('.checklist-checkbox');
    checkboxes.forEach((checkbox, index) => {
        checkbox.checked = false;
        const item = checkbox.closest('.checklist-item');
        updateChecklistItemState(item, false);
    });
    
    updateProgressDisplay();
}

// Mark all topics as completed for current subject
function markAll() {
    if (!currentSubject) return;
    
    // Set all progress to true
    Object.keys(progressData[currentSubject]).forEach(topicIndex => {
        progressData[currentSubject][topicIndex] = true;
    });
    
    // Update checkboxes
    const checkboxes = syllabusChecklist.querySelectorAll('.checklist-checkbox');
    checkboxes.forEach((checkbox, index) => {
        checkbox.checked = true;
        const item = checkbox.closest('.checklist-item');
        updateChecklistItemState(item, true);
    });
    
    updateProgressDisplay();
}

// Show main view
function showMainView() {
    detailView.classList.add('hidden');
    mainView.classList.remove('hidden');
    currentSubject = '';
}

// Handle keyboard navigation
document.addEventListener('keydown', function(event) {
    // ESC key to go back to main view
    if (event.key === 'Escape' && !detailView.classList.contains('hidden')) {
        showMainView();
    }
});