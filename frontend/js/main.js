function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('.content-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();

            navLinks.forEach(nav => nav.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active'));

            const targetSectionId = link.getAttribute('data-section');
            const targetSection = document.getElementById(targetSectionId);
            
            link.classList.add('active');
            targetSection.classList.add('active');
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
});
const API_BASE_URL = 'https://localhost:7279';

async function fetchTasks() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/Tasks`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const tasks = await response.json();
        displayTasks(tasks);
    } catch (error) {
        console.error('Failed to fetch tasks:', error);
    }
}

function displayTasks(tasks) {
    const tasksContainer = document.querySelector('.tasks-container');
    tasksContainer.innerHTML = '';

    if (tasks.length === 0) {
        tasksContainer.innerHTML = '<p>لا توجد مهام حاليًا. أضف مهمة جديدة!</p>';
        return;
    }

    tasks.forEach(task => {
        const taskElement = document.createElement('div');
        taskElement.classList.add('task-card');
        if (task.isCompleted) {
            taskElement.classList.add('completed');
        }

        taskElement.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <div class="task-footer">
                <span>تاريخ الانتهاء: ${new Date(task.dueDate).toLocaleDateString()}</span>
                <button class="delete-btn" data-id="${task.id}">حذف</button>
            </div>
        `;
        tasksContainer.appendChild(taskElement);
    });
}

async function addTask(taskData) {
    try {
        const response = await fetch(`${API_BASE_URL}/api/Tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(taskData),
        });
        if (!response.ok) {
            throw new Error('Failed to add task');
        }
        fetchTasks();
    } catch (error) {
        console.error('Error adding task:', error);
    }
}

function setupTaskForm() {
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskForm = document.getElementById('taskForm');
    const cancelBtn = taskForm.querySelector('.cancel-btn');

    addTaskBtn.addEventListener('click', () => {
        taskForm.classList.remove('hidden');
    });

    cancelBtn.addEventListener('click', () => {
        taskForm.classList.add('hidden');
        taskForm.reset();
    });

    taskForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const taskData = {
            userId: 1,
            title: document.getElementById('taskTitle').value,
            description: document.getElementById('taskDesc').value,
            dueDate: document.getElementById('taskDueDate').value,
            isCompleted: false,
            priority: 1
        };

        addTask(taskData);
        
        taskForm.classList.add('hidden');
        taskForm.reset();
    });
}


async function fetchExpenses() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/Expenses`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const expenses = await response.json();
        displayExpenses(expenses);
    } catch (error) {
        console.error('Failed to fetch expenses:', error);
    }
}

function displayExpenses(expenses) {
    const expensesContainer = document.querySelector('.expenses-container');
    expensesContainer.innerHTML = '';

    if (expenses.length === 0) {
        expensesContainer.innerHTML = '<p>لا توجد مصاريف حاليًا. أضف مصروفًا جديدًا!</p>';
        return;
    }

    expenses.forEach(expense => {
        const expenseElement = document.createElement('div');
        expenseElement.classList.add('expense-card');

        expenseElement.innerHTML = `
            <h3>المبلغ: ${expense.amount} جنيه</h3>
            <p>الفئة: ${expense.category}</p>
            <p>الوصف: ${expense.description}</p>
            <div class="expense-footer">
                <span>التاريخ: ${new Date(expense.date).toLocaleDateString()}</span>
            </div>
        `;
        expensesContainer.appendChild(expenseElement);
    });
}

async function addExpense(expenseData) {
    try {
        const response = await fetch(`${API_BASE_URL}/api/Expenses`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(expenseData),
        });
        if (!response.ok) {
            throw new Error('Failed to add expense');
        }
        fetchExpenses();
    } catch (error) {
        console.error('Error adding expense:', error);
    }
}

