// settings.js — playback speed, IPA visibility toggle, reset progress.
import { getSettings, updateSettings, resetAllProgress } from '../utils/storage.js';
import { setPlaybackRate, speakFrench, isTTSSupported } from '../utils/tts.js';
import { isASRSupported } from '../utils/asr.js';
import { refreshGlobalSettings } from '../app.js';

export function renderSettings(container) {
  const settings = getSettings();

  container.innerHTML = `
    <div class="breadcrumb"><a href="#/">Syllabus map</a> / Settings</div>
    <h1>Settings</h1>

    <div class="card">
      <div class="settings-row">
        <div>
          <div class="settings-row__label">Playback speed</div>
          <div class="settings-row__desc">Slower is easier for beginners — 0.7× is a good starting point.</div>
        </div>
        <div class="rate-slider-row" style="min-width:220px;">
          <input type="range" min="0.5" max="1.2" step="0.05" value="${settings.playbackRate}" id="rate-slider" aria-label="Playback speed" />
          <span class="rate-value" id="rate-value">${settings.playbackRate}×</span>
        </div>
      </div>
      <div class="settings-row">
        <div class="settings-row__label">Test playback</div>
        <button type="button" class="btn btn--ghost" id="test-playback" ${isTTSSupported() ? '' : 'disabled'}>
          🔊 Play "Bonjour, comment allez-vous ?"
        </button>
      </div>
      ${!isTTSSupported() ? '<p class="settings-row__desc">Speech playback (Web Speech API) is not supported in this browser.</p>' : ''}

      <div class="settings-row">
        <div>
          <div class="settings-row__label">Show IPA transcription</div>
          <div class="settings-row__desc">Adds real IPA (e.g. /bɔ̃.ʒuʁ/) next to the plain-English phonetic guide.</div>
        </div>
        <label class="switch">
          <input type="checkbox" id="ipa-toggle" ${settings.showIPA ? 'checked' : ''} />
          <span class="switch-track"></span>
        </label>
      </div>

      <div class="settings-row">
        <div>
          <div class="settings-row__label">Pronunciation practice (microphone)</div>
          <div class="settings-row__desc">
            ${
              isASRSupported()
                ? 'Supported in this browser. You will be prompted for microphone permission the first time you use it.'
                : "Not supported in this browser (common in Firefox and many mobile browsers). Try Chrome or Edge on desktop for pronunciation practice."
            }
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <h3>Reset progress</h3>
      <p class="settings-row__desc">This clears all week progress, flashcard history, quiz scores, exam results, and settings stored on this device. This cannot be undone.</p>
      <button type="button" class="btn btn--danger" id="reset-btn">Reset all progress</button>
      <div class="confirm-box" id="confirm-box" hidden>
        <p><strong>Are you sure?</strong> All progress on this device will be permanently deleted.</p>
        <div class="lesson-actions">
          <button type="button" class="btn btn--danger" id="confirm-reset">Yes, reset everything</button>
          <button type="button" class="btn btn--ghost" id="cancel-reset">Cancel</button>
        </div>
      </div>
    </div>
  `;

  const rateSlider = container.querySelector('#rate-slider');
  const rateValue = container.querySelector('#rate-value');
  rateSlider.addEventListener('input', () => {
    rateValue.textContent = `${rateSlider.value}×`;
  });
  rateSlider.addEventListener('change', () => {
    const rate = Number(rateSlider.value);
    updateSettings({ playbackRate: rate });
    setPlaybackRate(rate);
  });

  const testBtn = container.querySelector('#test-playback');
  if (testBtn) {
    testBtn.addEventListener('click', () => {
      speakFrench('Bonjour, comment allez-vous ?', { rate: Number(rateSlider.value) });
    });
  }

  container.querySelector('#ipa-toggle').addEventListener('change', (e) => {
    updateSettings({ showIPA: e.target.checked });
    refreshGlobalSettings();
  });

  const resetBtn = container.querySelector('#reset-btn');
  const confirmBox = container.querySelector('#confirm-box');
  resetBtn.addEventListener('click', () => {
    confirmBox.hidden = false;
    resetBtn.hidden = true;
  });
  container.querySelector('#cancel-reset').addEventListener('click', () => {
    confirmBox.hidden = true;
    resetBtn.hidden = false;
  });
  container.querySelector('#confirm-reset').addEventListener('click', () => {
    resetAllProgress();
    refreshGlobalSettings();
    window.location.hash = '#/';
  });
}
