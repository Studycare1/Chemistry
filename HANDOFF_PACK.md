# Studycare Chemistry — Handoff Pack

## Project overview
Studycare Chemistry — Class 12 Chemistry quiz app (PYQ + AI questions).
- **Stack**: vanilla JS single-file HTML + Firebase Realtime DB + localStorage + PWA
- **Main file**: `ChemistryTest.html` (380KB)
- **Data files**: `questions.js` (PYQ), `ai_questions.js` (AI Qs)
- **Admin**: `studycare_admin.html` (password stored outside repo)
- **Firebase**: root `studycare_physics/...` (Chemistry users have `chem_` prefix in userId)
- **localStorage prefix**: `studycare_chem_*`

## Feature list
- AI Coach modal — Studycare AI: performance summary, streak, weekly chart, certificates, quick actions (Plan/Formulas/Mistakes)
- Daily Quiz — 20 random PYQ per day (cached), history with reattempt
- Mock Test — 70 Qs (49 PYQ + 21 AI), 35 min timer, 35-attempt limit + auto-submit, 3D confirm modal, history with reattempt
- My Mistakes — 3D full review with back button
- Chat with Admin — WhatsApp style: blue ✓✓ ticks, tap action sheet (copy/edit/delete me/delete everyone), Groups (create + invite link + join + delete), 6 wallpapers, glassmorphism
- Notes — per-question, 3D editor modal
- Bookmarks — star per question
- Formula Sheet — per-chapter formulas
- Wrong Answers review, Draft autosave, Smart Retry Wrong
- Offline mode — pending queue + auto sync
- Pull to refresh, PWA install, Confetti, Score animation
- 3D modals — global alert, confirm, notes, bookmark, formula, wrong
- Bug detector / Health check (5-tap hero badge to unmute), Error catcher (muted by default)

