const knowledgeBase = {
    'start': {
        question: "What is the primary symptom your computer is experiencing?",
        options: [
            { text: "PC won't turn on (No Power)", next: 'q_cable' },
            { text: "System runs very slowly", next: 'q_ram' },
            { text: "No Internet Connection", next: 'q_other_devices' },
            { text: "Blue Screen of Death (BSOD)", next: 'q_driver' }
        ]
    },
    // --- No Power Branch ---
    'q_cable': {
        question: "Is the power cable successfully plugged into the PC and wall?",
        options: [
            { text: "Yes, it's secure", next: 'q_outlet' },
            { text: "No, or I'm not sure", next: 'r_plug_in' }
        ]
    },
    'q_outlet': {
        question: "Have you tested the wall socket with another device (e.g., a lamp)? Does it work?",
        options: [
            { text: "Yes, the outlet works", next: 'q_fan' },
            { text: "No, the outlet seems dead", next: 'r_bad_outlet' }
        ]
    },
    'q_fan': {
        question: "When you press the power button, do you hear any fans spinning or see lights?",
        options: [
            { text: "Yes, fans spin / lights on", next: 'r_display_issue' },
            { text: "No, complete silence", next: 'r_psu_fail' }
        ]
    },
    // --- Slow Performance Branch ---
    'q_ram': {
        question: "Open Task Manager (Ctrl+Shift+Esc). Is Memory (RAM) usage above 90%?",
        options: [
            { text: "Yes, it's very high", next: 'r_ram_upgrade' },
            { text: "No, it's normal", next: 'q_disk' }
        ]
    },
    'q_disk': {
        question: "In Task Manager, is the Disk usage stuck at 100%?",
        options: [
            { text: "Yes, 100% Disk Usage", next: 'r_hdd_bottleneck' },
            { text: "No, Disk usage is low", next: 'r_maintenance' }
        ]
    },
    // --- Internet Branch ---
    'q_other_devices': {
        question: "Are other devices (phones, laptops) able to connect to the WiFi?",
        options: [
            { text: "Yes, they work fine", next: 'r_adapter_issue' },
            { text: "No, nothing connects", next: 'r_router_issue' }
        ]
    },
    // --- BSOD Branch ---
    'q_driver': {
        question: "Did this start happening after a recent driver or windows update?",
        options: [
            { text: "Yes, recently updated", next: 'r_driver_rollback' },
            { text: "No, it was random", next: 'r_bsod_general' }
        ]
    },
    
    // --- Results ---
    'r_plug_in': {
        result: true,
        text: "Please plug the power cable in securely at both ends and try again. Sometimes loose cables are the only issue."
    },
    'r_bad_outlet': {
        result: true,
        text: "The wall outlet appears to be faulty. Try plugging your computer into a different socket or use a different power strip."
    },
    'r_psu_fail': {
        result: true,
        text: "It is likely a Power Supply Unit (PSU) failure or a dead Motherboard. Since there is absolutely no power/sound, professional hardware repair is recommended."
    },
    'r_display_issue': {
        result: true,
        text: "The computer is receiving power (fans are on), but you see nothing. This suggests a Display issue, bad Monitor Cable, or a faulty Graphics Card."
    },
    'r_ram_upgrade': {
        result: true,
        text: "Your system has insufficient RAM for the tasks you are running. Close background applications (like browser tabs) or consider upgrading your RAM capacity."
    },
    'r_hdd_bottleneck': {
        result: true,
        text: "Your Hard Drive is bottlenecking the system. If you are using an old mechanical HDD, upgrading to an SSD (Solid State Drive) will drastically improve performance."
    },
    'r_maintenance': {
        result: true,
        text: "Hardware usage looks normal. The slowness is likely due to software bloat or malware. Run a full antivirus scan and use a tool like CCleaner to remove temporary files."
    },
    'r_adapter_issue': {
        result: true,
        text: "Since other devices work, the issue is isolated to this PC. Reinstall your Network Adapter drivers from the Device Manager or check/reset your WiFi settings."
    },
    'r_router_issue': {
        result: true,
        text: "No devices can connect, which indicates a Router or ISP outage. Restart your router (unplug for 30s). If that fails, contact your Internet Service Provider."
    },
    'r_driver_rollback': {
        result: true,
        text: "The recent update likely introduced a conflict. Boot into Safe Mode and 'Roll Back' the driver in Device Manager, or uninstall the recent Windows Update."
    },
    'r_bsod_general': {
        result: true,
        text: "Random Blue Screens can be tricky. Note down the specific 'Stop Code' on the screen (e.g., MEMORY_MANAGEMENT). First step: Reseat your RAM sticks and Graphics Card."
    }
};

const appContainer = document.getElementById('app-container');
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');

const questionText = document.getElementById('question-text');
const optionsGrid = document.getElementById('options-grid');
const resultText = document.getElementById('result-text');

let currentNode = 'start';

function startDiagnostics() {
    currentNode = 'start';
    showScreen(questionScreen);
    renderNode(currentNode);
}

function renderNode(nodeId) {
    const data = knowledgeBase[nodeId];
    
    // Fade out effect could go here, but doing simple switch for responsiveness
    questionText.textContent = data.question;
    optionsGrid.innerHTML = ''; // Clear previous options

    data.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.textContent = opt.text;
        btn.onclick = () => handleChoice(opt.next);
        optionsGrid.appendChild(btn);
    });
}

function handleChoice(nextNodeId) {
    const nextData = knowledgeBase[nextNodeId];
    
    if (nextData.result) {
        showResult(nextData.text);
    } else {
        currentNode = nextNodeId;
        renderNode(currentNode);
    }
}

function showResult(text) {
    resultText.textContent = text;
    showScreen(resultScreen);
}

function resetApp() {
    currentNode = 'start';
    showScreen(startScreen);
}

function showScreen(screenElement) {
    // Hide all
    [startScreen, questionScreen, resultScreen].forEach(el => {
        el.classList.remove('active');
        // small timeout to allow display:none to apply if we were animating
    });
    
    // Show one
    screenElement.classList.add('active');
}
