 
        document.addEventListener('DOMContentLoaded', () => {
            // ==========================================================================
            // 1. DATA CACHES & PERSISTENT STORAGE ARRAYS
            // ==========================================================================
            let currentMode = 'inventory'; // Track active input configuration state

            let inventory = JSON.parse(localStorage.getItem('sprout_inventory')) || [
                { id: 1, name: "Monstera Deliciosa (Premium)", stock: 45, price: 29.99 },
                { id: 2, name: "Fiddle Leaf Fig (Bushy Style)", stock: 12, price: 49.99 },
                { id: 3, name: "Snake Plant Laurentii", stock: 88, price: 19.99 }
            ];

            let deliveries = JSON.parse(localStorage.getItem('sprout_deliveries')) || [
                { id: 501, customer: "Mark Sterling", item: "Calathea Subscription Bundle", cadence: "Bi-Weekly", active: true },
                { id: 502, customer: "Sarah Jenkins", item: "Low-Light Desktop Set", cadence: "Monthly", active: true },
                { id: 503, customer: "Vanguard Tech HQ", item: "Large Atrium Tree Box", cadence: "Quarterly", active: false }
            ];

            let careReminders = JSON.parse(localStorage.getItem('sprout_care')) || [
                { id: 801, plantGroup: "Tropical Fern Varieties", action: "Execute High-Humidity Mist Iteration", urgency: "High" },
                { id: 802, plantGroup: "Desert Succulents & Cacti", action: "Transition Dry Soil Nitrogen Feeding", urgency: "Low" },
                { id: 803, plantGroup: "Aroids (Monstera / Pothos)", action: "Wipe Down Dusty Foliage Cuticles", urgency: "Medium" }
            ];

            let tickets = JSON.parse(localStorage.getItem('sprout_tickets')) || [
                { id: 101, user: "Alice M.", type: "Delivery Alteration", desc: "Change recurring bi-weekly Fern delivery to monthly intervals." },
                { id: 102, user: "Robert T.", type: "Care Alert Flag", desc: "System auto-reminder sent to client: Yellowing leaves warning." }
            ];

            let appointments = JSON.parse(localStorage.getItem('sprout_appointments')) || [];

            // DOM SELECTORS
            const themeToggleBtn = document.getElementById('theme-toggle');
            const switchThumb = document.getElementById('switch-thumb');
            const formPanelTitle = document.getElementById('formPanelTitle');
            const dynamicFormFields = document.getElementById('dynamicFormFields');
            const dynamicControlForm = document.getElementById('dynamicControlForm');
            const formSubmitBtn = document.getElementById('formSubmitBtn');
            
            // Table Target Selectors
            const inventoryTable = document.getElementById('admin-inventory-table');
            const deliveriesTable = document.getElementById('admin-deliveries-table');
            const careTable = document.getElementById('admin-care-table');
            const messagesBox = document.getElementById('admin-messages-box');
            const schedulerForm = document.getElementById('schedulerForm');
            const resultTableCard = document.getElementById('resultTableCard');
            const tableBody = document.getElementById('tableBody');

            // ==========================================================================
            // 2. DYNAMIC CONTROLLER FIELD SWITCHER
            // ==========================================================================
            function setFormMode(mode) {
                currentMode = mode;
                // De-activate previous dropdown visual select flags
                document.querySelectorAll('.dropdown-item').forEach(item => item.classList.remove('active'));
                
                if (mode === 'inventory') {
                    document.getElementById('mode-inventory').classList.add('active');
                    formPanelTitle.textContent = "Register New Batches / Variations";
                    dynamicFormFields.innerHTML = `
                        <div class="col-md-5"><input type="text" id="pName" class="form-control form-control-lg fs-6 rounded-3" placeholder="Taxonomic / Commercial Name" required></div>
                        <div class="col-md-3"><input type="number" id="pStock" class="form-control form-control-lg fs-6 rounded-3" placeholder="Initial Stock Units" required></div>
                        <div class="col-md-4"><input type="number" id="pPrice" step="0.01" class="form-control form-control-lg fs-6 rounded-3" placeholder="Base Retail Value ($)" required></div>
                    `;
                } else if (mode === 'delivery') {
                    document.getElementById('mode-delivery').classList.add('active');
                    formPanelTitle.textContent = "Establish New Client Delivery Subscription Line";
                    dynamicFormFields.innerHTML = `
                        <div class="col-md-4"><input type="text" id="delCustomer" class="form-control form-control-lg fs-6 rounded-3" placeholder="Customer Name Node" required></div>
                        <div class="col-md-4"><input type="text" id="delItem" class="form-control form-control-lg fs-6 rounded-3" placeholder="Plant / Assortment Array" required></div>
                        <div class="col-md-4">
                            <select id="delCadence" class="form-select form-select-lg fs-6 rounded-3">
                                <option>Weekly</option><option selected>Bi-Weekly</option><option>Monthly</option><option>Quarterly</option>
                            </select>
                        </div>
                    `;
                } else if (mode === 'care') {
                    document.getElementById('mode-care').classList.add('active');
                    formPanelTitle.textContent = "Issue New Regional Care Protocol Alert";
                    dynamicFormFields.innerHTML = `
                        <div class="col-md-4"><input type="text" id="careGroup" class="form-control form-control-lg fs-6 rounded-3" placeholder="Target Cultivar Group" required></div>
                        <div class="col-md-5"><input type="text" id="careAction" class="form-control form-control-lg fs-6 rounded-3" placeholder="Operational Action Required" required></div>
                        <div class="col-md-3">
                            <select id="careUrgency" class="form-select form-select-lg fs-6 rounded-3">
                                <option class="text-danger fw-bold">High</option><option class="text-warning" selected>Medium</option><option class="text-info">Low</option>
                            </select>
                        </div>
                    `;
                }
            }

            // Dropdown routing triggers
            document.getElementById('mode-inventory').addEventListener('click', (e) => { e.preventDefault(); setFormMode('inventory'); });
            document.getElementById('mode-delivery').addEventListener('click', (e) => { e.preventDefault(); setFormMode('delivery'); });
            document.getElementById('mode-care').addEventListener('click', (e) => { e.preventDefault(); setFormMode('care'); });

            // Initialize default template layout instantly
            setFormMode('inventory');

            // ==========================================================================
            // 3. DATA SUBMISSION ENGINE PROCESSOR
            // ==========================================================================
            dynamicControlForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                if (currentMode === 'inventory') {
                    inventory.unshift({
                        id: Date.now(),
                        name: document.getElementById('pName').value,
                        stock: parseInt(document.getElementById('pStock').value),
                        price: parseFloat(document.getElementById('pPrice').value)
                    });
                    renderInventory();
                } else if (currentMode === 'delivery') {
                    deliveries.unshift({
                        id: Date.now(),
                        customer: document.getElementById('delCustomer').value,
                        item: document.getElementById('delItem').value,
                        cadence: document.getElementById('delCadence').value,
                        active: true
                    });
                    renderDeliveries();
                    document.getElementById('deliveries-tab').click(); // Auto-switch focus to deliveries
                } else if (currentMode === 'care') {
                    careReminders.unshift({
                        id: Date.now(),
                        plantGroup: document.getElementById('careGroup').value,
                        action: document.getElementById('careAction').value,
                        urgency: document.getElementById('careUrgency').value
                    });
                    renderCare();
                    document.getElementById('care-tab').click(); // Auto-switch focus to care logs
                }
                dynamicControlForm.reset();
            });

            // ==========================================================================
            // 4. TAB-SPECIFIC SYSTEM RENDERING PANELS
            // ==========================================================================
            
            // Panel 1: Inventory
            function renderInventory() {
                localStorage.setItem('sprout_inventory', JSON.stringify(inventory));
                inventoryTable.innerHTML = '';
                if(inventory.length === 0) {
                    inventoryTable.innerHTML = `<tr><td colspan="4" class="text-center text-muted py-3">Catalog clear.</td></tr>`;
                    return;
                }
                inventory.forEach(item => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td><span class="fw-semibold d-block">${item.name}</span><span class="text-muted small">SKU: SPT-${item.id % 10000}</span></td>
                        <td><span class="badge ${item.stock < 15 ? 'bg-danger-subtle text-danger' : 'bg-success-subtle text-success'} px-2 py-1">${item.stock} Units</span></td>
                        <td class="fw-medium">$${item.price.toFixed(2)}</td>
                        <td class="text-end"><button class="btn btn-sm btn-outline-danger border-0 rm-inv" data-id="${item.id}">Archived</button></td>
                    `;
                    inventoryTable.appendChild(tr);
                });
                document.querySelectorAll('.rm-inv').forEach(btn => btn.addEventListener('click', (e) => {
                    inventory = inventory.filter(i => i.id !== parseInt(e.target.dataset.id)); renderInventory();
                }));
            }

            // Panel 2: Deliveries Tracking Subsystem
            function renderDeliveries() {
                localStorage.setItem('sprout_deliveries', JSON.stringify(deliveries));
                deliveriesTable.innerHTML = '';
                if(deliveries.length === 0) {
                    deliveriesTable.innerHTML = `<tr><td colspan="4" class="text-center text-muted py-3">No tracking subscription deliveries found.</td></tr>`;
                    return;
                }
                deliveries.forEach(del => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td><span class="fw-semibold d-block">${del.customer}</span><span class="text-muted small">ID: SUB-${del.id % 10000}</span></td>
                        <td><span class="text-muted">${del.item}</span></td>
                        <td><span class="badge bg-secondary-subtle text-dark">${del.cadence}</span></td>
                        <td class="text-end">
                            <button class="btn btn-sm togg-active ${del.active ? 'btn-success' : 'btn-outline-secondary'}" data-id="${del.id}">
                                ${del.active ? 'Active Routing' : 'Paused Node'}
                            </button>
                        </td>
                    `;
                    deliveriesTable.appendChild(tr);
                });
                document.querySelectorAll('.togg-active').forEach(btn => btn.addEventListener('click', (e) => {
                    let target = deliveries.find(d => d.id === parseInt(e.target.dataset.id));
                    if(target) { target.active = !target.active; renderDeliveries(); }
                }));
            }

            // Panel 3: Seasonal/Nursery Care Checklists Subsystem
            function renderCare() {
                localStorage.setItem('sprout_care', JSON.stringify(careReminders));
                careTable.innerHTML = '';
                if(careReminders.length === 0) {
                    careTable.innerHTML = `<tr><td colspan="4" class="text-center text-muted py-3">All care loops completely processed.</td></tr>`;
                    return;
                }
                careReminders.forEach(care => {
                    let badgeClass = 'bg-info-subtle text-info';
                    if (care.urgency === 'High') badgeClass = 'bg-danger-subtle text-danger fw-bold';
                    if (care.urgency === 'Medium') badgeClass = 'bg-warning-subtle text-warning';

                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td class="fw-semibold">${care.plantGroup}</td>
                        <td><span class="text-muted small">${care.action}</span></td>
                        <td><span class="badge ${badgeClass}">${care.urgency} Priority</span></td>
                        <td class="text-end"><button class="btn btn-sm btn-outline-success fire-alert border-0" data-id="${care.id}">🚀 Send Broadcast</button></td>
                    `;
                    careTable.appendChild(tr);
                });
                document.querySelectorAll('.fire-alert').forEach(btn => btn.addEventListener('click', (e) => {
                    let matched = careReminders.find(c => c.id === parseInt(e.target.dataset.id));
                    if(matched) {
                        tickets.unshift({ id: Date.now(), user: "System Alert", type: "Care Broadcast", desc: `Dispatched to app handlers: ${matched.plantGroup} - ${matched.action}` });
                        renderTickets();
                    }
                }));
            }

            // ==========================================================================
            // 5. REMAINING LEGACY PROTOCOLS (Theme Switcher, Sidebar Logs, Landscaping)
            // ==========================================================================
            function initTheme() {
                const savedTheme = localStorage.getItem('sprout_theme') || 'light';
                document.documentElement.setAttribute('data-bs-theme', savedTheme);
                switchThumb.textContent = savedTheme === 'dark' ? '🌙' : '☀️';
            }

            themeToggleBtn.addEventListener('click', () => {
                const currentTheme = document.documentElement.getAttribute('data-bs-theme');
                const newTheme = currentTheme === 'light' ? 'dark' : 'light';
                document.documentElement.setAttribute('data-bs-theme', newTheme);
                localStorage.setItem('sprout_theme', newTheme);
                switchThumb.textContent = newTheme === 'dark' ? '🌙' : '☀️';
            });

            function renderTickets() {
                localStorage.setItem('sprout_tickets', JSON.stringify(tickets));
                messagesBox.innerHTML = '';
                if (tickets.length === 0) {
                    messagesBox.innerHTML = `<div class="text-center text-muted py-4 small">All customer alert pipes synchronized.</div>`;
                    return;
                }
                tickets.forEach(ticket => {
                    const div = document.createElement('div');
                    div.className = "p-3 rounded-3 border bg-body-tertiary position-relative shadow-sm";
                    div.innerHTML = `
                        <div class="d-flex justify-content-between align-items-start mb-1">
                            <span class="fw-bold small">${ticket.user}</span>
                            <span class="badge bg-primary-subtle text-primary small" style="font-size: 0.7rem;">${ticket.type}</span>
                        </div>
                        <p class="small text-muted mb-0 pe-4">${ticket.desc}</p>
                        <button class="btn p-0 position-absolute end-0 bottom-0 mb-2 me-3 resolve-ticket-btn text-success border-0 small" data-id="${ticket.id}">✓ Close</button>
                    `;
                    messagesBox.appendChild(div);
                });
                document.querySelectorAll('.resolve-ticket-btn').forEach(btn => btn.addEventListener('click', (e) => {
                    tickets = tickets.filter(t => t.id !== parseInt(e.target.getAttribute('data-id'))); renderTickets();
                }));
            }

            function renderAppointments() {
                localStorage.setItem('sprout_appointments', JSON.stringify(appointments));
                tableBody.innerHTML = '';
                if (appointments.length === 0) { resultTableCard.classList.add('d-none'); return; }
                resultTableCard.classList.remove('d-none');
                appointments.forEach(app => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `<td class="fw-semibold">${app.tier}</td><td><span class="text-muted">${app.date}</span></td><td><span class="badge bg-secondary-subtle text-dark">${app.window}</span></td>`;
                    tableBody.appendChild(tr);
                });
            }

            schedulerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                appointments.push({
                    tier: document.getElementById('serviceTier').value,
                    date: document.getElementById('targetDate').value,
                    window: document.getElementById('targetWindow').value
                });
                renderAppointments(); schedulerForm.reset();
            });

            // Initialize App
            initTheme();
            renderInventory();
            renderDeliveries();
            renderCare();
            renderTickets();
            renderAppointments();
        });
    