## Data structure
### questions.js (first 3500 chars)
```js
// Chemistry PYQ data — real questions for Ch 1–8 + placeholders for ch9–ch16
const pyqData = {
  "ch1": {
    "title": "Ch 1 – The Solid State",
    "formulas": [
      {
        "name": "Packing efficiency",
        "formula": "SC = 52.4% · FCC/HCP = 74% · BCC = 68%"
      },
      {
        "name": "Density of unit cell",
        "formula": "ρ = (Z × M) / (a³ × N₀)"
      },
      {
        "name": "Radius relation",
        "formula": "SC: r = a/2 · FCC: r = a/(2√2) · BCC: r = √3a/4"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "An example of amorphous solid is",
          "o": [
            "Diamond",
            "Graphite",
            "Salt",
            "Rubber"
          ],
          "a": "D",
          "e": "Rubber is an amorphous solid (irregular arrangement of particles)."
        },
        {
          "q": "Which one of the following is an example of an amorphous solid?",
          "o": [
            "NaCl",
            "ZnS",
            "Glass",
            "SiC"
          ],
          "a": "C",
          "e": "Glass is an amorphous (pseudo-solid/supercooled liquid) solid."
        },
        {
          "q": "In hcp unit cell, number of atoms is",
          "o": [
            "4",
            "6",
            "12",
            "7"
          ],
          "a": "B",
          "e": "HCP unit cell contains 6 atoms (12 corners × 1/6 + 2 face × 1/2 + 3 body = 6)."
        },
        {
          "q": "Which of the following is a crystalline solid?",
          "o": [
            "Diamond",
            "Glass",
            "Rubber",
            "All of these"
          ],
          "a": "A",
          "e": "Diamond has a regular repeating covalent network (crystalline)."
        },
        {
          "q": "Which of the following is an amorphous solid?",
          "o": [
            "Graphite",
            "Glass",
            "Diamond",
            "All of these"
          ],
          "a": "B",
          "e": "Glass has short-range order only — amorphous solid."
        },
        {
          "q": "The co-ordination number of a metal crystallizing in hexagonal close packed (hcp) structure is—",
          "o": [
            "12",
            "8",
            "4",
            "6"
          ],
          "a": "A",
          "e": "HCP has 12 nearest neighbours (6 in plane + 3 above + 3 below)."
        },
        {
          "q": "In which of the following pairs of structures are tetrahedral as well as octahedral voids respectively?",
          "o": [
            "bcc and fcc",
            "hcp and simple cubic",
            "hcp and ccp",
            "bcc and hcp"
          ],
          "a": "C",
          "e": "HCP/CCP have tetrahedral and octahedral voids in 2:1 ratio respectively."
        },
        {
          "q": "Which of the following is an amorphous solid ?",
          "o": [
            "Graphite",
            "Quartz Glass (SiO2)",
            "Chrome Alum",
            "Silicon Carbide (SiC)"
          ],
          "a": "B",
          "e": "Quartz glass is an amorphous form of silica."
        },
        {
          "q": "The number of Bravais lattices in a cubic crystal is",
          "o": [
            "3",
            "1",
            "4",
            "14"
          ],
          "a": "A",
          "e": "Cubic crystal system has 3 Bravais lattices: Simple, BCC, FCC."
        },
        {
          "q": "The total number of crystal systems is",
          "o": [
            "7",
     
... (truncated)
```
### ai_questions.js (full)
```js
// Chemistry AI questions — 16 chapters, 2 per chapter
const aiData = {
  "ch1": {
    "questions": [
      {
        "q": "[Placeholder] The Solid State — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "D",
        "e": "Placeholder explanation for The Solid State — AI Q1."
      },
      {
        "q": "[Placeholder] The Solid State — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "A",
        "e": "Placeholder explanation for The Solid State — AI Q2."
      }
    ]
  },
  "ch2": {
    "questions": [
      {
        "q": "[Placeholder] Solutions — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "A",
        "e": "Placeholder explanation for Solutions — AI Q1."
      },
      {
        "q": "[Placeholder] Solutions — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "B",
        "e": "Placeholder explanation for Solutions — AI Q2."
      }
    ]
  },
  "ch3": {
    "questions": [
      {
        "q": "[Placeholder] Electrochemistry — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "B",
        "e": "Placeholder explanation for Electrochemistry — AI Q1."
      },
      {
        "q": "[Placeholder] Electrochemistry — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "C",
        "e": "Placeholder explanation for Electrochemistry — AI Q2."
      }
    ]
  },
  "ch4": {
    "questions": [
      {
        "q": "[Placeholder] Chemical Kinetics — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "C",
        "e": "Placeholder explanation for Chemical Kinetics — AI Q1."
      },
      {
        "q": "[Placeholder] Chemical Kinetics — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "D",
        "e": "Placeholder explanation for Chemical Kinetics — AI Q2."
      }
    ]
  },
  "ch5": {
    "questions": [
      {
        "q": "[Placeholder] Surface Chemistry — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "D",
        "e": "Placeholder explanation for Surface Chemistry — AI Q1."
      },
      {
        "q": "[Placeholder] Surface Chemistry — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "A",
        "e": "Placeholder explanation for Surface Chemistry — AI Q2."
      }
    ]
  },
  "ch6": {
    "questions": [
      {
        "q": "[Placeholder] General Principles and Processes of Isolation of Elements — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "A",
        "e": "Placeholder explanation for General Principles and Processes of Isolation of Elements — AI Q1."
      },
      {
        "q": "[Placeholder] General Principles and Processes of Isolation of Elements — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "B",
        "e": "Placeholder explanation for General Principles and Processes of Isolation of Elements — AI Q2."
      }
    ]
  },
  "ch7": {
    "questions": [
      {
        "q": "[Placeholder] The p-Block Elements — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "B",
        "e": "Placeholder explanation for The p-Block Elements — AI Q1."
      },
      {
        "q": "[Placeholder] The p-Block Elements — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "C",
        "e": "Placeholder explanation for The p-Block Elements — AI Q2."
      }
    ]
  },
  "ch8": {
    "questions": [
      {
        "q": "[Placeholder] The d- and f-Block Elements — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "C",
        "e": "Placeholder explanation for The d- and f-Block Elements — AI Q1."
      },
      {
        "q": "[Placeholder] The d- and f-Block Elements — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "D",
        "e": "Placeholder explanation for The d- and f-Block Elements — AI Q2."
      }
    ]
  },
  "ch9": {
    "questions": [
      {
        "q": "[Placeholder] Coordination Compounds — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "D",
        "e": "Placeholder explanation for Coordination Compounds — AI Q1."
      },
      {
        "q": "[Placeholder] Coordination Compounds — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "A",
        "e": "Placeholder explanation for Coordination Compounds — AI Q2."
      }
    ]
  },
  "ch10": {
    "questions": [
      {
        "q": "[Placeholder] Haloalkanes and Haloarenes — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "A",
        "e": "Placeholder explanation for Haloalkanes and Haloarenes — AI Q1."
      },
      {
        "q": "[Placeholder] Haloalkanes and Haloarenes — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "B",
        "e": "Placeholder explanation for Haloalkanes and Haloarenes — AI Q2."
      }
    ]
  },
  "ch11": {
    "questions": [
      {
        "q": "[Placeholder] Alcohols, Phenols and Ethers — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "B",
        "e": "Placeholder explanation for Alcohols, Phenols and Ethers — AI Q1."
      },
      {
        "q": "[Placeholder] Alcohols, Phenols and Ethers — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "C",
        "e": "Placeholder explanation for Alcohols, Phenols and Ethers — AI Q2."
      }
    ]
  },
  "ch12": {
    "questions": [
      {
        "q": "[Placeholder] Aldehydes, Ketones and Carboxylic Acids — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "C",
        "e": "Placeholder explanation for Aldehydes, Ketones and Carboxylic Acids — AI Q1."
      },
      {
        "q": "[Placeholder] Aldehydes, Ketones and Carboxylic Acids — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "D",
        "e": "Placeholder explanation for Aldehydes, Ketones and Carboxylic Acids — AI Q2."
      }
    ]
  },
  "ch13": {
    "questions": [
      {
        "q": "[Placeholder] Amines — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "D",
        "e": "Placeholder explanation for Amines — AI Q1."
      },
      {
        "q": "[Placeholder] Amines — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "A",
        "e": "Placeholder explanation for Amines — AI Q2."
      }
    ]
  },
  "ch14": {
    "questions": [
      {
        "q": "[Placeholder] Biomolecules — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "A",
        "e": "Placeholder explanation for Biomolecules — AI Q1."
      },
      {
        "q": "[Placeholder] Biomolecules — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "B",
        "e": "Placeholder explanation for Biomolecules — AI Q2."
      }
    ]
  },
  "ch15": {
    "questions": [
      {
        "q": "[Placeholder] Polymers — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "B",
        "e": "Placeholder explanation for Polymers — AI Q1."
      },
      {
        "q": "[Placeholder] Polymers — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "C",
        "e": "Placeholder explanation for Polymers — AI Q2."
      }
    ]
  },
  "ch16": {
    "questions": [
      {
        "q": "[Placeholder] Chemistry in Everyday Life — AI Q1: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "C",
        "e": "Placeholder explanation for Chemistry in Everyday Life — AI Q1."
      },
      {
        "q": "[Placeholder] Chemistry in Everyday Life — AI Q2: Real question yahan aayega (photo se replace karna)",
        "o": [
          "Option A (placeholder)",
          "Option B (placeholder)",
          "Option C (placeholder)",
          "Option D (placeholder)"
        ],
        "a": "D",
        "e": "Placeholder explanation for Chemistry in Everyday Life — AI Q2."
      }
    ]
  }
};

```