function setupExpenseForm() {
    const addExpenseBtn = document.getElementById('addExpenseBtn');
    const expenseForm = document.getElementById('expenseForm');
    const cancelBtn = expenseForm.querySelector('.cancel-btn');

    addExpenseBtn.addEventListener('click', () => {
        expenseForm.classList.remove('hidden');
    });

    cancelBtn.addEventListener('click', () => {
        expenseForm.classList.add('hidden');
        expenseForm.reset();
    });

    expenseForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const expenseData = {
            userId: 1,
            amount: parseFloat(document.getElementById('expenseAmount').value),
            category: document.getElementById('expenseCategory').value,
            date: document.getElementById('expenseDate').value,
            description: document.getElementById('expenseDesc').value
        };

        addExpense(expenseData);
        
        expenseForm.classList.add('hidden');
        expenseForm.reset();
    });
}

async function fetchPrayers() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/Prayers`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const prayers = await response.json();
        
        const today = new Date().toISOString().split('T')[0];
        const todayPrayer = prayers.find(p => p.date.split('T')[0] === today);
        
        if (!todayPrayer) {
            await createPrayerRecord();
        } else {
            displayPrayers([todayPrayer]);
        }
    } catch (error) {
        console.error('Failed to fetch prayers:', error);
    }
}

async function createPrayerRecord() {
    try {
        const prayerData = {
            userId: 1,
            fajr: false,
            dhuhr: false,
            asr: false,
            maghrib: false,
            isha: false,
            date: new Date().toISOString().split('T')[0]
        };
        const response = await fetch(`${API_BASE_URL}/api/Prayers`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(prayerData)
        });
        if (!response.ok) {
            throw new Error('Failed to create prayer record');
        }
        fetchPrayers();
    } catch (error) {
        console.error('Error creating prayer record:', error);
    }
}


function displayPrayers(prayers) {
    const prayersContainer = document.querySelector('.prayers-container');
    prayersContainer.innerHTML = '';

    if (prayers.length === 0) {
        prayersContainer.innerHTML = '<p>لا يوجد سجل صلاة لليوم. ابدأ في تسجيل صلواتك!</p>';
        return;
    }

    prayers.forEach(prayer => {
        const prayerCard = document.createElement('div');
        prayerCard.classList.add('prayer-card');
        prayerCard.innerHTML = `
            <h3>${new Date(prayer.date).toLocaleDateString()}</h3>
            <div class="prayer-list">
                <div class="prayer-item" data-prayer-id="${prayer.id}" data-name="Fajr" data-is-completed="${prayer.fajr}">
                    <i class="fas fa-check-circle"></i>
                    <span>الفجر</span>
                </div>
                <div class="prayer-item" data-prayer-id="${prayer.id}" data-name="Dhuhr" data-is-completed="${prayer.dhuhr}">
                    <i class="fas fa-check-circle"></i>
                    <span>الظهر</span>
                </div>
                <div class="prayer-item" data-prayer-id="${prayer.id}" data-name="Asr" data-is-completed="${prayer.asr}">
                    <i class="fas fa-check-circle"></i>
                    <span>العصر</span>
                </div>
                <div class="prayer-item" data-prayer-id="${prayer.id}" data-name="Maghrib" data-is-completed="${prayer.maghrib}">
                    <i class="fas fa-check-circle"></i>
                    <span>المغرب</span>
                </div>
                <div class="prayer-item" data-prayer-id="${prayer.id}" data-name="Isha" data-is-completed="${prayer.isha}">
                    <i class="fas fa-check-circle"></i>
                    <span>العشاء</span>
                </div>
            </div>
        `;

        prayersContainer.appendChild(prayerCard);

        prayerCard.querySelectorAll('.prayer-item').forEach(item => {
            if (item.dataset.isCompleted === 'true') {
                item.classList.add('completed');
            }
            item.addEventListener('click', () => {
                const prayerId = item.dataset.prayerId;
                const prayerName = item.dataset.name;
                const isCompleted = item.dataset.isCompleted === 'true';
                
                updatePrayer(prayerId, prayerName, !isCompleted);
            });
        });
    });
}

async function updatePrayer(id, prayerName, isCompleted) {
    const response = await fetch(`${API_BASE_URL}/api/Prayers/${id}`);
    const prayer = await response.json();

    prayer[prayerName.toLowerCase()] = isCompleted;
    
    try {
        await fetch(`${API_BASE_URL}/api/Prayers/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(prayer),
        });
        fetchPrayers();
    } catch (error) {
        console.error('Error updating prayer:', error);
    }
}

