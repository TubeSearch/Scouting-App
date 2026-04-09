// ─────────────────────────────────────────────────────────────────────────
    // CONFETTI
    // ─────────────────────────────────────────────────────────────────────────
    function triggerSideConfetti() {
        const end = Date.now() + (3 * 1000);
        (function frame() {
            confetti({ particleCount: 2, angle: 60, spread: 55, origin: { x: 0, y: 0.6 } });
            confetti({ particleCount: 2, angle: 120, spread: 55, origin: { x: 1, y: 0.6 } });
            if (Date.now() < end) requestAnimationFrame(frame);
        }());
    }
    document.addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 'a') triggerSideConfetti(); });

    // ─────────────────────────────────────────────────────────────────────────
    // NOTIFICATIONS
    // ─────────────────────────────────────────────────────────────────────────
    function showNotification(message, type) {
        type = type || 'info';
        var container = document.getElementById('notification-container');
        var notification = document.createElement('div');
        notification.className = 'notification ' + type;
        var messageDiv = document.createElement('div');
        messageDiv.className = 'notification-message';
        messageDiv.textContent = message;
        var closeBtn = document.createElement('button');
        closeBtn.className = 'notification-close';
        closeBtn.innerHTML = '×';
        closeBtn.onclick = function() {
            notification.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(function() { if (notification.parentNode) notification.parentNode.removeChild(notification); }, 300);
        };
        notification.appendChild(messageDiv);
        notification.appendChild(closeBtn);
        container.appendChild(notification);
        setTimeout(function() {
            if (notification.parentNode) {
                notification.style.animation = 'fadeOut 0.3s ease forwards';
                setTimeout(function() { if (notification.parentNode) notification.parentNode.removeChild(notification); }, 300);
            }
        }, 3000);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // MODAL
    // ─────────────────────────────────────────────────────────────────────────
    var modalCallback = null;
    function showModal(title, placeholder, defaultValue, callback) {
        document.getElementById('modal-title').textContent = title;
        var input = document.getElementById('modal-input');
        input.placeholder = placeholder || '';
        input.value = defaultValue || '';
        modalCallback = callback;
        document.getElementById('modal-overlay').classList.add('show');
        input.focus(); input.select();
    }
    function closeModal() { document.getElementById('modal-overlay').classList.remove('show'); modalCallback = null; }
    function confirmModal() {
        var value = document.getElementById('modal-input').value.trim();
        if (modalCallback) modalCallback(value);
        closeModal();
    }
    document.addEventListener('DOMContentLoaded', function() {
        var mi = document.getElementById('modal-input');
        var mc = document.getElementById('modal-confirm');
        if (mi) mi.addEventListener('keypress', function(e) { if (e.key === 'Enter') confirmModal(); });
        if (mc) mc.onclick = confirmModal;
    });

    // ─────────────────────────────────────────────────────────────────────────
    // SIDEBAR
    // ─────────────────────────────────────────────────────────────────────────
    function toggleSidebar() {
        var sidebar = document.getElementById('sidebar');
        var overlay = document.getElementById('sidebar-overlay');
        sidebar.classList.toggle('open');
        if (sidebar.classList.contains('open')) {
            overlay.style.display = 'block'; sidebar.style.zIndex = 2000;
        } else {
            overlay.style.display = 'none'; sidebar.style.zIndex = 1000;
        }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // DEFAULT FORM JSONS (embedded)
    // ─────────────────────────────────────────────────────────────────────────
    var DEFAULT_FORM_JSON = {
      "name": "Match Scouting Form", "version": "1.0",
      "fields": [
        {"label":"Team Number","type":"number","required":true},
        {"label":"Match Number","type":"number","required":true},
        {"label":"Scouter Name","type":"text","required":true},
        {"label":"Auto Action","type":"select","required":false,"options":"None, Scoring Attempt, Successfully scored, Filled Hopper, Climbed, Filled and scored"},
        {"label":"Primary Path","type":"select","required":false,"options":"Trench, Bump, Both"},
        {"label":"Climb Level","type":"select","required":false,"options":"None, Park, Level 1, Level 2, Level 3"},
        {"label":"Climb Result","type":"select","required":false,"options":"Succesful, Attempted, Failed"},
        {"label":"If failed or attempted explain what happened","type":"text","required":false},
        {"label":"Did they only score from one location?","type":"checkbox","required":false},
        {"label":"Notes (Add anything like robot broke this match or if they can score or not be descriptive)","type":"text","required":false}
      ]
    };

    var EMBEDDED_DEFAULT_FORM = {
      "name": "Match Scouting Form", "version": "1.0",
      "fields": [
        {"label":"Scouter Name","type":"text","required":true},
        {"label":"Team Number","type":"number","required":true},
        {"label":"Match Number","type":"number","required":true},
        {"label":"L1 - Scored","type":"counter","required":false},
        {"label":"L1 - Missed","type":"counter","required":false},
        {"label":"L2 - Scored","type":"counter","required":false},
        {"label":"L2 - Missed","type":"counter","required":false},
        {"label":"L3 - Scored","type":"counter","required":false},
        {"label":"L3 - Missed","type":"counter","required":false},
        {"label":"L4 - Scored","type":"counter","required":false},
        {"label":"L4 - Missed","type":"counter","required":false},
        {"label":"Climb","type":"select","required":false,"options":"Park, Shalow, Deep, None"}
      ]
    };

    var EMBEDDED_PIT_FORM = {
  "name": "2026 City of Fountains",
  "version": "1.0",
  "fields": [
    {
      "label": "Team Number",
      "type": "number",
      "required": true
    },
    {
      "label": "Scouter Name",
      "type": "text",
      "required": true
    },
    {
      "label": "Robot Photo",
      "type": "robot_image",
      "required": false
    },
    {
      "label": "Robot Weight",
      "type": "number",
      "required": false
    },
    {
      "label": "Drive Train Type",
      "type": "select",
      "required": false,
      "options": "Swerve, Mecanum, Tank, Other"
    },
    {
      "label": "Shooter Type",
      "type": "select",
      "required": false,
      "options": "Fixed Shooter, Turret"
    },
    {
      "label": "Scoring Locations",
      "type": "select",
      "required": false,
      "options": "Fixed Locations, Anywhere, Anywhere while scoring, other"
    },
    {
      "label": "Can Climb",
      "type": "checkbox",
      "required": false
    },
    {
      "label": "Climb Type",
      "type": "select",
      "required": false,
      "options": "L1, L2, L3"
    },
    {
      "label": "Programming Langauge",
      "type": "select",
      "required": true,
      "options": "C++, Java, Python, Other"
    },
    {
      "label": "Notes",
      "type": "text",
      "required": false
    }
  ]
};

    // ─────────────────────────────────────────────────────────────────────────
    // SCOUTING CORE
    // ─────────────────────────────────────────────────────────────────────────
    var scoutingData = {};
    var currentTemplate = null;
    var lastMatchNumber = 0;
    var formLoaded = false;
    var isPitScouting = false;

    function validateForm(form) {
        if (!form || typeof form !== 'object') return false;
        if (!form.name || typeof form.name !== 'string') return false;
        if (!form.fields || !Array.isArray(form.fields)) return false;
        for (var i = 0; i < form.fields.length; i++) {
            var field = form.fields[i];
            if (!field.label || typeof field.label !== 'string') return false;
            var validTypes = ['number', 'text', 'checkbox', 'counter', 'select', 'robot_image'];
            if (validTypes.indexOf(field.type) === -1) return false;
            if (field.type === 'select' && !field.options) return false;
        }
        return true;
    }

    function loadFormFromFile(filename, storageKey, callback) {
        if (filename === 'default-form.json' && EMBEDDED_DEFAULT_FORM) {
            if (validateForm(EMBEDDED_DEFAULT_FORM)) {
                localStorage.setItem(storageKey, JSON.stringify(EMBEDDED_DEFAULT_FORM));
                if (callback) callback(EMBEDDED_DEFAULT_FORM); return;
            }
        }
        if (filename === 'pitscoutingform.json') {
            // First check localStorage for a custom editor-saved version
            var stored = localStorage.getItem('pit_scout_template');
            if (stored) {
                try {
                    var parsed = JSON.parse(stored);
                    if (validateForm(parsed)) { if (callback) callback(parsed); return; }
                } catch(e) {}
            }
            // Fall back to embedded
            if (EMBEDDED_PIT_FORM && validateForm(EMBEDDED_PIT_FORM)) {
                localStorage.setItem(storageKey, JSON.stringify(EMBEDDED_PIT_FORM));
                if (callback) callback(EMBEDDED_PIT_FORM); return;
            }
        }

        function loadWithXHR(filePath, onSuccess, onError) {
            var xhr = new XMLHttpRequest();
            var timeout = setTimeout(function() { xhr.abort(); onError('Timeout'); }, 5000);
            xhr.open('GET', filePath, true);
            xhr.onreadystatechange = function() {
                if (xhr.readyState === 4) {
                    clearTimeout(timeout);
                    if (xhr.status === 200 || xhr.status === 0) {
                        try {
                            if (!xhr.responseText || xhr.responseText.trim() === '') { onError('Empty response'); return; }
                            onSuccess(JSON.parse(xhr.responseText));
                        } catch (e) { onError('Parse error: ' + e.message); }
                    } else { onError('HTTP ' + xhr.status); }
                }
            };
            xhr.onerror = function() { clearTimeout(timeout); onError('Network error'); };
            xhr.timeout = 5000;
            xhr.send();
        }

        var isAndroid = window.location.protocol === 'file:' || window.location.href.indexOf('android_asset') !== -1;
        var currentPath = window.location.pathname;
        var basePath = currentPath.substring(0, currentPath.lastIndexOf('/') + 1);
        var pathsToTry = [filename, './' + filename];
        if (isAndroid || window.location.href.indexOf('file://') === 0) {
            pathsToTry.push('file:///android_asset/public/' + filename, '/android_asset/public/' + filename, basePath + filename, window.location.origin + basePath + filename);
        } else {
            pathsToTry.push(basePath + filename, window.location.origin + basePath + filename);
        }
        var idx = 0;
        function tryNextPath() {
            if (idx >= pathsToTry.length) {
                var ts = localStorage.getItem(storageKey);
                if (ts) { try { var p = JSON.parse(ts); if (validateForm(p)) { if (callback) callback(p); return; } } catch(e) {} }
                if (callback) callback(null); return;
            }
            var cp = pathsToTry[idx];
            loadWithXHR(cp, function(parsed) {
                if (validateForm(parsed)) { localStorage.setItem(storageKey, JSON.stringify(parsed)); if (callback) callback(parsed); }
                else { idx++; tryNextPath(); }
            }, function() { idx++; tryNextPath(); });
        }
        if (isAndroid || window.location.protocol === 'file:') { tryNextPath(); }
        else {
            fetch(filename).then(function(r) { if (!r.ok) throw new Error(); return r.json(); })
                .then(function(p) { if (validateForm(p)) { localStorage.setItem(storageKey, JSON.stringify(p)); if (callback) callback(p); } else throw new Error(); })
                .catch(function() { tryNextPath(); });
        }
    }

    function loadDefaultForm(callback) {
        if (EMBEDDED_DEFAULT_FORM && validateForm(EMBEDDED_DEFAULT_FORM)) {
            localStorage.setItem('scout_template', JSON.stringify(EMBEDDED_DEFAULT_FORM));
            formLoaded = true;
            var s = document.getElementById('match-status');
            if (s) s.innerText = 'Form Ready - Embedded Template';
            if (callback) callback();
        } else {
            loadFormFromFile('default-form.json', 'scout_template', function(parsed) {
                if (parsed) { formLoaded = true; var s = document.getElementById('match-status'); if (s) s.innerText = 'Form Ready - Loaded from file'; }
                else { var s = document.getElementById('match-status'); if (s) s.innerText = 'Form Error - Check console'; showNotification('Could not load default-form.json. Please import form manually.', 'error'); }
                if (callback) callback();
            });
        }
    }
    loadDefaultForm();

    function showPage(id) {
        var sidebar = document.getElementById('sidebar');
        var sidebarOverlay = document.getElementById('sidebar-overlay');
        if (sidebar) { sidebar.classList.remove('open'); sidebar.style.zIndex = 1000; }
        if (sidebarOverlay) sidebarOverlay.style.display = 'none';
        var pages = document.querySelectorAll('.page');
        for (var i = 0; i < pages.length; i++) pages[i].classList.remove('active');
        document.getElementById(id).classList.add('active');
        window.scrollTo(0, 0);
        if (id === 'saved-data') refreshSavedData();
        if (id === 'pit-editor') pfeInit();
    }

    function importFile(input) {
        var file = input.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function(e) { document.getElementById('json-input').value = e.target.result; importForm(); };
        reader.readAsText(file);
    }

    function importForm() {
        try {
            var raw = document.getElementById('json-input').value;
            if (!raw.trim()) { showNotification("No data to apply.", "error"); return; }
            var parsed = JSON.parse(raw);
            if (!validateForm(parsed)) { showNotification("Invalid form structure. 'select' type requires an 'options' field.", "error"); return; }
            localStorage.setItem('scout_template', JSON.stringify(parsed));
            formLoaded = true;
            showNotification("Form loaded successfully!", "success");
            window.location.href = 'index.html';
        } catch(e) { showNotification("JSON Error: " + e.message, "error"); }
    }

    function renderField(field, index) {
        var key = 'field_' + index;
        var html = '<div class="card"><label>' + field.label + '</label>';
        if (field.type === 'number') {
            html += '<input type="number" value="' + (scoutingData[key] || "") + '" oninput="scoutingData[\'' + key + '\']=this.value">';
        } else if (field.type === 'text') {
            html += '<textarea oninput="scoutingData[\'' + key + '\']=this.value" placeholder="Enter details...">' + (scoutingData[key] || "") + '</textarea>';
        } else if (field.type === 'checkbox') {
            var activeClass = scoutingData[key] ? 'checked' : '';
            html += '<div class="check-container ' + activeClass + '" id="cont_' + key + '" onclick="toggleCheck(\'' + key + '\')"><span></span><div class="custom-check"></div></div>';
        } else if (field.type === 'counter') {
            html += '<div class="counter-box"><button class="btn-qty minus" onclick="updateVal(\'' + key + '\', -1)">-</button><span class="count-display" id="v_' + key + '">' + (scoutingData[key] || 0) + '</span><button class="btn-qty plus" onclick="updateVal(\'' + key + '\', 1)">+</button></div>';
        } else if (field.type === 'select') {
            var options = [];
            if (typeof field.options === 'string') options = field.options.split(',').map(function(o) { return o.trim(); });
            else if (Array.isArray(field.options)) options = field.options;
            html += '<select onchange="scoutingData[\'' + key + '\']=this.value">';
            html += '<option value="" disabled ' + (!scoutingData[key] ? 'selected' : '') + '>Choose</option>';
            for (var o = 0; o < options.length; o++) {
                var selected = scoutingData[key] === options[o] ? 'selected' : '';
                html += '<option value="' + options[o] + '" ' + selected + '>' + options[o] + '</option>';
            }
            html += '</select>';
        } else if (field.type === 'robot_image') {
            var hasImage = !!(scoutingData[key] && scoutingData[key].startsWith('data:image'));
            html += '<div class="robot-img-field">';
            // Hidden input fallback if direct camera stream is unavailable
            html += '<input type="file" accept="image/*" capture="environment" style="display:none;" id="img-input-' + key + '" onchange="handleRobotImageCapture(\'' + key + '\', this)">';
            // Capture button (hidden if image already captured)
            html += '<button type="button" class="robot-img-capture-btn" id="img-btn-' + key + '" style="' + (hasImage ? 'display:none;' : '') + '" onclick="openRobotCamera(\'' + key + '\')">';
            html += '<span class="cam-icon">📷</span> TAKE ROBOT PHOTO';
            html += '</button>';
            // Preview area
            html += '<div class="robot-img-preview-wrap' + (hasImage ? ' has-image' : '') + '" id="img-wrap-' + key + '">';
            if (hasImage) {
                html += '<img class="robot-img-preview" src="' + scoutingData[key] + '" alt="Robot photo" id="img-preview-' + key + '">';
            } else {
                html += '<img class="robot-img-preview" src="" alt="Robot photo" id="img-preview-' + key + '" style="display:none;">';
            }
            html += '<button type="button" class="robot-img-retake-btn" onclick="retakeRobotImage(\'' + key + '\')">↺ Retake</button>';
            html += '</div>';
            // Status text
            html += '<div class="robot-img-status' + (hasImage ? ' captured' : '') + '" id="img-status-' + key + '">';
            html += hasImage ? '✓ Photo captured' : 'No photo yet';
            html += '</div>';
            html += '</div>';
        }
        return html + '</div>';
    }

    function startScouting() {
        isPitScouting = false;
        loadFormFromFile('default-form.json', 'scout_template', function(template) {
            if (!template) {
                var ts = localStorage.getItem('scout_template');
                if (ts) { try { template = JSON.parse(ts); } catch(e) { showNotification("Error loading form.", "error"); return; } }
                else { showNotification("Form not found. Please import form from Config menu.", "error"); return; }
            }
            currentTemplate = template; scoutingData = {};
            document.getElementById('form-title').innerText = currentTemplate.name;
            var container = document.getElementById('form-container');
            container.innerHTML = "";
            for (var i = 0; i < currentTemplate.fields.length; i++) {
                var field = currentTemplate.fields[i]; var key = 'field_' + i;
                if (field.label === "Match Number" && lastMatchNumber > 0) scoutingData[key] = lastMatchNumber;
                else if (scoutingData[key] === undefined) scoutingData[key] = field.type === 'counter' ? 0 : (field.type === 'checkbox' ? false : "");
                container.innerHTML += renderField(field, i);
            }
            document.getElementById('submit-btn').style.display = 'block';
            showPage('scout-page');
        });
    }

    function startPitScouting() {
        isPitScouting = true;
        // Always check localStorage first (may have been customised via editor)
        var stored = localStorage.getItem('pit_scout_template');
        var template = null;
        if (stored) {
            try { var p = JSON.parse(stored); if (validateForm(p)) template = p; } catch(e) {}
        }
        if (!template && EMBEDDED_PIT_FORM && validateForm(EMBEDDED_PIT_FORM)) template = EMBEDDED_PIT_FORM;
        if (template) { renderPitScoutingForm(template); return; }
        loadFormFromFile('pitscoutingform.json', 'pit_scout_template', function(t) {
            renderPitScoutingForm(t || EMBEDDED_PIT_FORM);
        });
    }

    function renderPitScoutingForm(template) {
        if (!template) { showNotification("Could not load pit scouting form.", "error"); return; }
        currentTemplate = template; scoutingData = {};
        document.getElementById('form-title').innerText = currentTemplate.name;
        var container = document.getElementById('form-container');
        container.innerHTML = "";
        for (var i = 0; i < currentTemplate.fields.length; i++) {
            var field = currentTemplate.fields[i]; var key = 'field_' + i;
            if (scoutingData[key] === undefined) scoutingData[key] = field.type === 'counter' ? 0 : (field.type === 'checkbox' ? false : "");
            container.innerHTML += renderField(field, i);
        }
        document.getElementById('submit-btn').style.display = 'none';
        showPage('scout-page');
    }

    function updateVal(key, delta) {
        scoutingData[key] = Math.max(0, (parseInt(scoutingData[key]) || 0) + delta);
        document.getElementById('v_' + key).innerText = scoutingData[key];
    }

    function toggleCheck(key) {
        scoutingData[key] = !scoutingData[key];
        document.getElementById('cont_' + key).classList.toggle('checked', scoutingData[key]);
    }

    var robotCameraStream = null;
    var robotCameraKey = null;

    // ─── ROBOT IMAGE CAPTURE ───
    function openRobotCamera(key) {
        robotCameraKey = key;
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            var fallbackInput = document.getElementById('img-input-' + key);
            if (fallbackInput) fallbackInput.click();
            return;
        }
        navigator.mediaDevices.getUserMedia({
            video: { facingMode: { ideal: 'environment' } },
            audio: false
        }).then(function(stream) {
            robotCameraStream = stream;
            var video = document.getElementById('robot-camera-video');
            if (!video) return;
            video.srcObject = stream;
            document.getElementById('robot-camera-modal').classList.add('on');
        }).catch(function() {
            var fallbackInput = document.getElementById('img-input-' + key);
            if (fallbackInput) fallbackInput.click();
            showNotification('Could not open camera directly, using file picker.', 'warning');
        });
    }

    function closeRobotCamera() {
        var modal = document.getElementById('robot-camera-modal');
        var video = document.getElementById('robot-camera-video');
        if (modal) modal.classList.remove('on');
        if (video) video.srcObject = null;
        if (robotCameraStream) {
            robotCameraStream.getTracks().forEach(function(track) { track.stop(); });
            robotCameraStream = null;
        }
    }

    function captureRobotCameraPhoto() {
        if (!robotCameraKey) return;
        var video = document.getElementById('robot-camera-video');
        var canvas = document.getElementById('robot-camera-canvas');
        if (!video || !canvas || !video.videoWidth || !video.videoHeight) {
            showNotification('Camera not ready yet.', 'warning');
            return;
        }
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        var ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        var dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        applyRobotImageData(robotCameraKey, dataUrl);
        closeRobotCamera();
    }

    function applyRobotImageData(key, dataUrl) {
        scoutingData[key] = dataUrl;
        var btn   = document.getElementById('img-btn-' + key);
        var wrap  = document.getElementById('img-wrap-' + key);
        var img   = document.getElementById('img-preview-' + key);
        var status = document.getElementById('img-status-' + key);

        if (btn) btn.style.display = 'none';
        if (img) { img.src = dataUrl; img.style.display = 'block'; }
        if (wrap) wrap.classList.add('has-image');
        if (status) { status.textContent = '✓ Photo captured'; status.classList.add('captured'); }
        showNotification('Robot photo captured!', 'success');
    }

    function handleRobotImageCapture(key, input) {
        var file = input.files && input.files[0];
        if (!file) return;

        var reader = new FileReader();
        reader.onload = function(e) {
            applyRobotImageData(key, e.target.result);
        };
        reader.onerror = function() { showNotification('Failed to read image file.', 'error'); };
        reader.readAsDataURL(file);
    }

    function retakeRobotImage(key) {
        scoutingData[key] = '';
        var btn   = document.getElementById('img-btn-' + key);
        var wrap  = document.getElementById('img-wrap-' + key);
        var img   = document.getElementById('img-preview-' + key);
        var status = document.getElementById('img-status-' + key);
        var input  = document.getElementById('img-input-' + key);

        if (btn)   btn.style.display = '';
        if (img)   { img.src = ''; img.style.display = 'none'; }
        if (wrap)  wrap.classList.remove('has-image');
        if (status) { status.textContent = 'No photo yet'; status.classList.remove('captured'); }
        if (input) input.value = ''; // reset so same file can be re-selected

        // Immediately re-open camera
        openRobotCamera(key);
    }

    function generateQR() {
        var dataParts = [];
        for (var i = 0; i < currentTemplate.fields.length; i++) dataParts.push(currentTemplate.fields[i].label + ':' + scoutingData['field_' + i]);
        var output = dataParts.join('|');
        var chunks = []; var threshold = 120;
        for (var i = 0; i < output.length; i += threshold) chunks.push(output.substring(i, i + threshold));
        document.getElementById('qr-overlay').style.display = 'block';
        var qrDiv = document.getElementById('qrcode');
        var partIndex = 0;
        if (window.qrInterval) clearInterval(window.qrInterval);
        var displayNextChunk = function() {
            qrDiv.innerHTML = "";
            new QRCode(qrDiv, { 
                text: (partIndex + 1) + '/' + chunks.length + '|' + chunks[partIndex], 
                width: 350, 
                height: 350, 
                useSVG: false,
                render: "table" 
            });
            document.getElementById('qr-part-label').innerText = 'PART ' + (partIndex + 1) + ' OF ' + chunks.length;
            partIndex = (partIndex + 1) % chunks.length;
        };
        displayNextChunk();
        if (chunks.length > 1) window.qrInterval = setInterval(displayNextChunk, 1300);
    }

    function saveData() {
        var teamNumber = null, robotWeight = null, robotDrivetrain = null, shooter = null, scoringLocations = null, canClimb = null, climbType = null;
        for (var i = 0; i < currentTemplate.fields.length; i++) {
            var field = currentTemplate.fields[i]; var key = 'field_' + i;
            if (field.label === "Team Number" || field.label.toLowerCase() === "team number") teamNumber = scoutingData[key];
            else if (field.label === "Robot Weight" || field.label.toLowerCase() === "robot weight") robotWeight = scoutingData[key];
            else if (field.label === "Shooter Type" || field.label.toLowerCase() === "shooter type") shooter = scoutingData[key];
            else if (field.label === "Scoring Locations" || field.label.toLowerCase() === "scoring locations") scoringLocations = scoutingData[key];
            else if (field.label === "Can Climb" || field.label.toLowerCase() === "can climb") canClimb = scoutingData[key];
            else if (field.label === "Climb Type" || field.label.toLowerCase() === "climb type") climbType = scoutingData[key];
            else if (field.label === "Drive Train Type") robotDrivetrain = scoutingData[key];
        }
        if (!teamNumber) {
            for (var i = 0; i < currentTemplate.fields.length; i++) {
                var field = currentTemplate.fields[i]; var key = 'field_' + i; var value = scoutingData[key];
                if (value && (field.label.toLowerCase().includes('team') || field.label.toLowerCase().includes('number'))) { teamNumber = value; break; }
            }
        }
        if (!teamNumber || String(teamNumber).trim() === "") { showNotification("Please fill in the Team Number field before saving.", "error"); return; }
        teamNumber = String(teamNumber).trim();
        var dataEntry = { id: Date.now() + Math.random(), teamNumber: teamNumber, weight: robotWeight, drive_train: robotDrivetrain, shooter: shooter, scoring_locations: scoringLocations, can_climb: canClimb, climb_type: climbType, timestamp: new Date().toISOString(), date: new Date().toLocaleString(), data: scoutingData };
        var savedData = [];
        var existing = localStorage.getItem("savedScoutingData");
        if (existing) { try { savedData = JSON.parse(existing); } catch(e) { savedData = []; } }
        savedData.push(dataEntry);
        localStorage.setItem("savedScoutingData", JSON.stringify(savedData));
        showNotification("Data saved successfully!", "success");

        // Clear form and scroll to top after saving
        if (isPitScouting) {
            startPitScouting();
        } else {
            startScouting();
        }
        window.scrollTo(0, 0);
    }

    function refreshSavedData() {
        var savedDataList = document.getElementById('saved-data-list');
        var existingData = localStorage.getItem("savedScoutingData");
        if (!existingData) { savedDataList.innerHTML = '<p style="color:var(--text-secondary); text-align:center; padding:20px;">No saved data yet</p>'; return; }
        try {
            var savedData = JSON.parse(existingData);
            if (savedData.length === 0) { savedDataList.innerHTML = '<p style="color:var(--text-secondary); text-align:center; padding:20px;">No saved data yet</p>'; return; }
            savedData.sort(function(a, b) { return new Date(b.timestamp) - new Date(a.timestamp); });
            var html = '<div style="display:flex; flex-direction:column; gap:12px;">';
            for (var i = 0; i < savedData.length; i++) {
                var entry = savedData[i];

                // Find robot image in data fields if present
                var robotImgSrc = null;
                if (entry.data) {
                    var keys = Object.keys(entry.data);
                    for (var k = 0; k < keys.length; k++) {
                        var val = entry.data[keys[k]];
                        if (val && typeof val === 'string' && val.startsWith('data:image')) {
                            robotImgSrc = val; break;
                        }
                    }
                }

                html += '<div style="background:var(--darker); padding:12px; border-radius:8px; border:1px solid var(--border);">';
                html += '<div class="saved-entry-row">';

                // Thumbnail column
                if (robotImgSrc) {
                    html += '<img class="saved-entry-thumb" src="' + robotImgSrc + '" alt="Robot">';
                } else {
                    html += '<div style="width:60px;height:60px;border-radius:8px;background:var(--card-bg);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:1.4rem;flex-shrink:0;">🤖</div>';
                }

                // Info column
                html += '<div class="saved-entry-info">';
                html += '<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:6px;">';
                html += '<strong style="color:var(--gold); font-size:1rem;">Team ' + escapeHtml(String(entry.teamNumber || '?')) + '</strong>';
                html += '<span style="color:var(--text-secondary); font-size:0.78rem; white-space:nowrap;">' + escapeHtml(entry.date || '') + '</span>';
                html += '</div>';
                if (entry.drive_train) html += '<div style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:6px;">' + escapeHtml(entry.drive_train) + '</div>';
                html += '<button class="btn-main btn-secondary" style="padding:8px 12px; font-size:0.85rem;" onclick="downloadSingleEntry(' + entry.id + ')"><i class="fa-solid fa-download"></i> Download</button>';
                html += '</div>'; // end info

                html += '</div>'; // end row
                html += '</div>'; // end entry card
            }
            html += '</div>';
            savedDataList.innerHTML = html;
        } catch(e) { savedDataList.innerHTML = '<p style="color:var(--danger); text-align:center; padding:20px;">Error loading saved data</p>'; }
    }

    function escapeHtml(text) { var div = document.createElement('div'); div.textContent = text; return div.innerHTML; }

    function downloadSingleEntry(entryId) {
        var existingData = localStorage.getItem("savedScoutingData");
        if (!existingData) { showNotification("No saved data found.", "error"); return; }
        try {
            var savedData = JSON.parse(existingData);
            var entry = savedData.find(function(e) { return e.id === entryId; });
            if (!entry) { showNotification("Entry not found.", "error"); return; }
            var defaultFilename = 'scouting_' + (entry.name || entry.teamNumber) + '_' + entry.id;
            showModal("Enter Filename", "Filename (without extension)", defaultFilename, function(filename) {
                if (filename === null || filename === undefined) return;
                if (!filename || filename.trim() === "") filename = defaultFilename;
                if (!filename.toLowerCase().endsWith('.json')) filename = filename.trim() + '.json';
                downloadEntryFile(entry, filename);
            });
        } catch(e) { showNotification("Error downloading data.", "error"); }
    }

    function downloadEntryFile(entry, filename) {
        try {
            var jsonStr = JSON.stringify(entry, null, 2);
            if (window.Android) {
                window.Android.saveFile(filename, jsonStr);
                showNotification("Saved to Downloads folder!", "success");
            } else {
                // Browser fallback for testing on PC
                var blob = new Blob([jsonStr], { type: 'application/json' });
                var url = URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.href = url; a.download = filename;
                document.body.appendChild(a); a.click(); document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showNotification("File downloaded successfully!", "success");
            }
        } catch(e) { showNotification("Error downloading data.", "error"); }
    }

    function downloadAllData() {
        var existingData = localStorage.getItem("savedScoutingData");
        if (!existingData) { showNotification("No saved data to download.", "error"); return; }
        try {
            var savedData = JSON.parse(existingData);
            var defaultFilename = 'all_scouting_data_' + new Date().toISOString().split('T')[0];
            showModal("Enter Filename", "Filename (without extension)", defaultFilename, function(filename) {
                if (filename === null || filename === undefined) return;
                if (!filename || filename.trim() === "") filename = defaultFilename;
                if (!filename.toLowerCase().endsWith('.json')) filename = filename.trim() + '.json';
                downloadAllDataFile(savedData, filename);
            });
        } catch(e) { showNotification("Error downloading data.", "error"); }
    }

    async function downloadAllDataFile(savedData, filename) {
        try {
            var jsonStr = JSON.stringify(savedData, null, 2);
            if (window.Android) { window.Android.saveFile(filename, jsonStr); showNotification("All data saved successfully!", "success"); }
            else {
                var dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(jsonStr);
                var a = document.createElement('a'); a.href = dataUri; a.download = filename;
                document.body.appendChild(a); a.click(); document.body.removeChild(a);
                showNotification("All data saved successfully!", "success");
            }
        } catch(e) { showNotification("Error saving data.", "error"); }
    }

    function clearAllData() {
        if (confirm("Are you sure you want to clear ALL saved scouting data? This cannot be undone.")) {
            localStorage.removeItem("savedScoutingData");
            refreshSavedData();
            showNotification("All data cleared.", "warning");
        }
    }

    function finishAndReset() {
        if (window.qrInterval) clearInterval(window.qrInterval);
        for (var i = 0; i < currentTemplate.fields.length; i++) {
            if (currentTemplate.fields[i].label === "Match Number") lastMatchNumber = parseInt(scoutingData['field_' + i] || 0) + 1;
        }
        document.getElementById('match-status').innerText = 'Last Saved. Next Match: ' + lastMatchNumber;
        document.getElementById('qr-overlay').style.display = 'none';
        scoutingData = {};
        startScouting();
    }

    // ═════════════════════════════════════════════════════════════════════════
    // PIT FORM EDITOR (PFE)
    // ═════════════════════════════════════════════════════════════════════════

    // The working list of field objects being edited
    var pfeFields = [];

    // Track which cards are expanded
    var pfeExpanded = {};

    // Called whenever the pit-editor page is shown
    function pfeInit() {
        // Load from localStorage first; fall back to embedded
        var stored = localStorage.getItem('pit_scout_template');
        var form = null;
        if (stored) { try { form = JSON.parse(stored); } catch(e) {} }
        if (!form || !validateForm(form)) form = EMBEDDED_PIT_FORM;

        document.getElementById('pfe-form-name').value = form.name || 'Pit Scouting Form';
        // Deep copy fields
        pfeFields = JSON.parse(JSON.stringify(form.fields || []));
        pfeExpanded = {};
        pfeRender();
    }

    function pfeRender() {
        var list = document.getElementById('pfe-fields-list');
        if (pfeFields.length === 0) {
            list.innerHTML = '<div class="pfe-empty-state"><div class="pfe-empty-icon">📋</div><p>No fields yet. Add your first field below.</p></div>';
            return;
        }

        var html = '';
        for (var i = 0; i < pfeFields.length; i++) {
            var f = pfeFields[i];
            var isExpanded = !!pfeExpanded[i];
            var badgeClass = 'pfe-badge-' + (f.type === 'robot_image' ? 'robot_image' : f.type);
            var labelPreview = f.label || '(untitled)';

            html += '<div class="pfe-field-card" id="pfe-card-' + i + '">';

            // Header row (always visible — tap to expand/collapse)
            html += '<div class="pfe-field-header" onclick="pfeToggleExpand(' + i + ')" style="cursor:pointer;">';
            html += '<span class="pfe-field-number">' + (i + 1) + '</span>';
            html += '<span class="pfe-field-label-preview">' + escapeHtml(labelPreview) + '</span>';
            html += '<span class="pfe-field-type-badge ' + badgeClass + '">' + f.type + '</span>';
            html += '<span style="color:var(--gold); font-size:0.85rem; margin-left:4px;">' + (isExpanded ? '▲' : '▼') + '</span>';
            html += '</div>'; // end header

            // Body (collapsible)
            html += '<div class="pfe-field-body' + (isExpanded ? ' expanded' : '') + '">';

            // Label input
            html += '<div style="margin-bottom:10px;">';
            html += '<span class="pfe-label-sm">Field Label</span>';
            html += '<input class="pfe-input" type="text" value="' + escapeHtml(f.label || '') + '" placeholder="e.g. Robot Weight" oninput="pfeUpdateLabel(' + i + ', this.value)">';
            html += '</div>';

            // Type selector
            html += '<div style="margin-bottom:10px;">';
            html += '<span class="pfe-label-sm">Field Type</span>';
            html += '<select class="pfe-select" onchange="pfeUpdateType(' + i + ', this.value)">';
            var types = ['text', 'number', 'counter', 'checkbox', 'select', 'robot_image'];
            var typeLabels = { text:'Text (free entry)', number:'Number', counter:'Counter (+/−)', checkbox:'Checkbox (yes/no)', select:'Dropdown (select)', robot_image:'📷 Robot Photo (camera)' };
            for (var t = 0; t < types.length; t++) {
                var sel = f.type === types[t] ? ' selected' : '';
                html += '<option value="' + types[t] + '"' + sel + '>' + typeLabels[types[t]] + '</option>';
            }
            html += '</select>';
            html += '</div>';

            // Options field (only for select type)
            if (f.type === 'select') {
                var optsVal = '';
                if (typeof f.options === 'string') optsVal = f.options;
                else if (Array.isArray(f.options)) optsVal = f.options.join(', ');

                html += '<div style="margin-bottom:10px;">';
                html += '<span class="pfe-label-sm">Dropdown Options</span>';
                html += '<input class="pfe-input" type="text" value="' + escapeHtml(optsVal) + '" placeholder="Option 1, Option 2, Option 3" oninput="pfeUpdateOptions(' + i + ', this.value)">';
                html += '<p class="pfe-options-hint">Separate options with commas. e.g. <em>Swerve, Tank, Mecanum</em></p>';
                html += '</div>';
            }

            // Required toggle
            html += '<div class="pfe-required-row">';
            html += '<div class="pfe-required-toggle' + (f.required ? ' on' : '') + '" onclick="pfeToggleRequired(' + i + ')" id="pfe-req-' + i + '"></div>';
            html += '<span class="pfe-required-label">Required field</span>';
            html += '</div>';

            // Action buttons
            html += '<div class="pfe-action-row">';
            if (i > 0) html += '<button class="pfe-btn pfe-btn-up" onclick="pfeMoveUp(' + i + ')">↑ Up</button>';
            if (i < pfeFields.length - 1) html += '<button class="pfe-btn pfe-btn-down" onclick="pfeMoveDown(' + i + ')">↓ Down</button>';
            html += '<button class="pfe-btn pfe-btn-danger" onclick="pfeDeleteField(' + i + ')">🗑 Remove</button>';
            html += '</div>';

            html += '</div>'; // end body
            html += '</div>'; // end card
        }

        list.innerHTML = html;
    }

    function pfeToggleExpand(index) {
        pfeExpanded[index] = !pfeExpanded[index];
        pfeRender();
        // Scroll the card into view smoothly
        setTimeout(function() {
            var card = document.getElementById('pfe-card-' + index);
            if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 50);
    }

    function pfeUpdateLabel(index, value) {
        pfeFields[index].label = value;
        // Update preview text without full re-render (avoids losing focus)
        var card = document.getElementById('pfe-card-' + index);
        if (card) {
            var preview = card.querySelector('.pfe-field-label-preview');
            if (preview) preview.textContent = value || '(untitled)';
        }
    }

    function pfeUpdateType(index, value) {
        pfeFields[index].type = value;
        if (value === 'select' && !pfeFields[index].options) pfeFields[index].options = 'Option 1, Option 2';
        if (value !== 'select') delete pfeFields[index].options;
        pfeRender();
    }

    function pfeUpdateOptions(index, value) {
        pfeFields[index].options = value;
    }

    function pfeToggleRequired(index) {
        pfeFields[index].required = !pfeFields[index].required;
        var toggle = document.getElementById('pfe-req-' + index);
        if (toggle) toggle.classList.toggle('on', pfeFields[index].required);
    }

    function pfeMoveUp(index) {
        if (index === 0) return;
        var tmp = pfeFields[index - 1];
        pfeFields[index - 1] = pfeFields[index];
        pfeFields[index] = tmp;
        // Move expanded state too
        var expA = !!pfeExpanded[index - 1], expB = !!pfeExpanded[index];
        pfeExpanded[index - 1] = expB; pfeExpanded[index] = expA;
        pfeRender();
    }

    function pfeMoveDown(index) {
        if (index >= pfeFields.length - 1) return;
        var tmp = pfeFields[index + 1];
        pfeFields[index + 1] = pfeFields[index];
        pfeFields[index] = tmp;
        var expA = !!pfeExpanded[index], expB = !!pfeExpanded[index + 1];
        pfeExpanded[index] = expB; pfeExpanded[index + 1] = expA;
        pfeRender();
    }

    function pfeDeleteField(index) {
        pfeFields.splice(index, 1);
        // Rebuild expanded map
        var newExp = {};
        for (var k in pfeExpanded) {
            var ki = parseInt(k);
            if (ki < index) newExp[ki] = pfeExpanded[k];
            else if (ki > index) newExp[ki - 1] = pfeExpanded[k];
        }
        pfeExpanded = newExp;
        pfeRender();
    }

    function pfeAddField() {
        var newIndex = pfeFields.length;
        pfeFields.push({ label: '', type: 'text', required: false });
        pfeExpanded[newIndex] = true; // auto-expand new field
        pfeRender();
        // Scroll to new field
        setTimeout(function() {
            var card = document.getElementById('pfe-card-' + newIndex);
            if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
    }

    function pfeBuildJSON() {
        var formName = document.getElementById('pfe-form-name').value.trim() || 'Pit Scouting Form';
        var fields = pfeFields.map(function(f) {
            var field = { label: f.label || '', type: f.type, required: !!f.required };
            if (f.type === 'select') field.options = (f.options || '').trim();
            return field;
        });
        return { name: formName, version: "1.0", fields: fields };
    }

    function pfeCopyJSON() {
        var json = pfeBuildJSON();

        // Validate before copying
        if (!validateForm(json)) {
            showNotification("Form has errors — check that all select fields have options.", "error");
            return;
        }

        // Also save to localStorage so pit scouting picks it up immediately
        localStorage.setItem('pit_scout_template', JSON.stringify(json));

        var jsonStr = JSON.stringify(json, null, 2);

        // Update preview box
        var preview = document.getElementById('pfe-preview-box');
        preview.textContent = jsonStr;
        preview.classList.add('visible');

        // Copy to clipboard
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(jsonStr).then(function() {
                pfeCopySuccess();
            }).catch(function() {
                pfeFallbackCopy(jsonStr);
            });
        } else {
            pfeFallbackCopy(jsonStr);
        }
    }

    function pfeFallbackCopy(text) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus(); ta.select();
        try { document.execCommand('copy'); pfeCopySuccess(); }
        catch(e) { showNotification("Could not copy — use the preview box to copy manually.", "warning"); }
        document.body.removeChild(ta);
    }

    function pfeCopySuccess() {
        var btn = document.getElementById('pfe-copy-btn');
        btn.classList.add('copied');
        btn.innerHTML = '<i class="fa-solid fa-check"></i>&nbsp; COPIED! PASTE INTO pitscoutingform.json';
        showNotification("JSON copied! Paste into pitscoutingform.json to save.", "success");
        setTimeout(function() {
            btn.classList.remove('copied');
            btn.innerHTML = '<i class="fa-solid fa-copy"></i>&nbsp; COPY JSON TO CLIPBOARD';
        }, 3000);
    }

    function pfeTogglePreview() {
        var preview = document.getElementById('pfe-preview-box');
        if (preview.classList.contains('visible')) {
            preview.classList.remove('visible');
        } else {
            var json = pfeBuildJSON();
            preview.textContent = JSON.stringify(json, null, 2);
            preview.classList.add('visible');
        }
    }

    function pfeLoadEmbedded() {
        if (confirm("Reset to the built-in default pit scouting form? Any unsaved changes will be lost.")) {
            document.getElementById('pfe-form-name').value = EMBEDDED_PIT_FORM.name;
            pfeFields = JSON.parse(JSON.stringify(EMBEDDED_PIT_FORM.fields));
            pfeExpanded = {};
            pfeRender();
            showNotification("Reset to default pit scouting form.", "info");
        }
    }

    function pfeLoadFromStorage() {
        var stored = localStorage.getItem('pit_scout_template');
        if (!stored) { showNotification("No saved pit form found in storage.", "warning"); return; }
        try {
            var form = JSON.parse(stored);
            if (!validateForm(form)) { showNotification("Stored form is invalid.", "error"); return; }
            document.getElementById('pfe-form-name').value = form.name || 'Pit Scouting Form';
            pfeFields = JSON.parse(JSON.stringify(form.fields));
            pfeExpanded = {};
            pfeRender();
            showNotification("Loaded saved pit form from storage.", "success");
        } catch(e) { showNotification("Error loading saved form.", "error"); }
    }