## Code structure (ChemistryTest.html)
Size: 374293 chars, 8843 lines

### DOM IDs
  #${m.id}
  #' + m.id + '
  #ai-coach-area
  #ai-coach-btn
  #ai-coach-content
  #ai-coach-modal
  #ai-exp-body
  #ai-exp-modal
  #ai-exp-qnum
  #ai-quick-tools
  #all-questions-container
  #anim-pct
  #anim-score
  #bookmark-list
  #bookmark-modal
  #chapters-list
  #cnt-ai
  #cnt-sectionA
  #cnt-sectionB
  #cnt-sectionC
  #cnt-sectionD
  #confetti-canvas
  #current-chapter-title
  #daily-btn
  #daily-history-card
  #daily-history-list
  #display-username
  #draft-area
  #exp_' + currentTab + '_' + index + '
  #feature-row
  #formula-content
  #formula-modal
  #global-mock-later
  #global-mock-start
  #history-area
  #history-extras-wrap
  #history-list
  #home-chat-unread
  #homepage-chat-bar
  #mock-btn
  #mock-history-card
  #mock-history-list
  #name-input-container
  #note-modal
  #note-question-preview
  #note-textarea
  #notes-list-content
  #notes-list-modal
  #personal-msg-ok
  #progress
  #progress-bar
  #ptr-content
  #ptr-icon
  #ptr-indicator
  #ptr-text
  #pwa-install-btn
  #pwa-install-hint
  #quiz-screen
  #quiz-username-display
  #ring-fg
  #ring-pct
  #sc-conf-cancel
  #sc-conf-ok
  #section-score-card
  #section-submit-btn
  #start-screen
  #status-area
  #streak-banner
  #streak-count
  #streak-msg
  #submit-area
  #tab-ai
  #tab-sectionA
  #tab-sectionB
  #tab-sectionC
  #tab-sectionD
  #timer-display
  #user-chat-input
  #user-chat-messages
  #user-chat-modal
  #user-img-upload
  #user-reply-indicator
  #user-reply-text
  #user-typing
  #username
  #wa-cancel-btn
  #wa-join-link-input
  #wa-new-group-desc
  #wa-new-group-name
  #wa-sheet
  #wa-tab-admin
  #wa-tab-groups
  #welcome-message
  #wrong-content
  #wrong-modal