const dailyTips = [
    "من استغفر الله رُزق من حيث لا يحتسب.",
    "الصدقة تطفئ الخطيئة كما يطفئ الماء النار.",
    "أكثروا من الصلاة على النبي محمد صلى الله عليه وسلم.",
    "ابتسامتك في وجه أخيك صدقة.",
    "لا تدع يومك يمر دون ذكر الله."
];

function getDailyTip() {
    const today = new Date();
    const day = today.getDate();
    return dailyTips[day % dailyTips.length];
}

async function fetchDailyDevotions() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/DailyDevotions`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const devotions = await response.json();
        
        const today = new Date().toISOString().split('T')[0];
        const todayDevotion = devotions.find(d => d.date.split('T')[0] === today);

        if (!todayDevotion) {
            await createDailyDevotionsRecord();
        } else {
            displayDailyDevotions([todayDevotion]);
        }
    } catch (error) {
        console.error('Failed to fetch daily devotions:', error);
    }
}

async function createDailyDevotionsRecord() {
    try {
        const devotionData = {
            userId: 1,
            tasbeehCompleted: false,
            istighfarCompleted: false,
            charityCompleted: false,
            dailyTip: getDailyTip(),
            date: new Date().toISOString().split('T')[0]
        };
        const response = await fetch(`${API_BASE_URL}/api/DailyDevotions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(devotionData)
        });
        if (!response.ok) {
            throw new Error('Failed to create daily devotions record');
        }
        fetchDailyDevotions();
    } catch (error) {
        console.error('Error creating daily devotions record:', error);
    }
}

function displayDailyDevotions(devotions) {
    const devotionsContainer = document.querySelector('.daily-devotions-container');
    devotionsContainer.innerHTML = '';
    
    if (devotions.length === 0) {
        devotionsContainer.innerHTML = '<p>لا يوجد سجل أنشطة دينية لليوم.</p>';
        return;
    }

    const devotion = devotions[0];
    
    const devotionList = document.createElement('div');
    devotionList.innerHTML = `
        <div class="devotion-item" data-id="${devotion.id}" data-name="TasbeehCompleted" data-is-completed="${devotion.tasbeehCompleted}">
            <i class="fas fa-check-circle"></i>
            <span>التسبيح</span>
        </div>
        <div class="devotion-item" data-id="${devotion.id}" data-name="IstighfarCompleted" data-is-completed="${devotion.istighfarCompleted}">
            <i class="fas fa-check-circle"></i>
            <span>الاستغفار</span>
        </div>
        <div class="devotion-item" data-id="${devotion.id}" data-name="CharityCompleted" data-is-completed="${devotion.charityCompleted}">
            <i class="fas fa-check-circle"></i>
            <span>الصدقة</span>
        </div>
    `;
    
    devotionsContainer.appendChild(devotionList);

    const tipCard = document.createElement('div');
    tipCard.classList.add('daily-tip');
    tipCard.innerHTML = `
        <h4>نصيحة اليوم</h4>
        <p>${devotion.dailyTip}</p>
    `;
    devotionsContainer.appendChild(tipCard);

    devotionList.querySelectorAll('.devotion-item').forEach(item => {
        if (item.dataset.isCompleted === 'true') {
            item.classList.add('completed');
        }
        item.addEventListener('click', () => {
            const id = item.dataset.id;
            const name = item.dataset.name;
            const isCompleted = item.dataset.isCompleted === 'true';
            updateDailyDevotions(id, name, !isCompleted);
        });
    });
}

