// Localized interface text; no network access.
(() => {
  const SUPPORTED_LANGUAGES = ["ko", "en", "hi", "es", "ar", "fr", "ja", "zh"];
  const LANGUAGE_SELF_NAMES = Object.freeze({
    auto: { ko: "자동 (Chrome 언어)", en: "Auto (Chrome language)", hi: "स्वचालित (Chrome भाषा)", es: "Automático (idioma de Chrome)", ar: "تلقائي (لغة Chrome)", fr: "Automatique (langue de Chrome)", ja: "自動（Chrome の言語）", zh: "自动（Chrome 语言）" },
    ko: "한국어", en: "English", hi: "हिन्दी", es: "Español", ar: "العربية", fr: "Français", ja: "日本語", zh: "中文"
  });

  const UI = Object.freeze({
    ko: {
      extensionName: "OMG - OpenMouseGestures", optionsTitle: "OMG - OpenMouseGestures 설정", actionOpenSettings: "OMG - OpenMouseGestures 설정 열기",
      heroTitle: "로컬 저장 · 외부 서버 전송 없음", heroSubtitle: "우클릭을 누른 채 움직이고, 놓으면 실행됩니다.",
      privacyNote: "개인정보 보호 중심 · 다국어 지원",
      basicTitle: "기본 설정", loading: "불러오는 중", enabledOn: "사용 중", enabledOff: "일시 중지",
      enabledLabel: "마우스 제스처 사용", enabledHelp: "필요할 때 잠시 꺼둘 수 있습니다.",
      thresholdLabel: "인식 거리", thresholdShort: "짧은 움직임에도 반응", thresholdLong: "큰 움직임에 반응",
      thresholdHelp: "손떨림으로 오작동하면 거리를 늘려보세요. 기본값은 24 px입니다.",
      showTrail: "마우스 궤적 표시", showHint: "실행할 동작 미리 보기",
      languageLabel: "언어", languageHelp: "자동은 Chrome 언어를 따릅니다. 여기서 직접 바꿀 수도 있습니다.",
      tipsTitle: "안심하고 사용하세요", tips1: "Esc로 제스처 취소 · Shift + 우클릭으로 기본 메뉴 열기", tips2: "입력창에서는 제스처가 시작되지 않습니다. 가볍게 우클릭하면 평소처럼 메뉴가 열립니다.",
      customTitle: "사용자 제스처", addCustom: "마우스 제스처 추가", customIntro: "마우스로 그린 모양에 실행할 동작을 지정합니다. 동작으로 키보드 단축키를 보낼 수도 있습니다. 브라우저 예약 단축키와 실제 키 입력을 요구하는 웹사이트는 일부 제한됩니다.",
      drawInstructions: "아래 영역에서 오른쪽 버튼을 누른 채 마우스 제스처를 그리세요.", drawAreaLabel: "제스처 그리기 영역", drawPrompt: "우클릭으로 모양 그리기",
      customName: "제스처 이름", customNamePlaceholder: "예: 지그재그", customAction: "실행 동작", recordOutputShortcut: "실행할 단축키 기록", outputShortcutHelp: "Chrome이 먼저 처리하는 키는 기록되지 않을 수 있습니다. 새 탭 열기, 새로고침, 전체 화면 전환은 실행 동작에서 바로 선택할 수 있습니다.",
      saveGesture: "제스처 저장", editExistingGesture: "기존 제스처 수정", goToActionSettings: "동작 설정으로 이동", clearDrawing: "그림 지우기", cancel: "취소",
      gestureActionsTitle: "제스처 동작", gestureActionsIntro: "좌우로 이전·다음 페이지로 이동하고, 위아래로 스크롤합니다. 직각 제스처로 탭을 조작하고, 원을 그려 새로고침할 수 있습니다.",
      saveRetry: "다시 시도", reset: "기본값으로 복원", limitation: "Chrome 내부 페이지(chrome://), Chrome 웹 스토어 및 일부 보호된 페이지에서는 사용할 수 없습니다. 확장 프로그램을 업데이트한 뒤에는 사용 중인 웹페이지를 새로고침하세요.",
      statusLoading: "설정을 불러오는 중입니다…", statusAutosave: "변경하면 자동으로 저장됩니다.", statusSaving: "저장 중…", statusSaved: "저장됨 · 열린 페이지에 바로 적용됩니다.", statusSaveFailed: "저장하지 못했습니다. 다시 시도해 주세요. ({message})", statusLoadFailed: "설정을 불러오지 못했습니다. 다시 시도해 주세요.",
      actionPlaceholder: "동작을 선택하세요", shortcutRecord: "단축키 기록", pressAnyKey: "키를 누르세요", pressSupportedKey: "지원되는 키를 누르세요", enterOutputShortcut: "실행할 단축키를 누르세요. 다른 곳을 클릭하면 취소합니다.", shortcutChosen: "{shortcut} 선택됨 · ‘제스처 저장’을 누르면 적용됩니다.",
      noBuiltinAssigned: "인식한 방향 조합에 배정된 기본 동작이 없습니다.", builtinNone: "기본 제스처 · 사용 안 함", builtinRegistered: "이미 등록된 기본 제스처 · {action}", customRegistered: "이미 등록된 사용자 제스처 · {name}", duplicateCustoms: "여러 사용자 제스처와 겹칩니다. 다른 모양을 그려 주세요.", drawBigger: "조금 더 크게 그려 주세요.", shapeRecorded: "모양을 기록했습니다.",
      maxCustomReached: "최대 제스처 개수에 도달했습니다.", enterGestureName: "제스처 이름을 입력해 주세요.", drawGestureFirst: "저장할 마우스 제스처를 먼저 그려 주세요.", chooseAction: "실행 동작을 선택해 주세요.", recordShortcutFirst: "실행할 단축키를 기록해 주세요.",
      edit: "수정", remove: "삭제", shortcutAction: "실행 단축키 · {shortcut}",
      pageRefreshHint: "설정과 이 탭의 연결을 새로고침한 뒤 다시 시도해 주세요.", shortcutUnsupported: "이 브라우저 예약 단축키는 확장 프로그램에서 직접 실행할 수 없습니다.", fullscreenRejected: "전체 화면 전환이 거부되었습니다.", fullscreenUnchanged: "전체 화면 상태가 변경되지 않았습니다.",
      gesturePreviewPrompt: "제스처를 그리세요", actionFailed: "{label} 실행 실패 · {reason}"
    },
    en: {
      extensionName: "OMG - OpenMouseGestures", optionsTitle: "OMG - OpenMouseGestures Settings", actionOpenSettings: "Open OMG - OpenMouseGestures settings",
      heroTitle: "Local storage only · No external server transmission", heroSubtitle: "Hold right-click, move, and release to run an action.", privacyNote: "Privacy-first · Multilingual support",
      basicTitle: "Basic settings", loading: "Loading", enabledOn: "On", enabledOff: "Paused", enabledLabel: "Enable mouse gestures", enabledHelp: "You can temporarily turn them off when needed.", thresholdLabel: "Recognition distance", thresholdShort: "Respond to shorter moves", thresholdLong: "Respond to larger moves", thresholdHelp: "If hand shake causes false triggers, increase the distance. Default is 24 px.", showTrail: "Show mouse trail", showHint: "Preview the action", languageLabel: "Language", languageHelp: "Auto follows Chrome's language. You can also choose one here.", tipsTitle: "Use with confidence", tips1: "Press Esc to cancel · Shift + right-click to open the normal menu", tips2: "Gestures do not start inside input fields. A light right-click still opens the normal menu.", customTitle: "Custom gestures", addCustom: "Add mouse gesture", customIntro: "Assign an action to a gesture shape you draw. You can also send a keyboard shortcut. Some browser-reserved shortcuts and sites that require real key presses may be limited.", drawInstructions: "In the area below, hold the right mouse button and draw a gesture.", drawAreaLabel: "Gesture drawing area", drawPrompt: "Draw a shape with right-click", customName: "Gesture name", customNamePlaceholder: "Example: Zigzag", customAction: "Action", recordOutputShortcut: "Record output shortcut", outputShortcutHelp: "Keys handled by Chrome first may not be recorded. Opening a new tab, reloading, and toggling fullscreen can be selected directly as actions.", saveGesture: "Save gesture", editExistingGesture: "Edit existing gesture", goToActionSettings: "Go to action settings", clearDrawing: "Clear drawing", cancel: "Cancel", gestureActionsTitle: "Gesture actions", gestureActionsIntro: "Move left and right to go back and forward, and move up and down to scroll. Use angled gestures to manage tabs and draw a circle to reload.", saveRetry: "Try again", reset: "Restore defaults", limitation: "It does not work on Chrome internal pages (chrome://), the Chrome Web Store, and some protected pages. After updating the extension, refresh the pages you already have open.", statusLoading: "Loading settings…", statusAutosave: "Changes are saved automatically.", statusSaving: "Saving…", statusSaved: "Saved · Applied immediately to open pages.", statusSaveFailed: "Could not save. Please try again. ({message})", statusLoadFailed: "Could not load settings. Please try again.", actionPlaceholder: "Select an action", shortcutRecord: "Record shortcut", pressAnyKey: "Press a key", pressSupportedKey: "Press a supported key", enterOutputShortcut: "Press the shortcut to run. Click elsewhere to cancel.", shortcutChosen: "{shortcut} selected · Click ‘Save gesture’ to apply it.", noBuiltinAssigned: "No built-in action is assigned to this direction pattern.", builtinNone: "Built-in gesture · Disabled", builtinRegistered: "Built-in gesture already assigned · {action}", customRegistered: "Custom gesture already registered · {name}", duplicateCustoms: "This overlaps multiple custom gestures. Please draw a different shape.", drawBigger: "Please draw a bit larger.", shapeRecorded: "Shape recorded.", maxCustomReached: "You have reached the maximum number of gestures.", enterGestureName: "Please enter a gesture name.", drawGestureFirst: "Please draw the mouse gesture first.", chooseAction: "Please choose an action.", recordShortcutFirst: "Please record the shortcut to run.", edit: "Edit", remove: "Delete", shortcutAction: "Output shortcut · {shortcut}", pageRefreshHint: "Refresh the connection between the settings and this tab, then try again.", shortcutUnsupported: "This browser-reserved shortcut cannot be executed directly by the extension.", fullscreenRejected: "Fullscreen request was denied.", fullscreenUnchanged: "Fullscreen state did not change.", gesturePreviewPrompt: "Draw a gesture", actionFailed: "{label} failed · {reason}"
    },
    hi: {
      extensionName: "OMG - OpenMouseGestures", optionsTitle: "OMG - OpenMouseGestures सेटिंग्स", actionOpenSettings: "OMG - OpenMouseGestures सेटिंग्स खोलें", heroTitle: "केवल स्थानीय संग्रहण · बाहरी सर्वर पर कोई प्रेषण नहीं", heroSubtitle: "राइट-क्लिक दबाकर रखें, हिलाएँ और छोड़ें — क्रिया चलेगी।", privacyNote: "गोपनीयता-केंद्रित · बहुभाषी समर्थन", basicTitle: "मूल सेटिंग्स", loading: "लोड हो रहा है", enabledOn: "चालू", enabledOff: "रुका हुआ", enabledLabel: "माउस जेस्चर सक्षम करें", enabledHelp: "ज़रूरत पड़ने पर इसे अस्थायी रूप से बंद कर सकते हैं।", thresholdLabel: "पहचान दूरी", thresholdShort: "छोटी चालों पर भी प्रतिक्रिया", thresholdLong: "बड़ी चालों पर प्रतिक्रिया", thresholdHelp: "यदि हाथ कांपने से गलत क्रिया होती है, दूरी बढ़ाएँ। डिफ़ॉल्ट 24 px है।", showTrail: "माउस ट्रेल दिखाएँ", showHint: "क्रिया का पूर्वावलोकन", languageLabel: "भाषा", languageHelp: "स्वचालित विकल्प Chrome की भाषा का अनुसरण करता है। आप यहाँ सीधे बदल सकते हैं।", tipsTitle: "निश्चिंत होकर उपयोग करें", tips1: "रद्द करने के लिए Esc · सामान्य मेनू खोलने के लिए Shift + राइट-क्लिक", tips2: "इनपुट फ़ील्ड के भीतर जेस्चर शुरू नहीं होते। हल्का राइट-क्लिक सामान्य मेनू खोलता है।", customTitle: "कस्टम जेस्चर", addCustom: "माउस जेस्चर जोड़ें", customIntro: "अपने बनाए हुए आकार पर कोई क्रिया बाँधें। आप कीबोर्ड शॉर्टकट भी भेज सकते हैं। कुछ ब्राउज़र-आरक्षित शॉर्टकट और वास्तविक कुंजी इनपुट मांगने वाली साइटों पर सीमाएँ हो सकती हैं।", drawInstructions: "नीचे दिए गए क्षेत्र में दायाँ माउस बटन दबाकर जेस्चर बनाएँ।", drawAreaLabel: "जेस्चर ड्रॉ क्षेत्र", drawPrompt: "राइट-क्लिक से आकार बनाएँ", customName: "जेस्चर नाम", customNamePlaceholder: "उदाहरण: ज़िगज़ैग", customAction: "क्रिया", recordOutputShortcut: "आउटपुट शॉर्टकट रिकॉर्ड करें", outputShortcutHelp: "Chrome द्वारा पहले संभाली जाने वाली कुंजियाँ रिकॉर्ड नहीं हो सकतीं। नया टैब खोलना, रीलोड और फ़ुलस्क्रीन को सीधे क्रिया के रूप में चुन सकते हैं।", saveGesture: "जेस्चर सहेजें", editExistingGesture: "मौजूदा जेस्चर संपादित करें", goToActionSettings: "क्रिया सेटिंग्स पर जाएँ", clearDrawing: "चित्र साफ़ करें", cancel: "रद्द करें", gestureActionsTitle: "जेस्चर क्रियाएँ", gestureActionsIntro: "बाएँ-दाएँ जाने से पीछे/आगे जाएँ, ऊपर-नीचे जाने से स्क्रॉल करें। कोणीय जेस्चर से टैब प्रबंधित करें और वृत्त बनाकर रीलोड करें।", saveRetry: "फिर प्रयास करें", reset: "डिफ़ॉल्ट बहाल करें", limitation: "यह Chrome की आंतरिक पेजों (chrome://), Chrome Web Store और कुछ संरक्षित पेजों पर काम नहीं करता। एक्सटेंशन अपडेट करने के बाद खुले हुए पेज रिफ्रेश करें।", statusLoading: "सेटिंग्स लोड हो रही हैं…", statusAutosave: "परिवर्तन अपने-आप सहेजे जाते हैं।", statusSaving: "सहेजा जा रहा है…", statusSaved: "सहेजा गया · खुले पृष्ठों पर तुरंत लागू।", statusSaveFailed: "सहेजा नहीं जा सका। फिर प्रयास करें। ({message})", statusLoadFailed: "सेटिंग्स लोड नहीं हो सकीं। फिर प्रयास करें।", actionPlaceholder: "क्रिया चुनें", shortcutRecord: "शॉर्टकट रिकॉर्ड करें", pressAnyKey: "कोई कुंजी दबाएँ", pressSupportedKey: "समर्थित कुंजी दबाएँ", enterOutputShortcut: "चलाने के लिए शॉर्टकट दबाएँ। रद्द करने के लिए कहीं और क्लिक करें।", shortcutChosen: "{shortcut} चुना गया · लागू करने के लिए ‘जेस्चर सहेजें’ दबाएँ।", noBuiltinAssigned: "इस दिशा पैटर्न पर कोई अंतर्निहित क्रिया असाइन नहीं है।", builtinNone: "अंतर्निहित जेस्चर · निष्क्रिय", builtinRegistered: "अंतर्निहित जेस्चर पहले से असाइन है · {action}", customRegistered: "कस्टम जेस्चर पहले से दर्ज है · {name}", duplicateCustoms: "यह कई कस्टम जेस्चर से ओवरलैप करता है। कृपया अलग आकार बनाएँ।", drawBigger: "कृपया थोड़ा बड़ा बनाएँ।", shapeRecorded: "आकार रिकॉर्ड हो गया।", maxCustomReached: "अधिकतम जेस्चर संख्या तक पहुँच गए हैं।", enterGestureName: "कृपया जेस्चर नाम दर्ज करें।", drawGestureFirst: "पहले माउस जेस्चर बनाएँ।", chooseAction: "कृपया कोई क्रिया चुनें।", recordShortcutFirst: "कृपया चलाने वाला शॉर्टकट रिकॉर्ड करें।", edit: "संपादित करें", remove: "हटाएँ", shortcutAction: "आउटपुट शॉर्टकट · {shortcut}", pageRefreshHint: "सेटिंग्स और इस टैब के बीच कनेक्शन ताज़ा करें, फिर दोबारा कोशिश करें।", shortcutUnsupported: "यह ब्राउज़र-आरक्षित शॉर्टकट एक्सटेंशन सीधे नहीं चला सकता।", fullscreenRejected: "फ़ुलस्क्रीन अनुरोध अस्वीकार कर दिया गया।", fullscreenUnchanged: "फ़ुलस्क्रीन स्थिति नहीं बदली।", gesturePreviewPrompt: "जेस्चर बनाएँ", actionFailed: "{label} विफल · {reason}"
    },
    es: {
      extensionName: "OMG - OpenMouseGestures", optionsTitle: "Configuración de OMG - OpenMouseGestures", actionOpenSettings: "Abrir la configuración de OMG - OpenMouseGestures", heroTitle: "Solo almacenamiento local · Sin transmisión a servidores externos", heroSubtitle: "Mantén pulsado el clic derecho, mueve y suelta para ejecutar una acción.", privacyNote: "Privacidad ante todo · Soporte multilingüe", basicTitle: "Configuración básica", loading: "Cargando", enabledOn: "Activo", enabledOff: "En pausa", enabledLabel: "Activar gestos del ratón", enabledHelp: "Puedes desactivarlos temporalmente cuando lo necesites.", thresholdLabel: "Distancia de reconocimiento", thresholdShort: "Responder a movimientos cortos", thresholdLong: "Responder a movimientos grandes", thresholdHelp: "Si el temblor de la mano provoca acciones no deseadas, aumenta la distancia. El valor predeterminado es 24 px.", showTrail: "Mostrar trazo del ratón", showHint: "Vista previa de la acción", languageLabel: "Idioma", languageHelp: "Automático sigue el idioma de Chrome. También puedes elegir uno aquí.", tipsTitle: "Úsalo con tranquilidad", tips1: "Esc para cancelar · Shift + clic derecho para abrir el menú normal", tips2: "Los gestos no se inician dentro de los campos de entrada. Un clic derecho suave sigue abriendo el menú normal.", customTitle: "Gestos personalizados", addCustom: "Añadir gesto del ratón", customIntro: "Asigna una acción a la forma que dibujes. También puedes enviar un atajo de teclado. Algunos atajos reservados por el navegador y sitios que requieren pulsaciones reales pueden tener limitaciones.", drawInstructions: "En el área de abajo, mantén pulsado el botón derecho y dibuja un gesto.", drawAreaLabel: "Área para dibujar gestos", drawPrompt: "Dibuja una forma con clic derecho", customName: "Nombre del gesto", customNamePlaceholder: "Ejemplo: Zigzag", customAction: "Acción", recordOutputShortcut: "Grabar atajo de salida", outputShortcutHelp: "Es posible que las teclas procesadas primero por Chrome no se graben. Abrir una pestaña nueva, recargar y alternar pantalla completa pueden seleccionarse directamente como acciones.", saveGesture: "Guardar gesto", editExistingGesture: "Editar gesto existente", goToActionSettings: "Ir a la configuración de acciones", clearDrawing: "Borrar dibujo", cancel: "Cancelar", gestureActionsTitle: "Acciones de gesto", gestureActionsIntro: "Muévete a izquierda y derecha para ir atrás y adelante, y arriba y abajo para desplazarte. Usa gestos en ángulo para gestionar pestañas y dibuja un círculo para recargar.", saveRetry: "Reintentar", reset: "Restaurar valores predeterminados", limitation: "No funciona en páginas internas de Chrome (chrome://), en Chrome Web Store ni en algunas páginas protegidas. Después de actualizar la extensión, recarga las páginas que ya tengas abiertas.", statusLoading: "Cargando configuración…", statusAutosave: "Los cambios se guardan automáticamente.", statusSaving: "Guardando…", statusSaved: "Guardado · Aplicado de inmediato en las páginas abiertas.", statusSaveFailed: "No se pudo guardar. Inténtalo de nuevo. ({message})", statusLoadFailed: "No se pudo cargar la configuración. Inténtalo de nuevo.", actionPlaceholder: "Selecciona una acción", shortcutRecord: "Grabar atajo", pressAnyKey: "Pulsa una tecla", pressSupportedKey: "Pulsa una tecla compatible", enterOutputShortcut: "Pulsa el atajo que quieres ejecutar. Haz clic fuera para cancelar.", shortcutChosen: "{shortcut} seleccionado · Haz clic en ‘Guardar gesto’ para aplicarlo.", noBuiltinAssigned: "No hay ninguna acción integrada asignada a este patrón de dirección.", builtinNone: "Gesto integrado · Desactivado", builtinRegistered: "Gesto integrado ya asignado · {action}", customRegistered: "Gesto personalizado ya registrado · {name}", duplicateCustoms: "Se solapa con varios gestos personalizados. Dibuja una forma diferente.", drawBigger: "Dibuja un poco más grande.", shapeRecorded: "Forma registrada.", maxCustomReached: "Has alcanzado el número máximo de gestos.", enterGestureName: "Introduce un nombre para el gesto.", drawGestureFirst: "Primero dibuja el gesto del ratón que quieres guardar.", chooseAction: "Selecciona una acción.", recordShortcutFirst: "Graba primero el atajo que se ejecutará.", edit: "Editar", remove: "Eliminar", shortcutAction: "Atajo de salida · {shortcut}", pageRefreshHint: "Actualiza la conexión entre la configuración y esta pestaña y vuelve a intentarlo.", shortcutUnsupported: "Este atajo reservado por el navegador no puede ejecutarse directamente desde la extensión.", fullscreenRejected: "Se rechazó la solicitud de pantalla completa.", fullscreenUnchanged: "El estado de pantalla completa no cambió.", gesturePreviewPrompt: "Dibuja un gesto", actionFailed: "Error al ejecutar {label} · {reason}"
    },
    ar: {
      extensionName: "OMG - OpenMouseGestures", optionsTitle: "إعدادات OMG - OpenMouseGestures", actionOpenSettings: "فتح إعدادات OMG - OpenMouseGestures", heroTitle: "تخزين محلي فقط · بدون إرسال إلى خوادم خارجية", heroSubtitle: "اضغط زر الفأرة الأيمن مع الاستمرار، حرّك ثم أفلت لتنفيذ الإجراء.", privacyNote: "الخصوصية أولًا · دعم متعدد اللغات", basicTitle: "الإعدادات الأساسية", loading: "جارٍ التحميل", enabledOn: "مفعّل", enabledOff: "متوقف", enabledLabel: "تفعيل إيماءات الفأرة", enabledHelp: "يمكنك إيقافها مؤقتًا عند الحاجة.", thresholdLabel: "مسافة التعرف", thresholdShort: "الاستجابة للحركات القصيرة", thresholdLong: "الاستجابة للحركات الكبيرة", thresholdHelp: "إذا تسبب اهتزاز اليد في تشغيل خاطئ، فقم بزيادة المسافة. القيمة الافتراضية 24 بكسل.", showTrail: "إظهار مسار الفأرة", showHint: "معاينة الإجراء", languageLabel: "اللغة", languageHelp: "يتبع الخيار التلقائي لغة Chrome. ويمكنك أيضًا اختيار اللغة هنا.", tipsTitle: "استخدمه بثقة", tips1: "اضغط Esc للإلغاء · Shift + النقر بزر الفأرة الأيمن لفتح القائمة العادية", tips2: "لا تبدأ الإيماءات داخل حقول الإدخال. النقر بزر الفأرة الأيمن بخفة يفتح القائمة العادية كالمعتاد.", customTitle: "إيماءات مخصصة", addCustom: "إضافة إيماءة فأرة", customIntro: "عيّن إجراءً للشكل الذي ترسمه. ويمكنك أيضًا إرسال اختصار لوحة مفاتيح. قد تكون هناك قيود على بعض الاختصارات المحجوزة للمتصفح والمواقع التي تتطلب ضغطات مفاتيح حقيقية.", drawInstructions: "في المنطقة أدناه، اضغط زر الفأرة الأيمن وارسم إيماءة.", drawAreaLabel: "منطقة رسم الإيماءات", drawPrompt: "ارسم شكلاً بالنقر بزر الفأرة الأيمن", customName: "اسم الإيماءة", customNamePlaceholder: "مثال: متعرج", customAction: "الإجراء", recordOutputShortcut: "تسجيل اختصار الإخراج", outputShortcutHelp: "قد لا تُسجل المفاتيح التي يتعامل معها Chrome أولًا. يمكن اختيار فتح علامة تبويب جديدة أو إعادة التحميل أو تبديل ملء الشاشة مباشرة من قائمة الإجراءات.", saveGesture: "حفظ الإيماءة", editExistingGesture: "تعديل الإيماءة الحالية", goToActionSettings: "الانتقال إلى إعدادات الإجراءات", clearDrawing: "مسح الرسم", cancel: "إلغاء", gestureActionsTitle: "إجراءات الإيماءات", gestureActionsIntro: "تحرك يمينًا ويسارًا للرجوع والتقدم، ولأعلى ولأسفل للتمرير. استخدم الإيماءات الزاوية لإدارة علامات التبويب وارسم دائرة لإعادة التحميل.", saveRetry: "إعادة المحاولة", reset: "استعادة الإعدادات الافتراضية", limitation: "لا يعمل على صفحات Chrome الداخلية (chrome://) أو متجر Chrome الإلكتروني أو بعض الصفحات المحمية. بعد تحديث الإضافة، أعد تحميل الصفحات المفتوحة لديك.", statusLoading: "جارٍ تحميل الإعدادات…", statusAutosave: "يتم حفظ التغييرات تلقائيًا.", statusSaving: "جارٍ الحفظ…", statusSaved: "تم الحفظ · طُبق فورًا على الصفحات المفتوحة.", statusSaveFailed: "تعذر الحفظ. يُرجى المحاولة مرة أخرى. ({message})", statusLoadFailed: "تعذر تحميل الإعدادات. يُرجى المحاولة مرة أخرى.", actionPlaceholder: "اختر إجراءً", shortcutRecord: "تسجيل اختصار", pressAnyKey: "اضغط مفتاحًا", pressSupportedKey: "اضغط مفتاحًا مدعومًا", enterOutputShortcut: "اضغط الاختصار المطلوب تنفيذه. انقر في مكان آخر للإلغاء.", shortcutChosen: "تم اختيار {shortcut} · انقر على ‘حفظ الإيماءة’ لتطبيقه.", noBuiltinAssigned: "لا يوجد إجراء مدمج مخصص لهذا النمط من الاتجاه.", builtinNone: "إيماءة مدمجة · معطلة", builtinRegistered: "تم تعيين الإيماءة المدمجة بالفعل · {action}", customRegistered: "تم تسجيل الإيماءة المخصصة بالفعل · {name}", duplicateCustoms: "يتداخل هذا مع عدة إيماءات مخصصة. يُرجى رسم شكل مختلف.", drawBigger: "يُرجى الرسم بحجم أكبر قليلًا.", shapeRecorded: "تم تسجيل الشكل.", maxCustomReached: "لقد وصلت إلى الحد الأقصى لعدد الإيماءات.", enterGestureName: "يرجى إدخال اسم الإيماءة.", drawGestureFirst: "يرجى رسم إيماءة الفأرة أولًا.", chooseAction: "يرجى اختيار إجراء.", recordShortcutFirst: "يرجى تسجيل الاختصار المطلوب تنفيذه.", edit: "تعديل", remove: "حذف", shortcutAction: "اختصار الإخراج · {shortcut}", pageRefreshHint: "حدّث الاتصال بين الإعدادات وعلامة التبويب هذه ثم حاول مرة أخرى.", shortcutUnsupported: "لا يمكن للإضافة تنفيذ هذا الاختصار المحجوز للمتصفح مباشرة.", fullscreenRejected: "تم رفض طلب ملء الشاشة.", fullscreenUnchanged: "لم تتغير حالة ملء الشاشة.", gesturePreviewPrompt: "ارسم إيماءة", actionFailed: "فشل تنفيذ {label} · {reason}"
    },
    fr: {
      extensionName: "OMG - OpenMouseGestures", optionsTitle: "Paramètres OMG - OpenMouseGestures", actionOpenSettings: "Ouvrir les paramètres de OMG - OpenMouseGestures", heroTitle: "Stockage local uniquement · Aucun envoi vers un serveur externe", heroSubtitle: "Maintenez le clic droit, déplacez, puis relâchez pour exécuter une action.", privacyNote: "Respect de la vie privée · Prise en charge multilingue", basicTitle: "Paramètres de base", loading: "Chargement", enabledOn: "Activé", enabledOff: "En pause", enabledLabel: "Activer les gestes de la souris", enabledHelp: "Vous pouvez les désactiver temporairement si nécessaire.", thresholdLabel: "Distance de reconnaissance", thresholdShort: "Réagir aux petits mouvements", thresholdLong: "Réagir aux grands mouvements", thresholdHelp: "Si un tremblement de la main provoque de fausses activations, augmentez la distance. La valeur par défaut est de 24 px.", showTrail: "Afficher la trajectoire de la souris", showHint: "Aperçu de l'action", languageLabel: "Langue", languageHelp: "Le mode automatique suit la langue de Chrome. Vous pouvez aussi en choisir une ici.", tipsTitle: "Utilisez-le en toute confiance", tips1: "Esc pour annuler · Maj + clic droit pour ouvrir le menu normal", tips2: "Les gestes ne démarrent pas dans les champs de saisie. Un clic droit léger ouvre toujours le menu normal.", customTitle: "Gestes personnalisés", addCustom: "Ajouter un geste", customIntro: "Attribuez une action à la forme que vous dessinez. Vous pouvez aussi envoyer un raccourci clavier. Certains raccourcis réservés par le navigateur et les sites exigeant de vraies frappes peuvent être limités.", drawInstructions: "Dans la zone ci-dessous, maintenez le bouton droit et dessinez un geste.", drawAreaLabel: "Zone de dessin du geste", drawPrompt: "Dessinez une forme avec le clic droit", customName: "Nom du geste", customNamePlaceholder: "Ex. : Zigzag", customAction: "Action", recordOutputShortcut: "Enregistrer le raccourci de sortie", outputShortcutHelp: "Les touches gérées en priorité par Chrome peuvent ne pas être enregistrées. Ouvrir un nouvel onglet, recharger et basculer en plein écran peuvent être choisis directement comme actions.", saveGesture: "Enregistrer le geste", editExistingGesture: "Modifier le geste existant", goToActionSettings: "Aller aux paramètres d'action", clearDrawing: "Effacer le dessin", cancel: "Annuler", gestureActionsTitle: "Actions de geste", gestureActionsIntro: "Déplacez vers la gauche ou la droite pour reculer ou avancer, et vers le haut ou le bas pour faire défiler. Utilisez les gestes en angle pour gérer les onglets et dessinez un cercle pour recharger.", saveRetry: "Réessayer", reset: "Rétablir les valeurs par défaut", limitation: "Cela ne fonctionne pas sur les pages internes de Chrome (chrome://), le Chrome Web Store et certaines pages protégées. Après avoir mis à jour l’extension, actualisez les pages déjà ouvertes.", statusLoading: "Chargement des paramètres…", statusAutosave: "Les modifications sont enregistrées automatiquement.", statusSaving: "Enregistrement…", statusSaved: "Enregistré · Appliqué immédiatement aux pages ouvertes.", statusSaveFailed: "Impossible d’enregistrer. Veuillez réessayer. ({message})", statusLoadFailed: "Impossible de charger les paramètres. Veuillez réessayer.", actionPlaceholder: "Choisir une action", shortcutRecord: "Enregistrer le raccourci", pressAnyKey: "Appuyez sur une touche", pressSupportedKey: "Appuyez sur une touche prise en charge", enterOutputShortcut: "Appuyez sur le raccourci à exécuter. Cliquez ailleurs pour annuler.", shortcutChosen: "{shortcut} sélectionné · Cliquez sur « Enregistrer le geste » pour l’appliquer.", noBuiltinAssigned: "Aucune action intégrée n’est attribuée à ce motif de direction.", builtinNone: "Geste intégré · Désactivé", builtinRegistered: "Geste intégré déjà attribué · {action}", customRegistered: "Geste personnalisé déjà enregistré · {name}", duplicateCustoms: "Cela chevauche plusieurs gestes personnalisés. Veuillez dessiner une autre forme.", drawBigger: "Veuillez dessiner un peu plus grand.", shapeRecorded: "Forme enregistrée.", maxCustomReached: "Vous avez atteint le nombre maximum de gestes.", enterGestureName: "Veuillez saisir un nom de geste.", drawGestureFirst: "Veuillez d’abord dessiner le geste à enregistrer.", chooseAction: "Veuillez choisir une action.", recordShortcutFirst: "Veuillez enregistrer le raccourci à exécuter.", edit: "Modifier", remove: "Supprimer", shortcutAction: "Raccourci de sortie · {shortcut}", pageRefreshHint: "Actualisez la liaison entre les paramètres et cet onglet, puis réessayez.", shortcutUnsupported: "Ce raccourci réservé par le navigateur ne peut pas être exécuté directement par l’extension.", fullscreenRejected: "La demande de plein écran a été refusée.", fullscreenUnchanged: "L’état du plein écran n’a pas changé.", gesturePreviewPrompt: "Dessinez un geste", actionFailed: "Échec de {label} · {reason}"
    },
    ja: {
      extensionName: "OMG - OpenMouseGestures", optionsTitle: "OMG - OpenMouseGestures の設定", actionOpenSettings: "OMG - OpenMouseGestures の設定を開く", heroTitle: "ローカル保存のみ · 外部サーバー送信なし", heroSubtitle: "右クリックしたまま動かし、離すと動作が実行されます。", privacyNote: "プライバシー重視 · 多言語対応", basicTitle: "基本設定", loading: "読み込み中", enabledOn: "有効", enabledOff: "一時停止", enabledLabel: "マウスジェスチャーを使う", enabledHelp: "必要なときは一時的にオフにできます。", thresholdLabel: "認識距離", thresholdShort: "短い動きでも反応", thresholdLong: "大きな動きに反応", thresholdHelp: "手ぶれで誤動作する場合は距離を大きくしてください。初期値は 24 px です。", showTrail: "マウス軌跡を表示", showHint: "実行する動作をプレビュー", languageLabel: "言語", languageHelp: "自動は Chrome の言語に従います。ここで手動変更もできます。", tipsTitle: "安心してお使いください", tips1: "Esc でキャンセル · Shift + 右クリックで通常メニューを開く", tips2: "入力欄ではジェスチャーは開始されません。軽く右クリックすると通常どおりメニューが開きます。", customTitle: "カスタムジェスチャー", addCustom: "マウスジェスチャーを追加", customIntro: "描いた形に実行動作を割り当てます。キーボードショートカットを送ることもできます。ブラウザー予約ショートカットや実キー入力が必要なサイトでは一部制限があります。", drawInstructions: "下の領域で右ボタンを押したままジェスチャーを描いてください。", drawAreaLabel: "ジェスチャー描画領域", drawPrompt: "右クリックで形を描く", customName: "ジェスチャー名", customNamePlaceholder: "例: ジグザグ", customAction: "実行動作", recordOutputShortcut: "実行するショートカットを記録", outputShortcutHelp: "Chrome が先に処理するキーは記録できないことがあります。新しいタブ、再読み込み、全画面切り替えは実行動作から直接選べます。", saveGesture: "ジェスチャーを保存", editExistingGesture: "既存ジェスチャーを編集", goToActionSettings: "動作設定へ移動", clearDrawing: "描画を消去", cancel: "キャンセル", gestureActionsTitle: "ジェスチャー動作", gestureActionsIntro: "左右で戻る・進む、上下でスクロールします。折れ曲がるジェスチャーでタブを操作し、円で再読み込みできます。", saveRetry: "再試行", reset: "初期値に戻す", limitation: "Chrome 内部ページ (chrome://)、Chrome ウェブストア、一部の保護ページでは使えません。拡張機能を更新した後は、開いているページを再読み込みしてください。", statusLoading: "設定を読み込んでいます…", statusAutosave: "変更は自動保存されます。", statusSaving: "保存中…", statusSaved: "保存しました · 開いているページにすぐ適用されます。", statusSaveFailed: "保存できませんでした。もう一度お試しください。({message})", statusLoadFailed: "設定を読み込めませんでした。もう一度お試しください。", actionPlaceholder: "動作を選択してください", shortcutRecord: "ショートカットを記録", pressAnyKey: "キーを押してください", pressSupportedKey: "対応しているキーを押してください", enterOutputShortcut: "実行するショートカットを押してください。ほかをクリックするとキャンセルされます。", shortcutChosen: "{shortcut} を選択しました · 「ジェスチャーを保存」を押すと適用されます。", noBuiltinAssigned: "この方向パターンには基本動作が割り当てられていません。", builtinNone: "基本ジェスチャー · 無効", builtinRegistered: "すでに登録済みの基本ジェスチャー · {action}", customRegistered: "すでに登録済みのカスタムジェスチャー · {name}", duplicateCustoms: "複数のカスタムジェスチャーと重なっています。別の形を描いてください。", drawBigger: "もう少し大きく描いてください。", shapeRecorded: "形を記録しました。", maxCustomReached: "ジェスチャー数の上限に達しました。", enterGestureName: "ジェスチャー名を入力してください。", drawGestureFirst: "先に保存するマウスジェスチャーを描いてください。", chooseAction: "実行動作を選んでください。", recordShortcutFirst: "実行するショートカットを記録してください。", edit: "編集", remove: "削除", shortcutAction: "実行ショートカット · {shortcut}", pageRefreshHint: "設定とこのタブの接続を更新してから、もう一度お試しください。", shortcutUnsupported: "このブラウザー予約ショートカットは拡張機能から直接実行できません。", fullscreenRejected: "全画面への切り替えが拒否されました。", fullscreenUnchanged: "全画面の状態が変わりませんでした。", gesturePreviewPrompt: "ジェスチャーを描いてください", actionFailed: "{label} の実行に失敗しました · {reason}"
    },
    zh: {
      extensionName: "OMG - OpenMouseGestures", optionsTitle: "OMG - OpenMouseGestures 设置", actionOpenSettings: "打开 OMG - OpenMouseGestures 设置", heroTitle: "仅本地存储 · 不向外部服务器传输", heroSubtitle: "按住鼠标右键，移动后松开即可执行动作。", privacyNote: "隐私优先 · 多语言支持", basicTitle: "基本设置", loading: "正在加载", enabledOn: "已开启", enabledOff: "已暂停", enabledLabel: "启用鼠标手势", enabledHelp: "需要时可以临时关闭。", thresholdLabel: "识别距离", thresholdShort: "较短移动也响应", thresholdLong: "较大移动才响应", thresholdHelp: "如果手抖导致误触，请适当增大距离。默认值为 24 px。", showTrail: "显示鼠标轨迹", showHint: "预览要执行的动作", languageLabel: "语言", languageHelp: "自动会跟随 Chrome 语言，你也可以在这里手动选择。", tipsTitle: "安心使用", tips1: "按 Esc 取消手势 · Shift + 右键打开普通菜单", tips2: "在输入框内不会开始手势。轻点右键时仍会像平常一样打开菜单。", customTitle: "自定义手势", addCustom: "添加鼠标手势", customIntro: "为你绘制的形状指定要执行的动作，也可以发送键盘快捷键。某些浏览器保留快捷键，以及需要真实按键输入的网站，可能会受到限制。", drawInstructions: "在下方区域按住鼠标右键并绘制手势。", drawAreaLabel: "手势绘制区域", drawPrompt: "右键绘制形状", customName: "手势名称", customNamePlaceholder: "例如：之字形", customAction: "执行动作", recordOutputShortcut: "记录要执行的快捷键", outputShortcutHelp: "由 Chrome 优先处理的按键可能无法记录。新建标签页、刷新和切换全屏可直接作为动作选择。", saveGesture: "保存手势", editExistingGesture: "编辑已有手势", goToActionSettings: "转到动作设置", clearDrawing: "清除绘制", cancel: "取消", gestureActionsTitle: "手势动作", gestureActionsIntro: "左右移动用于后退/前进，上下移动用于滚动。用折角手势管理标签页，画圆即可刷新。", saveRetry: "重试", reset: "恢复默认值", limitation: "在 Chrome 内部页面（chrome://）、Chrome 网上应用店以及部分受保护页面中无法使用。更新扩展后，请刷新你已经打开的网页。", statusLoading: "正在加载设置…", statusAutosave: "更改会自动保存。", statusSaving: "正在保存…", statusSaved: "已保存 · 已立即应用到打开的页面。", statusSaveFailed: "无法保存，请重试。({message})", statusLoadFailed: "无法加载设置，请重试。", actionPlaceholder: "请选择动作", shortcutRecord: "记录快捷键", pressAnyKey: "请按下按键", pressSupportedKey: "请按下受支持的按键", enterOutputShortcut: "请按下要执行的快捷键。点击其他位置可取消。", shortcutChosen: "已选择 {shortcut} · 点击“保存手势”即可应用。", noBuiltinAssigned: "此方向组合尚未分配内置动作。", builtinNone: "内置手势 · 已禁用", builtinRegistered: "已注册的内置手势 · {action}", customRegistered: "已注册的自定义手势 · {name}", duplicateCustoms: "与多个自定义手势重叠，请绘制不同的形状。", drawBigger: "请画得再大一些。", shapeRecorded: "已记录形状。", maxCustomReached: "已达到手势数量上限。", enterGestureName: "请输入手势名称。", drawGestureFirst: "请先绘制要保存的鼠标手势。", chooseAction: "请选择要执行的动作。", recordShortcutFirst: "请先记录要执行的快捷键。", edit: "编辑", remove: "删除", shortcutAction: "输出快捷键 · {shortcut}", pageRefreshHint: "请刷新设置与此标签页之间的连接后再试。", shortcutUnsupported: "该浏览器保留快捷键无法由扩展直接执行。", fullscreenRejected: "全屏请求被拒绝。", fullscreenUnchanged: "全屏状态没有改变。", gesturePreviewPrompt: "请绘制手势", actionFailed: "{label} 执行失败 · {reason}"
    }
  });

  const BACKUP_UI = {
  "ko": {
    "backupTitle": "사용자 제스처 백업",
    "backupHelp": "이름, 모양, 실행 동작, 단축키를 JSON 파일에 저장합니다. 기본 제스처와 다른 설정은 변경하지 않습니다.",
    "backupExport": "백업 저장",
    "backupImport": "백업 불러오기",
    "backupExported": "백업 파일 다운로드를 요청했습니다.",
    "backupImported": "사용자 제스처 {count}개를 복원했습니다.",
    "backupConfirm": "기존 사용자 제스처 {old}개를 백업의 {count}개로 교체할까요? 이 작업 전에 기존 제스처를 백업하는 것을 권장합니다.",
    "backupInvalid": "올바른 OMG - OpenMouseGestures 백업 파일이 아닙니다. 손상되었거나 지원하지 않는 제스처가 포함되어 있습니다.",
    "backupError": "백업 작업에 실패했습니다. 다시 시도해 주세요.",
    "backupBusy": "설정 저장을 완료한 후 다시 시도해 주세요.",
    "backupConflict": "다른 설정 창에서 제스처가 변경되었습니다. 확인 후 다시 불러와 주세요.",
    "backupTooLarge": "백업 파일이 너무 큽니다 (최대 128 KB).",
    "backupDraft": "제스처 편집을 저장하거나 취소한 후 다시 시도해 주세요."
  },
  "en": {
    "backupTitle": "Custom gesture backup",
    "backupHelp": "Save names, shapes, actions and shortcuts to a JSON file. Built-in gestures and other settings are unchanged.",
    "backupExport": "Export backup",
    "backupImport": "Import backup",
    "backupExported": "Backup file download requested.",
    "backupImported": "Restored {count} custom gestures.",
    "backupConfirm": "Replace your {old} custom gestures with the {count} gestures in this backup? We recommend exporting your current gestures first.",
    "backupInvalid": "Invalid OMG - OpenMouseGestures backup: the file is damaged or contains unsupported gestures.",
    "backupError": "Backup operation failed. Please try again.",
    "backupBusy": "Finish saving settings before trying again.",
    "backupConflict": "Gestures changed in another settings window. Review them and try importing again.",
    "backupTooLarge": "Backup file is too large (maximum 128 KB).",
    "backupDraft": "Save or cancel the gesture editor before trying again."
  },
  "hi": {
    "backupTitle": "कस्टम जेस्चर बैकअप",
    "backupHelp": "नाम, आकार, क्रियाएँ और शॉर्टकट JSON फ़ाइल में सहेजें। अंतर्निहित जेस्चर और अन्य सेटिंग्स नहीं बदलेंगी।",
    "backupExport": "बैकअप निर्यात करें",
    "backupImport": "बैकअप आयात करें",
    "backupExported": "बैकअप फ़ाइल डाउनलोड का अनुरोध किया गया।",
    "backupImported": "{count} कस्टम जेस्चर बहाल किए गए।",
    "backupConfirm": "मौजूदा {old} जेस्चर को बैकअप के {count} जेस्चर से बदलें? पहले मौजूदा जेस्चर का बैकअप लेने की सलाह दी जाती है।",
    "backupInvalid": "अमान्य OMG - OpenMouseGestures बैकअप: फ़ाइल क्षतिग्रस्त है या असमर्थित जेस्चर हैं।",
    "backupError": "बैकअप कार्य विफल रहा। फिर प्रयास करें।",
    "backupBusy": "पहले सेटिंग्स सहेजना पूरा करें।",
    "backupConflict": "दूसरी सेटिंग्स विंडो में जेस्चर बदल गए हैं। जाँच कर फिर आयात करें।",
    "backupTooLarge": "बैकअप फ़ाइल बहुत बड़ी है (अधिकतम 128 KB)।",
    "backupDraft": "पहले जेस्चर संपादन सहेजें या रद्द करें।"
  },
  "es": {
    "backupTitle": "Copia de seguridad de gestos personalizados",
    "backupHelp": "Guarda nombres, formas, acciones y atajos en un archivo JSON. Los gestos integrados y otros ajustes no cambian.",
    "backupExport": "Exportar copia",
    "backupImport": "Importar copia",
    "backupExported": "Se solicitó la descarga de la copia.",
    "backupImported": "Se restauraron {count} gestos personalizados.",
    "backupConfirm": "¿Reemplazar tus {old} gestos por los {count} de esta copia? Recomendamos exportar primero los gestos actuales.",
    "backupInvalid": "Copia de OMG - OpenMouseGestures no válida: archivo dañado o gestos no compatibles.",
    "backupError": "Error en la operación de copia. Inténtalo de nuevo.",
    "backupBusy": "Termina de guardar los ajustes antes de reintentar.",
    "backupConflict": "Los gestos cambiaron en otra ventana. Revísalos y vuelve a importar.",
    "backupTooLarge": "El archivo es demasiado grande (máximo 128 KB).",
    "backupDraft": "Guarda o cancela la edición del gesto antes de continuar."
  },
  "ar": {
    "backupTitle": "نسخة احتياطية للإيماءات المخصصة",
    "backupHelp": "احفظ الأسماء والأشكال والإجراءات والاختصارات في ملف JSON. لا تتغير الإيماءات المدمجة أو الإعدادات الأخرى.",
    "backupExport": "تصدير النسخة الاحتياطية",
    "backupImport": "استيراد النسخة الاحتياطية",
    "backupExported": "تم طلب تنزيل ملف النسخة الاحتياطية.",
    "backupImported": "تمت استعادة {count} إيماءات مخصصة.",
    "backupConfirm": "هل تريد استبدال الإيماءات الحالية وعددها {old} بإيماءات النسخة وعددها {count}؟ يوصى بتصدير الإيماءات الحالية أولًا.",
    "backupInvalid": "نسخة OMG - OpenMouseGestures غير صالحة: الملف تالف أو يحتوي على إيماءات غير مدعومة.",
    "backupError": "فشلت عملية النسخ الاحتياطي. حاول مرة أخرى.",
    "backupBusy": "أكمل حفظ الإعدادات قبل المحاولة مرة أخرى.",
    "backupConflict": "تغيرت الإيماءات في نافذة إعدادات أخرى. راجعها وأعد الاستيراد.",
    "backupTooLarge": "ملف النسخة كبير جدًا (الحد الأقصى 128 KB).",
    "backupDraft": "احفظ تعديل الإيماءة أو ألغِه أولًا."
  },
  "fr": {
    "backupTitle": "Sauvegarde des gestes personnalisés",
    "backupHelp": "Enregistrez les noms, formes, actions et raccourcis dans un fichier JSON. Les gestes intégrés et les autres paramètres restent inchangés.",
    "backupExport": "Exporter la sauvegarde",
    "backupImport": "Importer la sauvegarde",
    "backupExported": "Téléchargement de la sauvegarde demandé.",
    "backupImported": "{count} gestes personnalisés restaurés.",
    "backupConfirm": "Remplacer vos {old} gestes par les {count} gestes de cette sauvegarde ? Nous conseillons d’exporter d’abord les gestes actuels.",
    "backupInvalid": "Sauvegarde OMG - OpenMouseGestures invalide : fichier endommagé ou gestes non pris en charge.",
    "backupError": "Échec de la sauvegarde ou de la restauration. Réessayez.",
    "backupBusy": "Terminez l’enregistrement des paramètres avant de réessayer.",
    "backupConflict": "Les gestes ont changé dans une autre fenêtre. Vérifiez-les et réimportez le fichier.",
    "backupTooLarge": "Fichier trop volumineux (128 Ko maximum).",
    "backupDraft": "Enregistrez ou annulez la modification du geste avant de continuer."
  },
  "ja": {
    "backupTitle": "カスタムジェスチャーのバックアップ",
    "backupHelp": "名前、形、動作、ショートカットを JSON ファイルに保存します。基本ジェスチャーや他の設定は変更されません。",
    "backupExport": "バックアップを保存",
    "backupImport": "バックアップを読み込む",
    "backupExported": "バックアップファイルのダウンロードを要求しました。",
    "backupImported": "カスタムジェスチャーを {count} 件復元しました。",
    "backupConfirm": "現在の {old} 件をバックアップの {count} 件に置き換えますか？先に現在のジェスチャーを保存することをおすすめします。",
    "backupInvalid": "無効な OMG - OpenMouseGestures バックアップです。ファイルが破損しているか、非対応のジェスチャーが含まれています。",
    "backupError": "バックアップ操作に失敗しました。もう一度お試しください。",
    "backupBusy": "設定の保存を完了してから再試行してください。",
    "backupConflict": "別の設定画面でジェスチャーが変更されました。確認して再度読み込んでください。",
    "backupTooLarge": "ファイルが大きすぎます（最大 128 KB）。",
    "backupDraft": "ジェスチャーの編集を保存またはキャンセルしてください。"
  },
  "zh": {
    "backupTitle": "自定义手势备份",
    "backupHelp": "将名称、形状、动作和快捷键保存为 JSON 文件。内置手势和其他设置保持不变。",
    "backupExport": "导出备份",
    "backupImport": "导入备份",
    "backupExported": "已请求下载备份文件。",
    "backupImported": "已恢复 {count} 个自定义手势。",
    "backupConfirm": "要将当前的 {old} 个手势替换为备份中的 {count} 个手势吗？建议先导出当前手势。",
    "backupInvalid": "无效的 OMG - OpenMouseGestures 备份：文件损坏或包含不支持的手势。",
    "backupError": "备份操作失败，请重试。",
    "backupBusy": "请先完成设置保存，再重试。",
    "backupConflict": "其他设置窗口已修改手势，请检查后重新导入。",
    "backupTooLarge": "备份文件过大（最大 128 KB）。",
    "backupDraft": "请先保存或取消手势编辑。"
  }
};

  const ACTION_LABELS = Object.freeze({
    ko: { NONE: "사용 안 함", NEW_TAB: "새 탭 열기 (Ctrl+T)", CLOSE_TAB: "현재 탭 닫기", DUPLICATE_TAB: "탭 복제", NEXT_TAB: "다음 탭", PREVIOUS_TAB: "이전 탭", RESTORE_TAB: "닫은 탭 복원", BACK: "뒤로 가기", FORWARD: "앞으로 가기", SCROLL_UP: "위로 스크롤", SCROLL_DOWN: "아래로 스크롤", SCROLL_TOP: "페이지 맨 위 (Home)", SCROLL_BOTTOM: "페이지 맨 아래 (End)", RELOAD: "새로고침 (F5)", TOGGLE_FULLSCREEN: "전체 화면 전환 (F11)", KEYBOARD_SHORTCUT: "키보드 단축키 입력" },
    en: { NONE: "Do nothing", NEW_TAB: "Open new tab (Ctrl+T)", CLOSE_TAB: "Close current tab", DUPLICATE_TAB: "Duplicate tab", NEXT_TAB: "Next tab", PREVIOUS_TAB: "Previous tab", RESTORE_TAB: "Restore closed tab", BACK: "Go back", FORWARD: "Go forward", SCROLL_UP: "Scroll up", SCROLL_DOWN: "Scroll down", SCROLL_TOP: "Top of page (Home)", SCROLL_BOTTOM: "Bottom of page (End)", RELOAD: "Reload (F5)", TOGGLE_FULLSCREEN: "Toggle fullscreen (F11)", KEYBOARD_SHORTCUT: "Send keyboard shortcut" },
    hi: { NONE: "कुछ न करें", NEW_TAB: "नया टैब खोलें (Ctrl+T)", CLOSE_TAB: "वर्तमान टैब बंद करें", DUPLICATE_TAB: "टैब डुप्लिकेट करें", NEXT_TAB: "अगला टैब", PREVIOUS_TAB: "पिछला टैब", RESTORE_TAB: "बंद टैब पुनर्स्थापित करें", BACK: "पीछे जाएँ", FORWARD: "आगे जाएँ", SCROLL_UP: "ऊपर स्क्रॉल", SCROLL_DOWN: "नीचे स्क्रॉल", SCROLL_TOP: "पृष्ठ का शीर्ष (Home)", SCROLL_BOTTOM: "पृष्ठ का अंत (End)", RELOAD: "रीलोड (F5)", TOGGLE_FULLSCREEN: "फ़ुलस्क्रीन बदलें (F11)", KEYBOARD_SHORTCUT: "कीबोर्ड शॉर्टकट भेजें" },
    es: { NONE: "No hacer nada", NEW_TAB: "Abrir nueva pestaña (Ctrl+T)", CLOSE_TAB: "Cerrar pestaña actual", DUPLICATE_TAB: "Duplicar pestaña", NEXT_TAB: "Pestaña siguiente", PREVIOUS_TAB: "Pestaña anterior", RESTORE_TAB: "Restaurar pestaña cerrada", BACK: "Atrás", FORWARD: "Adelante", SCROLL_UP: "Desplazar hacia arriba", SCROLL_DOWN: "Desplazar hacia abajo", SCROLL_TOP: "Inicio de la página (Home)", SCROLL_BOTTOM: "Final de la página (End)", RELOAD: "Recargar (F5)", TOGGLE_FULLSCREEN: "Alternar pantalla completa (F11)", KEYBOARD_SHORTCUT: "Enviar atajo de teclado" },
    ar: { NONE: "بدون إجراء", NEW_TAB: "فتح علامة تبويب جديدة (Ctrl+T)", CLOSE_TAB: "إغلاق علامة التبويب الحالية", DUPLICATE_TAB: "تكرار علامة التبويب", NEXT_TAB: "علامة التبويب التالية", PREVIOUS_TAB: "علامة التبويب السابقة", RESTORE_TAB: "استعادة علامة التبويب المغلقة", BACK: "رجوع", FORWARD: "تقدم", SCROLL_UP: "تمرير لأعلى", SCROLL_DOWN: "تمرير لأسفل", SCROLL_TOP: "أعلى الصفحة (Home)", SCROLL_BOTTOM: "أسفل الصفحة (End)", RELOAD: "إعادة التحميل (F5)", TOGGLE_FULLSCREEN: "تبديل ملء الشاشة (F11)", KEYBOARD_SHORTCUT: "إرسال اختصار لوحة مفاتيح" },
    fr: { NONE: "Ne rien faire", NEW_TAB: "Ouvrir un nouvel onglet (Ctrl+T)", CLOSE_TAB: "Fermer l’onglet actuel", DUPLICATE_TAB: "Dupliquer l’onglet", NEXT_TAB: "Onglet suivant", PREVIOUS_TAB: "Onglet précédent", RESTORE_TAB: "Restaurer l’onglet fermé", BACK: "Retour", FORWARD: "Avancer", SCROLL_UP: "Faire défiler vers le haut", SCROLL_DOWN: "Faire défiler vers le bas", SCROLL_TOP: "Haut de page (Home)", SCROLL_BOTTOM: "Bas de page (End)", RELOAD: "Recharger (F5)", TOGGLE_FULLSCREEN: "Basculer en plein écran (F11)", KEYBOARD_SHORTCUT: "Envoyer un raccourci clavier" },
    ja: { NONE: "何もしない", NEW_TAB: "新しいタブを開く (Ctrl+T)", CLOSE_TAB: "現在のタブを閉じる", DUPLICATE_TAB: "タブを複製", NEXT_TAB: "次のタブ", PREVIOUS_TAB: "前のタブ", RESTORE_TAB: "閉じたタブを復元", BACK: "戻る", FORWARD: "進む", SCROLL_UP: "上にスクロール", SCROLL_DOWN: "下にスクロール", SCROLL_TOP: "ページ先頭 (Home)", SCROLL_BOTTOM: "ページ末尾 (End)", RELOAD: "再読み込み (F5)", TOGGLE_FULLSCREEN: "全画面切り替え (F11)", KEYBOARD_SHORTCUT: "キーボードショートカットを送る" },
    zh: { NONE: "不执行操作", NEW_TAB: "打开新标签页 (Ctrl+T)", CLOSE_TAB: "关闭当前标签页", DUPLICATE_TAB: "复制标签页", NEXT_TAB: "下一个标签页", PREVIOUS_TAB: "上一个标签页", RESTORE_TAB: "恢复已关闭标签页", BACK: "后退", FORWARD: "前进", SCROLL_UP: "向上滚动", SCROLL_DOWN: "向下滚动", SCROLL_TOP: "页面顶部 (Home)", SCROLL_BOTTOM: "页面底部 (End)", RELOAD: "刷新 (F5)", TOGGLE_FULLSCREEN: "切换全屏 (F11)", KEYBOARD_SHORTCUT: "发送键盘快捷键" }
  });

  function browserLanguage() {
    try { if (globalThis.chrome?.i18n?.getUILanguage) return chrome.i18n.getUILanguage(); } catch {}
    return globalThis.navigator?.language || "ko";
  }
  function normalizeLanguageCode(code) {
    if (!code || typeof code !== "string") return "ko";
    const lower = code.toLowerCase();
    if (lower === "auto") return "auto";
    if (lower.startsWith("zh")) return "zh";
    if (lower.startsWith("ja")) return "ja";
    if (lower.startsWith("ko")) return "ko";
    if (lower.startsWith("en")) return "en";
    if (lower.startsWith("hi")) return "hi";
    if (lower.startsWith("es")) return "es";
    if (lower.startsWith("ar")) return "ar";
    if (lower.startsWith("fr")) return "fr";
    return "en";
  }
  function resolveLanguage(preferred = "auto", uiLanguage = browserLanguage()) {
    return normalizeLanguageCode(preferred === "auto" ? uiLanguage : preferred);
  }
  const SUPPORT_UI = {
  "ko": {
    "supportTitle": "개발 후원",
    "supportHelp": "OMG가 도움이 되셨다면 자발적인 후원으로 개발과 유지보수를 지원해 주세요. 후원 여부와 관계없이 모든 기능을 무료로 이용할 수 있습니다.",
    "supportPending": "후원 페이지 준비 중입니다.",
    "supportPrivacy": "후원 링크는 외부 사이트의 새 탭으로 열립니다. OMG는 결제 정보나 제스처 데이터를 후원 서비스에 전송하지 않습니다."
  },
  "en": {
    "supportTitle": "Support development",
    "supportHelp": "If OMG is useful to you, optional contributions can support its development and maintenance. All features remain free whether you contribute or not.",
    "supportPending": "Support links are not available yet.",
    "supportPrivacy": "Support links open an external website in a new tab. OMG does not send payment information or gesture data to funding services."
  },
  "hi": {
    "supportTitle": "विकास का समर्थन करें",
    "supportHelp": "यदि OMG आपके लिए उपयोगी है, तो स्वैच्छिक योगदान से इसके विकास और रखरखाव का समर्थन करें। योगदान के बिना भी सभी सुविधाएँ निःशुल्क हैं।",
    "supportPending": "समर्थन लिंक अभी उपलब्ध नहीं हैं।",
    "supportPrivacy": "समर्थन लिंक बाहरी वेबसाइट को नए टैब में खोलते हैं। OMG भुगतान जानकारी या जेस्चर डेटा नहीं भेजता।"
  },
  "es": {
    "supportTitle": "Apoya el desarrollo",
    "supportHelp": "Si OMG te resulta útil, puedes contribuir voluntariamente a su desarrollo y mantenimiento. Todas las funciones son gratuitas, contribuyas o no.",
    "supportPending": "Los enlaces de apoyo aún no están disponibles.",
    "supportPrivacy": "Los enlaces abren un sitio externo en una pestaña nueva. OMG no envía información de pago ni datos de gestos a estos servicios."
  },
  "ar": {
    "supportTitle": "ادعم التطوير",
    "supportHelp": "إذا كان OMG مفيدًا لك، يمكنك دعم تطويره وصيانته بمساهمة طوعية. تظل جميع الميزات مجانية سواء ساهمت أم لا.",
    "supportPending": "روابط الدعم غير متاحة بعد.",
    "supportPrivacy": "تفتح روابط الدعم موقعًا خارجيًا في علامة تبويب جديدة. لا يرسل OMG معلومات الدفع أو بيانات الإيماءات إلى خدمات الدعم."
  },
  "fr": {
    "supportTitle": "Soutenir le développement",
    "supportHelp": "Si OMG vous est utile, une contribution volontaire peut soutenir son développement et sa maintenance. Toutes les fonctionnalités restent gratuites, avec ou sans contribution.",
    "supportPending": "Les liens de soutien ne sont pas encore disponibles.",
    "supportPrivacy": "Les liens ouvrent un site externe dans un nouvel onglet. OMG ne transmet ni informations de paiement ni données de gestes aux services de financement."
  },
  "ja": {
    "supportTitle": "開発を支援する",
    "supportHelp": "OMG が役に立ったら、任意の支援で開発とメンテナンスを応援してください。支援の有無にかかわらず、すべての機能を無料で利用できます。",
    "supportPending": "支援リンクは準備中です。",
    "supportPrivacy": "支援リンクは外部サイトを新しいタブで開きます。OMG は決済情報やジェスチャーデータを支援サービスに送信しません。"
  },
  "zh": {
    "supportTitle": "支持开发",
    "supportHelp": "如果 OMG 对你有帮助，欢迎自愿赞助开发和维护。无论是否赞助，所有功能均可免费使用。",
    "supportPending": "赞助链接暂未开放。",
    "supportPrivacy": "赞助链接会在新标签页打开外部网站。OMG 不会向赞助服务发送支付信息或手势数据。"
  }
};
  const CONTACT_UI = {
  "ko": {
    "contactTitle": "프로젝트 및 문의",
    "repositoryLabel": "GitHub 저장소",
    "emailLabel": "이메일 문의"
  },
  "en": {
    "contactTitle": "Project & contact",
    "repositoryLabel": "GitHub repository",
    "emailLabel": "Email"
  },
  "hi": {
    "contactTitle": "प्रोजेक्ट और संपर्क",
    "repositoryLabel": "GitHub रिपॉज़िटरी",
    "emailLabel": "ईमेल"
  },
  "es": {
    "contactTitle": "Proyecto y contacto",
    "repositoryLabel": "Repositorio de GitHub",
    "emailLabel": "Correo electrónico"
  },
  "ar": {
    "contactTitle": "المشروع والتواصل",
    "repositoryLabel": "مستودع GitHub",
    "emailLabel": "البريد الإلكتروني"
  },
  "fr": {
    "contactTitle": "Projet et contact",
    "repositoryLabel": "Dépôt GitHub",
    "emailLabel": "E-mail"
  },
  "ja": {
    "contactTitle": "プロジェクト・お問い合わせ",
    "repositoryLabel": "GitHub リポジトリ",
    "emailLabel": "メール"
  },
  "zh": {
    "contactTitle": "项目与联系",
    "repositoryLabel": "GitHub 仓库",
    "emailLabel": "电子邮件"
  }
};
  function getMessage(key, language = "auto", vars = {}) {
    const lang = resolveLanguage(language);
    const dict = UI[lang] || UI.ko;
    const fallback = UI.ko[key] || BACKUP_UI.ko[key] || SUPPORT_UI.ko[key] || CONTACT_UI.ko[key] || key;
    return String(dict[key] ?? BACKUP_UI[lang]?.[key] ?? SUPPORT_UI[lang]?.[key] ?? CONTACT_UI[lang]?.[key] ?? fallback).replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? "");
  }
  function getActions(language = "auto") {
    return ACTION_LABELS[resolveLanguage(language)] || ACTION_LABELS.ko;
  }
  function getLanguageOptions(language = "auto") {
    const lang = resolveLanguage(language);
    return {
      auto: LANGUAGE_SELF_NAMES.auto[lang] || LANGUAGE_SELF_NAMES.auto.ko,
      ko: LANGUAGE_SELF_NAMES.ko, en: LANGUAGE_SELF_NAMES.en, hi: LANGUAGE_SELF_NAMES.hi, es: LANGUAGE_SELF_NAMES.es,
      ar: LANGUAGE_SELF_NAMES.ar, fr: LANGUAGE_SELF_NAMES.fr, ja: LANGUAGE_SELF_NAMES.ja, zh: LANGUAGE_SELF_NAMES.zh
    };
  }
  globalThis.OMG_I18N = Object.freeze({ SUPPORTED_LANGUAGES, ACTION_LABELS, browserLanguage, resolveLanguage, getMessage, getActions, getLanguageOptions });
})();