### Functions
  addUserReaction()
  aiQuickAction()
  animate()
  animateCount()
  autoSubmitCurrentSection()
  bindBubbleTap()
  bindHeroToggle()
  bookmarkKey()
  buildDebugButtons()
  buildLookup()
  cancelUserReply()
  changeName()
  check()
  checkMockAttemptLimit()
  cleanupAudio()
  clearDraft()
  clearHistory()
  closeAIExp()
  closeBookmarkModal()
  closeFormulaModal()
  closeNoteModal()
  closeNotesList()
  closePicker()
  closeUserChat()
  closeWrongModal()
  deleteNote()
  deleteUserMsg()
  deleteUserMsgForAll()
  discardDraft()
  editUserMsg()
  ensureChatUI()
  ensureSecDState()
  esc()
  exitQuiz()
  fallback()
  fixDailyQuiz()
  forceRefresh()
  generateCertificate()
  getAIAnalytics()
  getChapterBest()
  getChapterProgress()
  getGroupMessages()
  getHistory()
  getLocalGroups()
  getPersonalBest()
  getSectionQuestions()
  getStreakData()
  getTabLabel()
  getUserDateLabel()
  hasNote()
  init()
  initTheme()
  injectMistakesBackUI()
  installPWA()
  isBookmarked()
  isDebugOn()
  isHomepage()
  jumpToBookmark()
  launchConfetti()
  loadDraft()
  loadUserChat()
  logErr()
  lookupOptions()
  markDailyComplete()
  noteKey()
  openAIExp()
  openBookmarkModal()
  openEmojiPicker()
  openFormulaModal()
  openMistakesReview()
  openNoteEditor()
  openNotesList()
  openUserChat()
  paintErrBox()
  playPopupBeep()
  practiceSingleQuestion()
  promptSubmitSection()
  reapplyWall()
  removeDebugUI()
  renderAICoach()
  renderAll()
  renderAllHist()
  renderChaptersList()
  renderChaptersListWithProgress()
  renderDetailedCustomResult()
  renderGroupMessages()
  renderHistory()
  renderOptions()
  renderQuestions()
  renderStreakBanner()
  renderWeeklyChart()
  replyToUserMsg()
  resetIndicator()
  resumeDraft()
  resumeHistory()
  safeEsc()
  saveChapterProgress()
  saveDraft()
  saveGroupMessages()
  saveHistory()
  saveLocalGroups()
  saveNote()
  selectOption()
  sendUserImage()
  sendUserReply()
  setUserReaction()
  shareResult()
  shareWithAdmin()
  showAdminPopup()
  showDebugModal()
  showDraftBanner()
  showError()
  showPersonalMessage()
  showUpdateBanner()
  showWrongAnswers()
  shuffle()
  startChapter()
  startCustomQuiz()
  startMockTest()
  startRetryWrong()
  startTabTimer()
  step()
  submitCurrentSection()
  switchTab()
  toggleBookmark()
  toggleTheme()
  updateBookmarkCount()
  updateCh7Card()
  updateDailyButton()
  updateIndicator()
  updateOfflineBannerEnhanced()
  updateOfflineStatus()
  updateProgress()
  updateTimerDisplay()
  userPlayBeep()