async function updateDailyDevotions(id, fieldName, isCompleted) {
    try {
        const response = await fetch(`${API_BASE_URL}/api/DailyDevotions/${id}`);
        const devotion = await response.json();
        
        devotion[fieldName] = isCompleted;
        
        await fetch(`${API_BASE_URL}/api/DailyDevotions/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(devotion),
        });
        
        fetchDailyDevotions();
    } catch (error) {
        console.error('Error updating daily devotion:', error);
    }
}

async function fetchAndDisplayPrayerTimes(city, country) {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;

    try {
        const response = await fetch(`https://api.aladhan.com/v1/calendar/${year}/${month}?city=${city}&country=${country}&method=2`);
        const data = await response.json();
        
        if (data.code === 200 && data.status === 'OK') {
            console.log('Prayer Times fetched:', data.data);
        } else {
            console.error('Failed to fetch prayer times:', data.status);
        }
    } catch (error) {
        console.error('Error fetching prayer times:', error);
    }
}

const surahs = [
    { name: "الفاتحة", number: 1 }, { name: "البقرة", number: 2 },
    { name: "آل عمران", number: 3 }, { name: "النساء", number: 4 },
    { name: "المائدة", number: 5 }, { name: "الأنعام", number: 6 },
    { name: "الأعراف", number: 7 }, { name: "الأنفال", number: 8 },
    { name: "التوبة", number: 9 }, { name: "يونس", number: 10 },
    { name: "هود", number: 11 }, { name: "يوسف", number: 12 },
    { name: "الرعد", number: 13 }, { name: "إبراهيم", number: 14 },
    { name: "الحجر", number: 15 }, { name: "النحل", number: 16 },
    { name: "الإسراء", number: 17 }, { name: "الكهف", number: 18 },
    { name: "مريم", number: 19 }, { name: "طه", number: 20 },
    { name: "الأنبياء", number: 21 }, { name: "الحج", number: 22 },
    { name: "المؤمنون", number: 23 }, { name: "النور", number: 24 },
    { name: "الفرقان", number: 25 }, { name: "الشعراء", number: 26 },
    { name: "النمل", number: 27 }, { name: "القصص", number: 28 },
    { name: "العنكبوت", number: 29 }, { name: "الروم", number: 30 },
    { name: "لقمان", number: 31 }, { name: "السجدة", number: 32 },
    { name: "الأحزاب", number: 33 }, { name: "سبأ", number: 34 },
    { name: "فاطر", number: 35 }, { name: "يس", number: 36 },
    { name: "الصافات", number: 37 }, { name: "ص", number: 38 },
    { name: "الزمر", number: 39 }, { name: "غافر", number: 40 },
    { name: "فصلت", number: 41 }, { name: "الشورى", number: 42 },
    { name: "الزخرف", number: 43 }, { name: "الدخان", number: 44 },
    { name: "الجاثية", number: 45 }, { name: "الأحقاف", number: 46 },
    { name: "محمد", number: 47 }, { name: "الفتح", number: 48 },
    { name: "الحجرات", number: 49 }, { name: "ق", number: 50 },
    { name: "الذاريات", number: 51 }, { name: "الطور", number: 52 },
    { name: "النجم", number: 53 }, { name: "القمر", number: 54 },
    { name: "الرحمن", number: 55 }, { name: "الواقعة", number: 56 },
    { name: "الحديد", number: 57 }, { name: "المجادلة", number: 58 },
    { name: "الحشر", number: 59 }, { name: "الممتحنة", number: 60 },
    { name: "الصف", number: 61 }, { name: "الجمعة", number: 62 },
    { name: "المنافقون", number: 63 }, { name: "التغابن", number: 64 },
    { name: "الطلاق", number: 65 }, { name: "التحريم", number: 66 },
    { name: "الملك", number: 67 }, { name: "القلم", number: 68 },
    { name: "الحاقة", number: 69 }, { name: "المعارج", number: 70 },
    { name: "نوح", number: 71 }, { name: "الجن", number: 72 },
    { name: "المزمل", number: 73 }, { name: "المدثر", number: 74 },
    { name: "القيامة", number: 75 }, { name: "الإنسان", number: 76 },
    { name: "المرسلات", number: 77 }, { name: "النبأ", number: 78 },
    { name: "النازعات", number: 79 }, { name: "عبس", number: 80 },
    { name: "التكوير", number: 81 }, { name: "الانفطار", number: 82 },
    { name: "المطففين", number: 83 }, { name: "الانشقاق", number: 84 },
    { name: "البروج", number: 85 }, { name: "الطارق", number: 86 },
    { name: "الأعلى", number: 87 }, { name: "الغاشية", number: 88 },
    { name: "الفجر", number: 89 }, { name: "البلد", number: 90 },
    { name: "الشمس", number: 91 }, { name: "الليل", number: 92 },
    { name: "الضحى", number: 93 }, { name: "الشرح", number: 94 },
    { name: "التين", number: 95 }, { name: "العلق", number: 96 },
    { name: "القدر", number: 97 }, { name: "البينة", number: 98 },
    { name: "الزلزلة", number: 99 }, { name: "العاديات", number: 100 },
    { name: "القارعة", number: 101 }, { name: "التكاثر", number: 102 },
    { name: "العصر", number: 103 }, { name: "الهمزة", number: 104 },
    { name: "الفيل", number: 105 }, { name: "قريش", number: 106 },
    { name: "الماعون", number: 107 }, { name: "الكوثر", number: 108 },
    { name: "الكافرون", number: 109 }, { name: "النصر", number: 110 },
    { name: "المسد", number: 111 }, { name: "الإخلاص", number: 112 },
    { name: "الفلق", number: 113 }, { name: "الناس", number: 114 }
];


const fetchQuranRecords = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/api/Qurans`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const records = await response.json();
        displayQuranRecords(records);
    } catch (error) {
        console.error('Failed to fetch Quran records:', error);
    }
};

const displayQuranRecords = (records) => {
    const container = document.querySelector('.quran-container');
    container.innerHTML = '';

    if (records.length === 0) {
        container.innerHTML = '<p>لا يوجد سجلات حاليًا. أضف سجلًا جديدًا!</p>';
        return;
    }

    records.forEach(record => {
        const quranCard = document.createElement('div');
        quranCard.classList.add('quran-card');
        quranCard.innerHTML = `
            <h3>${record.surahName}</h3>
            <p>الجزء: ${record.juzNumber}</p>
            <p>تم الحفظ: ${record.isMemorized ? 'نعم' : 'لا'}</p>
            <p>تمت القراءة: ${record.isCompleted ? 'نعم' : 'لا'}</p>
            <div class="quran-actions">
                <button class="delete-btn" data-id="${record.id}">حذف</button>
            </div>
        `;
        container.appendChild(quranCard);

        quranCard.querySelector('.delete-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            deleteQuranRecord(record.id);
        });
    });
};

const deleteQuranRecord = async (id) => {
    try {
        await fetch(`${API_BASE_URL}/api/Qurans/${id}`, {
            method: 'DELETE'
        });
        fetchQuranRecords();
    } catch (error) {
        console.error('Failed to delete Quran record:', error);
    }
};

const addQuranRecord = async (recordData) => {
    try {
        await fetch(`${API_BASE_URL}/api/Qurans`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(recordData)
        });
        fetchQuranRecords();
    } catch (error) {
        console.error('Failed to add Quran record:', error);
    }
};

function setupQuranForm() {
    const quranForm = document.getElementById('quranForm');
    const addQuranRecordBtn = document.getElementById('addQuranRecordBtn');
    const quranCancelBtn = quranForm.querySelector('.cancel-btn');
    const surahSelector = document.getElementById('surahSelector');

    populateSurahSelector(surahSelector);

    addQuranRecordBtn.addEventListener('click', () => {
        quranForm.classList.remove('hidden');
    });

    quranCancelBtn.addEventListener('click', () => {
        quranForm.classList.add('hidden');
        quranForm.reset();
    });

    quranForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const newRecord = {
            userId: 1,
            surahName: document.getElementById('surahName').value,
            juzNumber: parseInt(document.getElementById('juzNumber').value),
            isMemorized: document.getElementById('isMemorized').checked,
            isCompleted: document.getElementById('isCompleted').checked
        };
        await addQuranRecord(newRecord);
        quranForm.classList.add('hidden');
        quranForm.reset();
    });

    surahSelector.addEventListener('change', (e) => {
        updateQuranReader(e.target.value);
    });
}

function populateSurahSelector(selector) {
    selector.innerHTML = '';
    
    const defaultOption = document.createElement('option');
    defaultOption.textContent = "اختر سورة...";
    defaultOption.value = "";
    defaultOption.disabled = true;
    defaultOption.selected = true;
    selector.appendChild(defaultOption);

    surahs.forEach(surah => {
        const option = document.createElement('option');
        option.value = surah.number;
        option.textContent = `${surah.name} (${surah.number})`;
        selector.appendChild(option);
    });
}

function updateQuranReader(surahNumber) {
    const quranReaderFrame = document.getElementById('quranReaderFrame');
    if (surahNumber) {
        quranReaderFrame.src = `https://quran.com/${surahNumber}`;
    } else {
        quranReaderFrame.src = "";
    }
}


