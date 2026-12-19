// Shared static controls for the homepage and Pro workout demos.
function mountPreviewConsole(section) {
  section.insertAdjacentHTML('beforeend', `<div class="preview-console">
<div id="preview-logger" class="preview-layout">
<div class="bar-studio">
<div class="studio-title"><h3>Loaded bar</h3><p class="preview-total"><output id="preview-weight">135</output> <small>lb</small></p></div>
<canvas id="preview-bar" aria-hidden="true"></canvas>
<p id="preview-load">Each side: 45 lb</p>
</div>
<div class="plate-rack">
<div class="set-card">
<div class="set-title"><h3>Barbell Bench Press</h3><small>Set 1</small></div>
<p>Last session: 135 lbs × 5</p>
<div class="set-entry"><output id="preview-entry-weight" aria-label="Weight in pounds">135</output><span>lbs ×</span><select id="preview-reps" aria-label="Reps"></select><button type="button" id="preview-log" aria-label="Log set">✓</button></div>
</div>
<div class="weight-pad">
<div class="pad-title"><strong>Plates</strong><span>Weight in pounds</span></div>
<div class="bar-options" role="group" aria-label="Bar weight"><span>Bar</span><button type="button" data-bar="45" aria-pressed="true">Oly 45</button><button type="button" data-bar="35" aria-pressed="false">Wmn 35</button><button type="button" data-bar="25" aria-pressed="false">EZ 25</button></div>
<div class="load-diagram" aria-hidden="true"><span id="left-plates"></span><i></i><span id="right-plates"></span></div>
<div class="preview-plates" role="group" aria-label="Plate pairs in pounds">
<div class="plate-cell"><button type="button" id="plate-45" data-plate="45">45<b hidden></b></button><button type="button" data-remove="45" aria-label="Remove a 45 lb plate from each side" hidden>−</button></div>
<div class="plate-cell"><button type="button" data-plate="35">35<b hidden></b></button><button type="button" data-remove="35" aria-label="Remove a 35 lb plate from each side" hidden>−</button></div>
<div class="plate-cell"><button type="button" data-plate="25">25<b hidden></b></button><button type="button" data-remove="25" aria-label="Remove a 25 lb plate from each side" hidden>−</button></div>
<div class="plate-cell"><button type="button" data-plate="10">10<b hidden></b></button><button type="button" data-remove="10" aria-label="Remove a 10 lb plate from each side" hidden>−</button></div>
<div class="plate-cell"><button type="button" data-plate="5">5<b hidden></b></button><button type="button" data-remove="5" aria-label="Remove a 5 lb plate from each side" hidden>−</button></div>
<div class="plate-cell"><button type="button" data-plate="2.5">2.5<b hidden></b></button><button type="button" data-remove="2.5" aria-label="Remove a 2.5 lb plate from each side" hidden>−</button></div>
</div>
<div class="pad-footer"><span>Plates per side</span><button type="button" id="preview-remove">Remove last pair</button></div>
</div>
</div></div>
<div id="preview-activity" class="preview-layout" hidden>
<div class="phone-studio"><div class="rest-phone">
<div class="live-widget"><strong>Barbell bench press</strong><span id="preview-last"></span>
<p id="preview-clock" role="timer"></p>
<div class="preview-controls"><button type="button" id="preview-add" aria-label="Add 30 seconds of rest">+30s</button><button type="button" id="preview-repeat" hidden>Repeat set</button></div>
</div></div></div>
<div class="rest-notes"><h3>Between sets.</h3><p>Your last set is on the Lock Screen. Add time while you rest, or repeat the lift when you’re ready.</p><button type="button" id="preview-skip">Skip preview rest →</button></div>
</div>
<div class="preview-heading"><span id="preview-surface">Workout logger</span><button type="button" id="preview-reset">Reset preview</button></div>
<p id="preview-status" role="status"></p>
</div>
`);
}