### Window globals
  window._flushPendingSync()
  window._getDeviceInfo()
  window._logResult()
  window._logVisit()
  window._queueOffline()
  window._runHealthCheck()
  window._runMockTestNow()
  window._showDebug()
  window._showSyncToast()
  window._updateSyncBadge()
  window.aiQuickAction()
  window.alert()
  window.applyWaWallpaper()
  window.autoInitDailyQuiz()
  window.backFromMistakes()
  window.closeAICoach()
  window.closeMockConfirm()
  window.closeNoteModal()
  window.closeNotesList()
  window.closeSc3dAlert()
  window.closeSc3dConfirm()
  window.closeUserChat()
  window.closeWaMsgMenu()
  window.copyGroupInvite()
  window.copyMsgText()
  window.createStudycareGroup()
  window.deleteGroupConfirm()
  window.deleteMsgForEveryone()
  window.deleteMsgForMe()
  window.disableDebug()
  window.enableDebug()
  window.exitQuiz()
  window.getSectionQuestions()
  window.getTabLabel()
  window.handleChatAction()
  window.joinGroupFromInput()
  window.loadUserChat()
  window.markDailyComplete()
  window.markMsgDeletedForMe()
  window.onerror()
  window.openCreateGroupModal()
  window.openGroupChat()
  window.openJoinGroupPrompt()
  window.openMistakesReview()
  window.openUserChat()
  window.openWaMsgMenu()
  window.openWallpaperModal()
  window.promptSubmitSection()
  window.reattemptDaily()
  window.reattemptMock()
  window.renderDailyHistory()
  window.renderDetailedCustomResult()
  window.renderGroupsList()
  window.renderMockHistory()
  window.renderQuestions()
  window.resumeHistory()
  window.saveMockHistory()
  window.sc3dAlert()
  window.sc3dConfirm()
  window.selectOption()
  window.sendUserReply()
  window.shareGroupInvite()
  window.shareGroupWhatsApp()
  window.startChapter()
  window.startCustomQuiz()
  window.startDailyQuiz()
  window.startMockTest()
  window.submitCurrentSection()
  window.switchWaTab()
  window.toggleAudioRecording()

### Firebase paths
  studycare_chem_bookmarks
  studycare_chem_chat_deleted
  studycare_chem_chat_last_seen
  studycare_chem_daily_cache
  studycare_chem_daily_history
  studycare_chem_debug
  studycare_chem_draft
  studycare_chem_group_msgs_
  studycare_chem_groups
  studycare_chem_history
  studycare_chem_last_global_mock
  studycare_chem_last_mock_trigger
  studycare_chem_last_popup
  studycare_chem_mistakes
  studycare_chem_mock_history
  studycare_chem_notes
  studycare_chem_pending
  studycare_chem_progress
  studycare_chem_theme
  studycare_chem_userId
  studycare_chem_username
  studycare_chem_wallpaper
  studycare_chemistry/
  studycare_physics
  studycare_physics/chats/
  studycare_physics/globalMockTest
  studycare_physics/groups/
  studycare_physics/popup
  studycare_physics/results
  studycare_physics/users/
  studycare_physics/visits

## Pending work
1. Add real PYQ questions — Ch1–5 placeholders, Ch6: 27 Qs, Ch7: 81 Qs (A34/B24/C13/D10), Ch8: 45 Qs (A34/B6/C5), Ch9–16 placeholders
2. Add real AI questions
3. Optional: password lock on Physics admin too, feature requests

## How to add questions
Edit `questions.js`. Each chapter is keyed `ch1`..`ch16`:
```js
const pyqData = {
  "ch1": {
    "title": "Ch 1 – The Solid State",
    "formulas": [{"name":"Packing efficiency","formula":"SC=52.4%, FCC=74%, BCC=68%"}],
    "sectionA": {"questions": [
      {"q":"Question?","o":["Opt A","Opt B","Opt C","Opt D"],"a":"B","e":"Explanation"}
    ]},
    "sectionB": {"questions": []},
    "sectionC": {"questions": []}
  },
  // ... ch2 through ch16
};
```

## Notes for the AI taking over
- HTML is one big file — use `grep -A30 'functionName'` or `sed -n 'start,endp'` to extract specific parts
- localStorage: `studycare_chem_*` (Chemistry) vs `studycare_*` (Physics)
- Chemistry userId starts with `chem_u_...`
- Admin password is stored outside the repo (rotate if leaked).
- Debug tools are muted — 5-tap ⚡ Studycare badge to unmute