const fetchAchievements = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/api/Achievements`);
        const records = await response.json();
        displayAchievements(records);
    } catch (error) {
        console.error('Failed to fetch achievements:', error);
    }
};

const displayAchievements = (records) => {
    const container = document.querySelector('.achievements-container');
    container.innerHTML = '';

    if (records.length === 0) {
        container.innerHTML = '<p>لا يوجد إنجازات حاليًا. أضف إنجازًا جديدًا!</p>';
        return;
    }

    records.forEach(record => {
        const achievementCard = document.createElement('div');
        achievementCard.classList.add('achievement-card');
        achievementCard.innerHTML = `
            <h3>${record.title}</h3>
            <p>${record.description}</p>
            <div class="achievement-actions">
                <button class="delete-btn" data-id="${record.id}">حذف</button>
            </div>
        `;
        container.appendChild(achievementCard);

        achievementCard.querySelector('.delete-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            deleteAchievement(record.id);
        });
    });
};

const deleteAchievement = async (id) => {
    try {
        await fetch(`${API_BASE_URL}/api/Achievements/${id}`, {
            method: 'DELETE'
        });
        fetchAchievements();
    } catch (error) {
        console.error('Failed to delete achievement:', error);
    }
};

const addAchievement = async (recordData) => {
    try {
        await fetch(`${API_BASE_URL}/api/Achievements`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(recordData)
        });
        fetchAchievements();
    } catch (error) {
        console.error('Failed to add achievement:', error);
    }
};

function setupAchievementForm() {
    const achievementForm = document.getElementById('achievementForm');
    const addAchievementBtn = document.getElementById('addAchievementBtn');
    const achievementCancelBtn = achievementForm.querySelector('.cancel-btn');

    addAchievementBtn.addEventListener('click', () => {
        achievementForm.classList.remove('hidden');
    });

    achievementCancelBtn.addEventListener('click', () => {
        achievementForm.classList.add('hidden');
        achievementForm.reset();
    });

    achievementForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const newRecord = {
            userId: 1,
            title: document.getElementById('achievementTitle').value,
            description: document.getElementById('achievementDesc').value,
            dateAchieved: document.getElementById('dateAchieved').value
        };
        await addAchievement(newRecord);
        achievementForm.classList.add('hidden');
        achievementForm.reset();
    });
}
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('.content-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();

            navLinks.forEach(nav => nav.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active'));

            const targetSectionId = link.getAttribute('data-section');
            const targetSection = document.getElementById(targetSectionId);
            
            link.classList.add('active');
            targetSection.classList.add('active');

            if (targetSectionId === 'tasks') {
                fetchTasks();
            } else if (targetSectionId === 'expenses') {
                fetchExpenses();
            } else if (targetSectionId === 'prayers') {
                fetchPrayers();
                fetchDailyDevotions();
            } else if (targetSectionId === 'quran') {
                fetchQuranRecords();
                populateSurahSelector(document.getElementById('surahSelector'));
            } else if (targetSectionId === 'achievements') {
                fetchAchievements();
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    fetchTasks();
    setupTaskForm();
    setupExpenseForm();
    setupQuranForm();
    setupAchievementForm();
});

const toggleForm = (form, button) => {
    form.classList.toggle('hidden');
    button.style.display = form.classList.contains('hidden') ? 'flex' : 'none';
};