const DATA_URL = './data.json';

function isPlainObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isJobEntry(value) {
    return (
        isPlainObject(value) &&
        typeof value.role === 'string' &&
        typeof value.company === 'string' &&
        typeof value.period === 'string' &&
        typeof value.description === 'string'
    );
}

function isSkillEntry(value) {
    return (
        isPlainObject(value) &&
        typeof value.name === 'string' &&
        typeof value.level === 'number' &&
        !Number.isNaN(value.level)
    );
}

function isEducationEntry(value) {
    return (
        isPlainObject(value) &&
        typeof value.degree === 'string' &&
        typeof value.period === 'string' &&
        typeof value.institution === 'string' &&
        typeof value.description === 'string'
    );
}

function isReferenceEntry(value) {
    return (
        isPlainObject(value) &&
        typeof value.name === 'string' &&
        typeof value.address === 'string'
    );
}

function setResumeStatus(message, options = {}) {
    const statusBox = document.querySelector('#resumeStatus');
    const statusText = document.querySelector('#resumeStatusText');
    const retryButton = document.querySelector('#resumeRetryBtn');

    if (!statusBox || !statusText) {
        return;
    }

    if (!message) {
        statusBox.hidden = true;
        statusBox.classList.remove('resume-status--error');
        statusText.textContent = '';

        if (retryButton) {
            retryButton.hidden = true;
        }

        return;
    }

    statusText.textContent = message;
    statusBox.classList.toggle('resume-status--error', Boolean(options.isError));
    statusBox.hidden = false;

    if (retryButton) {
        retryButton.hidden = !Boolean(options.showRetry);
    }
}

async function fetchResumeData(url = DATA_URL) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    const contentType = response.headers.get('content-type') ?? '';

    if (!contentType.includes('application/json')) {
        throw new TypeError('Сервер повернув не JSON');
    }

    return response.json();
}

async function loadResumeData() {
    setResumeStatus('Завантаження даних резюме...', {
        isError: false,
        showRetry: false
    });

    try {
        const data = await fetchResumeData();

        if (!isPlainObject(data) || !isPlainObject(data.person)) {
            throw new TypeError('Некоректна структура файла data.json');
        }

        const firstName = typeof data.person.firstName === 'string' ? data.person.firstName : '';
        const lastName = typeof data.person.lastName === 'string' ? data.person.lastName : '';

        renderPersonName(firstName, lastName, 'personName');
        renderPersonRole(data.person.role, 'personRole');

        const aboutParagraphs = Array.isArray(data.person.about)
            ? data.person.about.filter((item) => typeof item === 'string')
            : [];
        const validJobs = Array.isArray(data.jobs) ? data.jobs.filter(isJobEntry) : [];
        const validSkills = Array.isArray(data.skills) ? data.skills.filter(isSkillEntry) : [];
        const validEducation = Array.isArray(data.education) ? data.education.filter(isEducationEntry) : [];
        const validHobbies = Array.isArray(data.hobbies)
            ? data.hobbies.filter((item) => typeof item === 'string')
            : [];
        const validReferences = Array.isArray(data.references)
            ? data.references.filter(isReferenceEntry)
            : [];

        renderAbout(aboutParagraphs, document.querySelector('#aboutContent'));
        renderJobs(validJobs, document.querySelector('#experienceContent'));
        renderSkills(validSkills, document.querySelector('#skillsList'));
        renderEducation(validEducation, document.querySelector('#educationContent'));
        renderHobbies(validHobbies, document.querySelector('#hobbiesList'));
        renderReferences(validReferences, document.querySelector('#referencesList'));

        setResumeStatus('');
    } catch (error) {
        console.error(error);
        clearResumeContainers();
        setResumeStatus(
            'Не вдалося завантажити дані резюме з data.json. Перевірте запуск через локальний сервер.',
            {
                isError: true,
                showRetry: true
            }
        );
    }
}

function initRetryButton() {
    const retryButton = document.querySelector('#resumeRetryBtn');

    if (!retryButton) {
        return;
    }

    retryButton.addEventListener('click', () => {
        loadResumeData();
    });
}
