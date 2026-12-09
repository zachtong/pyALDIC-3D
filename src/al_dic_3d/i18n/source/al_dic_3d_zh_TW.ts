<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="sd_PK">
<context>
    <name>AboutDialog</name>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="36"/>
        <source>About pyALDIC-3D</source>
        <translation>關於 pyALDIC-3D</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="47"/>
        <source>Version {0}</source>
        <translation>版本 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="52"/>
        <source>Stereo (3D) digital image correlation — full-field displacement and surface strain from a calibrated camera pair.</source>
        <translation>立體（3D）數位影像相關——由已標定的相機對取得全場位移與表面應變。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="63"/>
        <source>Citation: Zenodo DOI pending release.</source>
        <translation>引用：Zenodo DOI 待發佈。</translation>
    </message>
</context>
<context>
    <name>AdvancedSection3D</name>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="38"/>
        <source>Track Both</source>
        <translation>雙相機追蹤</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="39"/>
        <source>Stereo Each Frame</source>
        <translation>逐幀立體匹配</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="40"/>
        <source>Reference Direct</source>
        <translation>參考幀直接匹配</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="43"/>
        <source>How stereo correspondences are propagated through time.
Track Both (default): match stereo once at frame 1, then
track each camera temporally — fastest, one stereo solve.
Stereo Each Frame: re-match stereo at every frame — robust
when temporal tracking drifts, slower.
Reference Direct: match every frame directly to frame 1 in
both cameras — no drift accumulation, small motions only.</source>
        <translation>立體對應關係隨時間傳播的方式。
雙相機追蹤（預設）：僅在第 1 幀做一次立體匹配，之後在每台相機內做時序追蹤 — 最快，只需一次立體求解。
逐幀立體匹配：每幀重新做立體匹配 — 時序追蹤漂移時更穩健，但更慢。
參考幀直接匹配：兩台相機的每一幀都直接與第 1 幀匹配 — 不累積漂移，僅適用於小運動。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="52"/>
        <source>Strategy</source>
        <translation>策略</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="59"/>
        <source>1 = single global pass (fastest), 3 = default, 5+ = diminishing returns</source>
        <translation>1 = 單次全域求解（最快），3 = 預設值，5 次以上收益遞減</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="61"/>
        <source>AL-DIC Iterations</source>
        <translation>AL-DIC 迭代次數</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="63"/>
        <source>Only affects AL-DIC solver. Ignored by Local DIC.</source>
        <translation>僅對 AL-DIC 求解器生效，Local DIC 會忽略。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="69"/>
        <source>Parallel camera tracking</source>
        <translation>並行相機追蹤</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="72"/>
        <source>Track both cameras concurrently — modest speedup (the solver already uses all cores), doubles peak memory</source>
        <translation>並行追蹤兩台相機——提速有限（求解器本已用滿全部核心），峰值記憶體加倍</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="79"/>
        <source>Auto-expand FFT search on clipped peaks</source>
        <translation>FFT 峰值被截斷時自動擴大搜尋區域</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="83"/>
        <source>When the temporal FFT integer peak lands on the search-region
boundary, retry with a larger region (engine default on).
Disable for strictly bounded runtimes; then Temporal Search
must cover the largest per-frame motion by itself.</source>
        <translation>當時序 FFT 整數峰值落在搜尋區域邊界上時，
自動以更大的區域重試（引擎預設開啟）。
如需嚴格限定執行時間可關閉；此時「時序搜尋」必須
自行涵蓋最大的幀間運動。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="92"/>
        <source>Result checks</source>
        <translation>結果校驗</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="100"/>
        <source>Tracking check: every tracked point must still look like its
reference-frame subset (correlation mismatch, 0 = perfect, 4 = worst).
Points below 60 % of this value always pass; points up to it
pass when their neighbours agree; the rest are dropped as
failed tracks. Default 1.0 (correlation 0.5). Raise it (e.g.
1.5) for very large strains, lower it for stricter results;
0 turns the check off.</source>
        <translation>追蹤校驗：每個追蹤點必須仍與其參考幀子區相似
（相關失配，0 = 完美，4 = 最差）。
低於該值 60% 的點直接通過；不超過該值的點
需鄰點一致才通過；其餘作為追蹤失敗剔除。
預設 1.0（相關係數 0.5）。極大應變時可調高
（如 1.5），需要更嚴格結果時調低；
0 表示關閉該校驗。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="109"/>
        <source>Tracking check</source>
        <translation>追蹤校驗</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="114"/>
        <source>Stereo check: a left/right match is kept only if its
correlation mismatch is at most this value. Default 0.6
(correlation 0.7); 0 turns the check off.</source>
        <translation>立體校驗：左右匹配的相關失配
不超過該值時才保留。預設 0.6
（相關係數 0.7）；0 表示關閉該校驗。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="119"/>
        <source>Stereo check</source>
        <translation>立體校驗</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="124"/>
        <source>Weak-match check: a left/right match whose correlation mismatch
is above the Stereo check but at most this value is kept when
its 3D point lies on the surface of the stronger matches around
it. Default 1.0; 0 keeps only the Stereo check.</source>
        <translation>弱匹配校驗：相關失配高於立體校驗閾值、但不超過此值的左右匹配，
若其三維點位於周圍較強匹配點構成的表面上，則予以保留。
預設 1.0；設為 0 時只使用立體校驗。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="130"/>
        <source>Weak-match check</source>
        <translation>弱匹配校驗</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="135"/>
        <source>Epipolar limit: a left/right match must lie within this many
pixels of the line the calibration predicts. Default 2 px;
raise it only for a poor calibration; 0 turns the check off.</source>
        <translation>極線限制：左右匹配點與標定預測的直線
的距離不得超過該像素數。預設 2 px；
僅在標定較差時調高；0 表示關閉該校驗。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="141"/>
        <source>Epipolar limit</source>
        <translation>極線限制</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="151"/>
        <source>off</source>
        <translation>關閉</translation>
    </message>
</context>
<context>
    <name>AnimationTab</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="57"/>
        <source>Fields</source>
        <translation>場變數</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="77"/>
        <source>Format</source>
        <translation>格式</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="84"/>
        <source>Frames per second</source>
        <translation>每秒影格數</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="91"/>
        <source>Frame step</source>
        <translation>抽幀間隔</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="92"/>
        <source>Keep every Nth frame (1 = all)</source>
        <translation>每 N 影格保留一格（1 = 全部保留）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="99"/>
        <source>Resolution (long edge)</source>
        <translation>解析度（長邊）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="119"/>
        <source>Include colorbar</source>
        <translation>包含色條</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="123"/>
        <source>All fields side by side in one video</source>
        <translation>所有場並排輸出為一個影片</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="126"/>
        <source>Write one video per camera with every enabled field next to the
others, each with its own colorbar, instead of one video per field.</source>
        <translation>每台相機輸出一個影片，所有勾選的場並排排列，
各自帶色條，而不是每個場單獨一個影片。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="131"/>
        <source>Show coordinate axes</source>
        <translation>顯示座標軸</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="134"/>
        <source>Draw the axes each field is reported in, lower left: displacement
in the left-camera frame (y down the image, z away from the camera),
strain in its strain frame (by default y up the image, z towards
the viewer). A dot means towards the viewer, a cross away.</source>
        <translation>在左下角畫出各場所用的座標軸：位移在左相機座標系中
（y 沿影像向下，z 遠離相機），應變在其應變座標系中
（預設 y 沿影像向上，z 指向觀察者）。
圓點表示指向觀察者，叉號表示遠離觀察者。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="141"/>
        <source>Crop to the ROI</source>
        <translation>裁切到 ROI</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="144"/>
        <source>Show only the region of interest and a small margin around it,
at full image resolution, instead of the whole camera image.</source>
        <translation>只顯示感興趣區域及其周圍的一小圈邊距（保持原圖解析度），
而不是整幅相機影像。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="151"/>
        <source>Background</source>
        <translation>背景</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="165"/>
        <source>Export Animation</source>
        <translation>匯出動畫</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="176"/>
        <source>Load an image sequence first (open the project in the main window).</source>
        <translation>請先載入影像序列（在主視窗中開啟專案）。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="185"/>
        <source>GIF timing has 1/100 s steps: {0} fps will play at {1} fps. Choose MP4 for faster playback.</source>
        <translation>GIF 的影格間隔精度為 1/100 秒：{0} fps 將以 {1} fps 播放。如需更高影格率請選擇 MP4。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="205"/>
        <source>Choose an output folder first.</source>
        <translation>請先選擇輸出資料夾。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="209"/>
        <source>No fields enabled.</source>
        <translation>未啟用任何場變數。</translation>
    </message>
</context>
<context>
    <name>Application</name>
    <message>
        <location filename="../../gui/app.py" line="288"/>
        <source>pyALDIC-3D has hit an error</source>
        <translation>pyALDIC-3D 發生錯誤</translation>
    </message>
    <message>
        <location filename="../../gui/app.py" line="289"/>
        <source>An unexpected error occurred. The application may not behave correctly from here on, so saving your project and restarting is recommended.</source>
        <translation>發生了未預期的錯誤。此後程式可能無法正常運作，建議儲存專案並重新啟動。</translation>
    </message>
    <message>
        <location filename="../../gui/app.py" line="299"/>
        <source>Details were written to {0}</source>
        <translation>詳細資訊已寫入 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/app.py" line="348"/>
        <source>Preparing compute kernels in the background…</source>
        <translation>正在背景準備計算核心…</translation>
    </message>
    <message>
        <location filename="../../gui/app.py" line="361"/>
        <source>Compute kernels ready ({0} s).</source>
        <translation>計算核心已就緒（{0} 秒）。</translation>
    </message>
</context>
<context>
    <name>BackgroundRow</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="638"/>
        <source>Original (frame 1 background)</source>
        <translation>原始配置（第 1 影格作背景）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="639"/>
        <source>Deformed (current frame background)</source>
        <translation>變形配置（當前影格作背景）</translation>
    </message>
</context>
<context>
    <name>BoardFormMixin</name>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="52"/>
        <source>Chessboard</source>
        <translation>棋盤格</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="53"/>
        <source>ChArUco</source>
        <translation>ChArUco</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="54"/>
        <source>Circle grid</source>
        <translation>圓點陣列</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="55"/>
        <source>Coded dot target (3 ring markers)</source>
        <translation>編碼圓點靶（3 個環形標記）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="57"/>
        <source>Type</source>
        <translation>類型</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="70"/>
        <source>Square size (mm)</source>
        <translation>方格邊長（mm）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="75"/>
        <source>Marker size (mm)</source>
        <translation>標記邊長（mm）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="80"/>
        <source>Dot pitch (mm)</source>
        <translation>圓點間距（mm）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="85"/>
        <source>Dot diameter (mm)</source>
        <translation>圓點直徑（mm）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="89"/>
        <source>Asymmetric grid</source>
        <translation>非對稱陣列</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="91"/>
        <source>Board printed with OpenCV &lt; 4.7</source>
        <translation>使用 OpenCV &lt; 4.7 列印的校正板</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="111"/>
        <source>Inner corners (columns x rows)</source>
        <translation>內角點（行 × 列）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="113"/>
        <source>Squares (columns x rows)</source>
        <translation>方格（行 × 列）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="115"/>
        <source>Dots (columns x rows)</source>
        <translation>圓點（行 × 列）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="124"/>
        <source>For a chessboard, count the INNER corners: a board of 10 x 8 squares has 9 x 7.</source>
        <translation>棋盤格請數內角點：10 × 8 個方格的校正板有 9 × 7 個內角點。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="128"/>
        <source>For ChArUco, count the SQUARES (not the inner corners), and check the marker size and the OpenCV &lt; 4.7 setting.</source>
        <translation>ChArUco 請數方格（不是內角點），並檢查標記邊長和「OpenCV &lt; 4.7」選項。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="131"/>
        <source>For a dot grid, count the DOTS in one row and in one column.</source>
        <translation>圓點板請數一列和一行中的圓點個數。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="208"/>
        <source>The board was not found in any image.</source>
        <translation>在所有影像中都沒有找到校正板。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="211"/>
        <source>The board was found in both images of only {0} of {1} pairs (the solve needs {2}).</source>
        <translation>只有 {0}/{1} 對影像的左右兩幅中都找到了校正板（求解至少需要 {2} 對）。</translation>
    </message>
</context>
<context>
    <name>CalibrationDialog</name>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="91"/>
        <source>Stereo Calibration</source>
        <translation>立體校正</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="131"/>
        <source>CALIBRATION IMAGE PAIRS</source>
        <translation>校正影像對</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="134"/>
        <source>Add left images…</source>
        <translation>加入左相機影像…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="136"/>
        <source>Add right images…</source>
        <translation>加入右相機影像…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="138"/>
        <source>Clear</source>
        <translation>清除</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="140"/>
        <source>Save detections…</source>
        <translation>儲存偵測結果…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="143"/>
        <source>Load detections…</source>
        <translation>載入偵測結果…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="150"/>
        <source>No images loaded</source>
        <translation>尚未載入影像</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="158"/>
        <source>Left</source>
        <translation>左</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="159"/>
        <source>Right</source>
        <translation>右</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="160"/>
        <source>Points</source>
        <translation>點數</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="161"/>
        <source>RMS L/R</source>
        <translation>RMS 左/右</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="162"/>
        <source>Max E</source>
        <translation>最大誤差</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="163"/>
        <source>Status</source>
        <translation>狀態</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="174"/>
        <source>SELECTED PAIR (L | R)</source>
        <translation>選中的影像對（左 | 右）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="175"/>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="315"/>
        <source>select a pair to preview detected points</source>
        <translation>選擇一對影像以預覽偵測到的點</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="182"/>
        <source>Click to enlarge the annotated detection</source>
        <translation>點擊放大標註偵測結果</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="186"/>
        <source>PER-PAIR REPROJECTION ERROR</source>
        <translation>逐對重投影誤差</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="191"/>
        <source>Reject threshold (px)</source>
        <translation>剔除閾值（像素）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="200"/>
        <source>Recalibrate</source>
        <translation>重新校正</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="212"/>
        <source>CALIBRATION BOARD</source>
        <translation>校正板</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="738"/>
        <source>Discard calibration?</source>
        <translation>捨棄校正結果？</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="739"/>
        <source>This calibration has not been saved. Close the dialog and discard it?</source>
        <translation>此校正結果尚未儲存。要關閉對話框並捨棄它嗎？</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="215"/>
        <source>Print board… (1:1 PDF)</source>
        <translation>列印校正板…（1:1 PDF）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="219"/>
        <source>SOLVER OPTIONS</source>
        <translation>求解選項</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="220"/>
        <source>Jointly refine intrinsics (advanced)</source>
        <translation>聯合精化內參（進階）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="221"/>
        <source>Estimate tangential distortion p1/p2</source>
        <translation>估計切向畸變 p1/p2</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="222"/>
        <source>Fix k3 = 0 (low-distortion lens)</source>
        <translation>固定 k3 = 0（低畸變鏡頭）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="223"/>
        <source>Release-object method (printed boards)</source>
        <translation>Release-object 方法（列印校正板）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="224"/>
        <source>Dot eccentricity correction</source>
        <translation>圓點偏心修正</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="226"/>
        <source>Joint bundle adjustment (robust, uses mono views)</source>
        <translation>聯合光束平差（穩健，可利用單相機視圖）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="227"/>
        <source>Optimize board shape (printed boards)</source>
        <translation>最佳化校正板形貌（列印板）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="242"/>
        <source>Calibrate</source>
        <translation>校正</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="253"/>
        <source>RESULT</source>
        <translation>結果</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="254"/>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="409"/>
        <source>No calibration yet</source>
        <translation>尚未校正</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="259"/>
        <source>Verify with board images…</source>
        <translation>用校正板影像驗證…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="271"/>
        <source>Accept &amp;&amp; Save…</source>
        <translation>接受並儲存…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="277"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="289"/>
        <source>Choose {0} calibration images</source>
        <translation>選擇 {0} 相機校正影像</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="291"/>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="674"/>
        <source>Images (*.png *.tif *.tiff *.bmp *.jpg *.jpeg)</source>
        <translation>影像檔 (*.png *.tif *.tiff *.bmp *.jpg *.jpeg)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="337"/>
        <source>{0} left / {1} right images</source>
        <translation>左 {0} 張 / 右 {1} 張</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="386"/>
        <source>Working… {0}</source>
        <translation>處理中… {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="429"/>
        <source>Calibration failed: {0}</source>
        <translation>校正失敗：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="461"/>
        <source>used</source>
        <translation>已採用</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="395"/>
        <source>L: {0}</source>
        <translation>左：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="350"/>
        <source>Load the same number of left and right images, at least {0} pairs: the solve needs {0} usable pairs.</source>
        <translation>請載入數量相同的左、右影像，至少 {0} 對：求解需要 {0} 對可用的影像對。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="397"/>
        <source>R: {0}</source>
        <translation>右：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="475"/>
        <source>Stereo RMS {0:.3f} px | epipolar {1:.3f} px</source>
        <translation>立體 RMS {0:.3f} px | 極線 {1:.3f} px</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="478"/>
        <source>Baseline {0:.2f} mm | pairs {1}/{2}</source>
        <translation>基線 {0:.2f} mm | 影像對 {1}/{2}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="485"/>
        <source>Board distance from the left camera {0:.0f}-{1:.0f} mm</source>
        <translation>校正板到左相機的距離 {0:.0f}-{1:.0f} mm</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="488"/>
        <source>fx {0:.1f}  fy {1:.1f}  cx {2:.1f}  cy {3:.1f}</source>
        <translation>fx {0:.1f}  fy {1:.1f}  cx {2:.1f}  cy {3:.1f}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="491"/>
        <source>Coverage L {0:.0%} / R {1:.0%} | tilt {2:.0f}-{3:.0f}°</source>
        <translation>覆蓋率 左 {0:.0%} / 右 {1:.0%} | 傾角 {2:.0f}-{3:.0f}°</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="500"/>
        <source>Bundle adjustment: RMS {0:.3f} -&gt; {1:.3f} px ({2:.0f} mono views)</source>
        <translation>光束平差：RMS {0:.3f} -&gt; {1:.3f} px（單相機視圖 {2:.0f} 個）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="506"/>
        <source>Board flatness: z-range {0:.3f} mm</source>
        <translation>校正板平整度：z 範圍 {0:.3f} mm</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="509"/>
        <source>Warning: {0}</source>
        <translation>警告：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="647"/>
        <source>Save board PDF</source>
        <translation>儲存校正板 PDF</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="649"/>
        <source>PDF (*.pdf)</source>
        <translation>PDF (*.pdf)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="660"/>
        <source>Board PDF written: {0}</source>
        <translation>校正板 PDF 已寫入：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="676"/>
        <source>Choose LEFT verification image</source>
        <translation>選擇左相機驗證影像</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="681"/>
        <source>Choose RIGHT verification image</source>
        <translation>選擇右相機驗證影像</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="690"/>
        <source>Verification failed: {0}</source>
        <translation>驗證失敗：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="696"/>
        <source>Verify: pitch {0:.4f} mm vs {1:g} mm — scale error {2:.3%}, plane RMS {3:.4f} mm</source>
        <translation>驗證：間距 {0:.4f} mm 對比 {1:g} mm——尺度誤差 {2:.3%}，平面 RMS {3:.4f} mm</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="710"/>
        <source>Save calibration as</source>
        <translation>校正另存為</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="712"/>
        <source>OpenCV YAML (*.yml *.yaml *.xml)</source>
        <translation>OpenCV YAML (*.yml *.yaml *.xml)</translation>
    </message>
</context>
<context>
    <name>CalibrationFindings</name>
    <message>
        <location filename="../../gui/calibration_findings.py" line="49"/>
        <source>Camera {0}: the board reached {1:.0%} of the image-corner radius. Beyond it the lens model is a guess: two equally good fits differ by up to {2:.2f} px there. Add views with the board near the image corners, keep the region of interest inside the covered area, or fix k3 for a low-distortion lens.</source>
        <translation>相機 {0}：校正板只覆蓋到影像角點半徑的 {1:.0%}。在此之外，鏡頭模型是推測的：兩個同樣好的擬合在那裡最多相差 {2:.2f} px。請補拍校正板靠近影像四角的視圖，把感興趣區域限制在覆蓋範圍內，或者對低畸變鏡頭固定 k3。</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="57"/>
        <source>Camera {0}: the board reached {1:.0%} of the image-corner radius; the lens model is fitted only inside that radius.</source>
        <translation>相機 {0}：校正板覆蓋到影像角點半徑的 {1:.0%}；鏡頭模型只在這個半徑以內擬合。</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="40"/>
        <source>Camera {0}: the board reached {1:.0%} of the image-corner radius. Beyond it the lens model is a guess: two equally good fits differ by up to {2:.2f} px there. With k3 fixed, the corners are right only if the lens has no k3 distortion: add views with the board near the image corners, or keep the region of interest inside the covered area.</source>
        <translation>相機 {0}：校正板只覆蓋到影像角點半徑的 {1:.0%}。在此之外，鏡頭模型是推測的：兩個同樣好的擬合在那裡最多相差 {2:.2f} px。固定 k3 後，只有當鏡頭確實沒有 k3 畸變時角點區域才準確：請補拍校正板靠近影像四角的視圖，或者把感興趣區域限制在覆蓋範圍內。</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="63"/>
        <source>Camera {0}: the residuals follow a pattern the lens model does not explain (binned excess {1:.1f}, fitted field {2:.1f} × noise; about 1 when the model fits), although the board shape is already optimised. A lens the model cannot describe, a board that bends differently from view to view, or detector bias can cause this.</source>
        <translation>相機 {0}：殘差呈現鏡頭模型解釋不了的規律（分格超額 {1:.1f}，擬合場 {2:.1f} × 雜訊；模型合適時約為 1），儘管校正板形貌已經最佳化過。可能的原因：模型描述不了的鏡頭、在不同視圖中彎曲程度不同的校正板，或偵測偏差。</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="72"/>
        <source>Camera {0}: the residuals follow a pattern the lens model does not explain (binned excess {1:.1f}, fitted field {2:.1f} × noise; about 1 when the model fits). Often the board is the cause (not flat, or its points not exactly where the board description puts them): tick Joint bundle adjustment and Optimize board shape. A lens the model cannot describe or detector bias can also cause this.</source>
        <translation>相機 {0}：殘差呈現鏡頭模型解釋不了的規律（分格超額 {1:.1f}，擬合場 {2:.1f} × 雜訊；模型合適時約為 1）。常見原因是校正板本身（不平，或者點的實際位置與校正板描述不完全一致）：請勾選「聯合光束平差」和「最佳化校正板形貌」。模型描述不了的鏡頭或偵測偏差也可能導致這種情況。</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="82"/>
        <source>Camera {0}: the extrapolation check was skipped (too few usable views).</source>
        <translation>相機 {0}：外推檢查已略過（可用視圖太少）。</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="88"/>
        <source>Camera {0}: the lens-model check was skipped: the points fill only {1} image cells.</source>
        <translation>相機 {0}：鏡頭模型檢查已略過：校正點只落在 {1} 個影像格子裡。</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="103"/>
        <source>Warning: {0}</source>
        <translation>警告：{0}</translation>
    </message>
</context>
<context>
    <name>CalibrationSection3D</name>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="52"/>
        <source>Calibrate from images…</source>
        <translation>從影像校正…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="56"/>
        <source>Run the built-in stereo calibrator on your target photos
(checkerboard / ChArUco / dot grid). Writes an opencv_yaml
file and loads it — the recommended path when you have
calibration images.</source>
        <translation>對您的標定靶照片執行內建立體標定器（棋盤格 / ChArUco / 圓點網格）。
寫出 opencv_yaml 檔案並載入 — 有標定影像時推薦使用此方式。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="67"/>
        <source>Format</source>
        <translation>格式</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="76"/>
        <source>File format of the calibration to import. Default opencv_yaml
(written by the built-in calibrator). Pick the format matching
your source: dice (DICe XML), matchid (MatchID .caldat),
opencorr (OpenCorr CSV), mmc (MultiDIC/MMC .mat), matlabcv
(MATLAB stereoParams .mat).</source>
        <translation>要匯入的標定檔案格式。預設 opencv_yaml（內建標定器寫出的格式）。
請按來源選擇：dice（DICe XML）、matchid（MatchID .caldat）、
opencorr（OpenCorr CSV）、mmc（MultiDIC/MMC .mat）、
matlabcv（MATLAB stereoParams .mat）。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="87"/>
        <source>Import calibration…</source>
        <translation>匯入標定…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="90"/>
        <source>Load an existing stereo calibration file in the selected
Format. The status line below shows fx / fy and the baseline
as a sanity check.</source>
        <translation>以所選格式載入既有的立體標定檔案。
下方狀態行會顯示 fx / fy 與基線，用作合理性檢查。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="98"/>
        <source>Manual parameters…</source>
        <translation>手動輸入參數…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="101"/>
        <source>Type intrinsics and extrinsics by hand (fx, fy, cx, cy,
distortion, R, T) — the fallback when no calibration file
exists. Writes an opencv_yaml file and loads it.</source>
        <translation>手動輸入內參與外參（fx、fy、cx、cy、畸變、R、T）
— 沒有任何標定檔案時的後備方案。寫出 opencv_yaml 檔案並載入。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="109"/>
        <source>No calibration loaded</source>
        <translation>尚未載入標定</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="153"/>
        <source>Choose calibration file</source>
        <translation>選擇標定檔案</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="155"/>
        <source>Calibration files (*.xml *.yaml *.yml *.mat *.csv *.txt *.caldat)</source>
        <translation>標定檔案 (*.xml *.yaml *.yml *.mat *.csv *.txt *.caldat)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="181"/>
        <source>Error: {0}</source>
        <translation>錯誤：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="189"/>
        <source>{0}
fx {1:.0f}  fy {2:.0f}  |  baseline {3:.1f} mm</source>
        <translation>{0}
fx {1:.0f}  fy {2:.0f}  |  基線 {3:.1f} mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="195"/>
        <source>calibration loaded: baseline {0:.1f} mm</source>
        <translation>標定已載入：基線 {0:.1f} mm</translation>
    </message>
</context>
<context>
    <name>CameraDropZone</name>
    <message>
        <location filename="../../gui/widgets/camera_drop_zone.py" line="76"/>
        <source>{0} frames</source>
        <translation>{0} 幀</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/camera_drop_zone.py" line="103"/>
        <source>Click to pick this camera&apos;s image folder, or drag the folder here. Both cameras need the same number of frames.</source>
        <translation>點擊選擇該相機的影像資料夾，或將資料夾拖到此處。兩台相機的幀數必須一致。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/camera_drop_zone.py" line="114"/>
        <source>Select image folder</source>
        <translation>選擇影像資料夾</translation>
    </message>
</context>
<context>
    <name>CameraRow</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="606"/>
        <source>Camera</source>
        <translation>相機</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="610"/>
        <source>Left</source>
        <translation>左</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="611"/>
        <source>Right</source>
        <translation>右</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="612"/>
        <source>Left + Right</source>
        <translation>左 + 右</translation>
    </message>
</context>
<context>
    <name>CanvasArea3D</name>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="93"/>
        <source>Fit</source>
        <translation>適配</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="96"/>
        <source>Fit the image to the viewport (Ctrl+0)</source>
        <translation>將影像適配到視口 (Ctrl+0)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="103"/>
        <source>Current zoom — click to reset to 100% (1:1 pixels).
Wheel: zoom · Right/middle drag: pan · Space: pan mode</source>
        <translation>當前縮放 — 點擊恢復 100%（1:1 像素）。
滾輪：縮放 · 右鍵/中鍵拖動：平移 · 空白鍵：平移模式</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="110"/>
        <source>Zoom in (Ctrl+=)</source>
        <translation>放大 (Ctrl+=)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="114"/>
        <source>Zoom out (Ctrl+-)</source>
        <translation>縮小 (Ctrl+-)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="135"/>
        <source>Show Grid</source>
        <translation>顯示網格</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="138"/>
        <source>Show the computational mesh preview on the reference view
(left camera, frame 1). Rebuilt live from the current Subset
Step / refinement settings — what you see is the run&apos;s mesh.
Default on; turn off to declutter the canvas.</source>
        <translation>在參考視圖（左相機第 1 幀）上顯示計算網格預覽。
隨當前子集步長/加密設定即時重建 — 所見即執行時使用的網格。
預設開啟；關閉可讓畫布更簡潔。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="151"/>
        <source>Hovering a mesh node shows its correlation subset window
(the Subset Size box). Needs Show Grid. Use it to judge
whether the subset spans enough speckle texture.</source>
        <translation>懸停在網格節點上時顯示其相關子集視窗（子集尺寸框）。
需先開啟「顯示網格」。可用來判斷子集是否涵蓋足夠的散斑紋理。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="164"/>
        <source>Switch the canvas to the reconstructed 3D surface (colored by
the selected field, with the camera frusta). Uncheck to return
to the 2D image view. Requires results.</source>
        <translation>將畫布切換為重建的 3D 曲面（依所選場變數著色，並顯示相機視錐）。
取消勾選可返回 2D 影像視圖。需要有結果。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="148"/>
        <source>Show Subset</source>
        <translation>顯示子集</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="122"/>
        <source>Show ROI</source>
        <translation>顯示 ROI</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="125"/>
        <source>Show the drawn region of interest (blue) and refinement zones
on the reference view (left camera, frame 1). Turned off when
an analysis finishes so the results are not tinted; drawing
with an ROI or brush tool turns it back on.</source>
        <translation>在參考視圖（左相機第 1 幀）上顯示繪製的感興趣區域（藍色）
和細化區域。分析完成時自動關閉，
以免結果被染上顏色；使用 ROI 或畫筆工具
繪製時會重新開啟。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="161"/>
        <source>3D View</source>
        <translation>3D 檢視</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="351"/>
        <source>Load images before importing an ROI mask</source>
        <translation>請先載入影像，再匯入 ROI 遮罩</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="356"/>
        <source>Could not import the mask: {0}</source>
        <translation>無法匯入遮罩：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="359"/>
        <source>ROI mask imported from {0}</source>
        <translation>已從 {0} 匯入 ROI 遮罩</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="364"/>
        <source>No ROI mask to save — draw one first</source>
        <translation>沒有可儲存的 ROI 遮罩——請先繪製</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="372"/>
        <source>Save Mask</source>
        <translation>儲存掩模</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="372"/>
        <source>PNG image (*.png)</source>
        <translation>PNG 影像 (*.png)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="379"/>
        <source>Could not save the mask: {0}</source>
        <translation>無法儲存遮罩：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="382"/>
        <source>ROI mask saved to {0}</source>
        <translation>ROI 遮罩已儲存到 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="584"/>
        <source>Analysis produced no valid points — nothing to display. See the log.</source>
        <translation>分析未產生任何有效點——沒有可顯示的內容。請查看日誌。</translation>
    </message>
</context>
<context>
    <name>CanvasRenderMixin</name>
    <message>
        <location filename="../../gui/panels/canvas_render.py" line="68"/>
        <source>Could not map the ROI into the right camera: {0}</source>
        <translation>無法將 ROI 映射到右相機：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_render.py" line="207"/>
        <source>3D view — run an analysis to see the reconstructed surface.</source>
        <translation>3D 檢視 — 執行分析後即可檢視重建曲面。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_render.py" line="214"/>
        <source>Selected field is not available.</source>
        <translation>所選場變量不可用。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_render.py" line="405"/>
        <source>Could not draw the overlay: {0}</source>
        <translation>無法繪製疊加層：{0}</translation>
    </message>
</context>
<context>
    <name>CanvasToolsMixin</name>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="55"/>
        <source>Starting points cleared</source>
        <translation>已清除種子點</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="81"/>
        <source>Starting points are placed on the LEFT camera, frame 1 — switch there to add a point</source>
        <translation>種子點只能放置在左相機第 1 幀——請切換到該視圖後再新增</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="92"/>
        <source>Starting point {0} placed at ({1}, {2})</source>
        <translation>種子點 {0} 已放置於 ({1}, {2})</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="112"/>
        <source>Starting point removed at ({0}, {1})</source>
        <translation>已移除位於 ({0}, {1}) 的種子點</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="170"/>
        <source>Fit</source>
        <translation>適配</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="172"/>
        <source>Zoom to 100%</source>
        <translation>縮放至 100%</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="175"/>
        <source>Copy image to clipboard</source>
        <translation>複製影像到剪貼簿</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="178"/>
        <source>Clear ROI</source>
        <translation>清除 ROI</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="181"/>
        <source>Clear seed points</source>
        <translation>清除種子點</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="191"/>
        <source>Canvas image copied to the clipboard</source>
        <translation>畫布影像已複製到剪貼簿</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="206"/>
        <source>1. Drop the left/right camera folders in the sidebar
2. Calibrate or import calibration
3. Draw the ROI and Run</source>
        <translation>1. 將左/右相機資料夾拖入側邊欄
2. 標定或匯入標定
3. 繪製 ROI 並執行</translation>
    </message>
</context>
<context>
    <name>ConfigOverlay3D</name>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="39"/>
        <source>Mode</source>
        <translation>模式</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="40"/>
        <source>Solver</source>
        <translation>求解器</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="41"/>
        <source>Init</source>
        <translation>初始猜測</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="42"/>
        <source>Subset</source>
        <translation>子集</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="79"/>
        <source>AL-DIC ({0} iter)</source>
        <translation>AL-DIC（{0} 次迭代）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="94"/>
        <source>FFT (no starting point)</source>
        <translation>FFT（未放置種子點）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="81"/>
        <source>Local DIC</source>
        <translation>Local DIC</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="84"/>
        <source>Starting Point</source>
        <translation>種子點</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="85"/>
        <source>Previous frame</source>
        <translation>上一幀</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="86"/>
        <location filename="../../gui/widgets/config_overlay.py" line="96"/>
        <source>FFT</source>
        <translation>FFT</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="75"/>
        <source>Accumulative</source>
        <translation>累積式</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="75"/>
        <source>Incremental</source>
        <translation>增量式</translation>
    </message>
</context>
<context>
    <name>ConsoleLog3D</name>
    <message>
        <location filename="../../gui/widgets/console_log3d.py" line="41"/>
        <source>Copy all</source>
        <translation>複製全部</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/console_log3d.py" line="44"/>
        <source>Save log to file…</source>
        <translation>將日誌儲存至檔案…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/console_log3d.py" line="46"/>
        <source>Clear</source>
        <translation>清除</translation>
    </message>
</context>
<context>
    <name>DataTab</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="50"/>
        <source>Format</source>
        <translation>格式</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="52"/>
        <source>NumPy archive (.npz)</source>
        <translation>NumPy 封存 (.npz)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="54"/>
        <source>MATLAB (.mat)</source>
        <translation>MATLAB (.mat)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="56"/>
        <source>CSV (one file per frame)</source>
        <translation>CSV（每幀一個檔案）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="57"/>
        <source>PLY point clouds (per frame)</source>
        <translation>PLY 點雲（逐幀）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="58"/>
        <source>VTU mesh series (ParaView)</source>
        <translation>VTU 網格序列（ParaView）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="61"/>
        <source>✓ Parameters file (JSON) always exported</source>
        <translation>✓ 參數檔案（JSON）始終會被匯出</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="68"/>
        <source>Displacement</source>
        <translation>位移</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="72"/>
        <source>Strain</source>
        <translation>應變</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="79"/>
        <source>3D points, reprojection error, and source flags are always exported.</source>
        <translation>3D 點、重投影誤差與來源旗標始終會被匯出。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="88"/>
        <source>Export Data</source>
        <translation>匯出資料</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="105"/>
        <source>Select:</source>
        <translation>選擇：</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="108"/>
        <source>All</source>
        <translation>全選</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="109"/>
        <source>None</source>
        <translation>全不選</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="158"/>
        <source>Choose an output folder first.</source>
        <translation>請先選擇輸出資料夾。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="189"/>
        <source>Wrote: {0}</source>
        <translation>已寫入：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="193"/>
        <source>Export cancelled — kept: {0}</source>
        <translation>匯出已取消 — 已保留：{0}</translation>
    </message>
</context>
<context>
    <name>DetectionFilesMixin</name>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="263"/>
        <source>Save detections</source>
        <translation>儲存偵測結果</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="265"/>
        <location filename="../../gui/dialogs/calibration_support.py" line="295"/>
        <source>NumPy detections (*.npz)</source>
        <translation>NumPy 偵測結果 (*.npz)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="279"/>
        <source>Detections saved: {0}</source>
        <translation>偵測結果已儲存：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="293"/>
        <source>Load detections</source>
        <translation>載入偵測結果</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="317"/>
        <source>Loaded {0} detection pairs — Recalibrate re-solves without re-detecting</source>
        <translation>已載入 {0} 組偵測結果——點擊重新校正即可免偵測重解</translation>
    </message>
</context>
<context>
    <name>DetectionZoomDialog</name>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="331"/>
        <source>Detection preview — pair {0}</source>
        <translation>偵測預覽 — 影像對 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="340"/>
        <source>Wheel: zoom · Right/middle drag: pan</source>
        <translation>滾輪：縮放 · 右鍵/中鍵拖曳：平移</translation>
    </message>
</context>
<context>
    <name>ExportDialog</name>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="145"/>
        <source>Export Results</source>
        <translation>匯出結果</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="152"/>
        <source>OUTPUT FOLDER</source>
        <translation>輸出資料夾</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="155"/>
        <source>Select output folder…</source>
        <translation>選擇輸出資料夾…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="157"/>
        <source>Browse…</source>
        <translation>瀏覽…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="158"/>
        <source>Choose the folder all exports are written into</source>
        <translation>選擇所有匯出內容寫入的資料夾</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="161"/>
        <source>Open Folder</source>
        <translation>開啟資料夾</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="162"/>
        <source>Open the output folder in the file explorer</source>
        <translation>在檔案總管中開啟輸出資料夾</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="174"/>
        <source>Data</source>
        <translation>資料</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="175"/>
        <source>Images</source>
        <translation>影像</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="176"/>
        <source>Animation</source>
        <translation>動畫</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="177"/>
        <source>Preview &amp; Colorbar</source>
        <translation>預覽與色條</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="178"/>
        <source>3D View</source>
        <translation>3D 檢視</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="182"/>
        <source>Numeric results: field-selective NPZ / MAT / CSV tables plus PLY / VTU meshes for external tools.</source>
        <translation>數值結果：可按場變數選擇的 NPZ / MAT / CSV 表格，以及供外部工具使用的 PLY / VTU 網格。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="186"/>
        <source>Rendered per-camera field overlays as PNG images, one per frame, using the Preview &amp; Colorbar style.</source>
        <translation>按相機渲染的場疊加圖 PNG 影像（每幀一張），使用「預覽與色條」樣式。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="190"/>
        <source>GIF / MP4 animations of the field overlay across frames, using the Preview &amp; Colorbar style.</source>
        <translation>場疊加圖跨幀的 GIF / MP4 動畫，使用「預覽與色條」樣式。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="194"/>
        <source>WYSIWYG style source: the colorbar and margins configured here are used by every Images / Animation export.</source>
        <translation>所見即所得的樣式來源：此處設定的色條與邊距將用於所有影像/動畫匯出。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="484"/>
        <source>Export Running</source>
        <translation>匯出進行中</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="485"/>
        <source>An export is still running — cancel it and close?</source>
        <translation>仍有匯出工作正在執行 — 取消並關閉？</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="488"/>
        <source>Yes</source>
        <translation>是</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="489"/>
        <source>No</source>
        <translation>否</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="521"/>
        <source>Folder does not exist: {0}</source>
        <translation>資料夾不存在：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="210"/>
        <source>Close</source>
        <translation>關閉</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="198"/>
        <source>Offscreen renders of the 3D surface as images, a deforming animation or a turntable, from your current 3D view.</source>
        <translation>3D 曲面的離屏渲染，可匯出為影像、變形動畫或環繞動畫，使用您目前的 3D 視角。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="508"/>
        <source>Choose output folder</source>
        <translation>選擇輸出資料夾</translation>
    </message>
</context>
<context>
    <name>ExportTabBase</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="250"/>
        <source>Cancelling…</source>
        <translation>正在取消…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="287"/>
        <source>Export cancelled — {0} file(s) kept</source>
        <translation>匯出已取消 — 已保留 {0} 個檔案</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="289"/>
        <source>(the unfinished animation was deleted)</source>
        <translation>（未完成的動畫已刪除）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="296"/>
        <source>Nothing was written: no data to draw for {0}.</source>
        <translation>未寫入任何檔案：{0} 沒有可繪製的資料。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="299"/>
        <source>Nothing was written — the export produced no files.</source>
        <translation>未寫入任何檔案 — 匯出沒有產生檔案。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="307"/>
        <source>{0} frame(s) had no data to draw ({1})</source>
        <translation>{0} 幀沒有可繪製的資料（{1}）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="313"/>
        <source>no data for {0}</source>
        <translation>{0} 沒有資料</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="317"/>
        <source>the right-camera ROI could not be derived; the tracked area was used</source>
        <translation>無法推算右相機的 ROI；已改用追蹤區域</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="278"/>
        <source>Error: {0}</source>
        <translation>錯誤：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="282"/>
        <source>Wrote {0} file(s)</source>
        <translation>已寫入 {0} 個檔案</translation>
    </message>
</context>
<context>
    <name>ExportTabs</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="625"/>
        <source>Full resolution</source>
        <translation>原始解析度</translation>
    </message>
</context>
<context>
    <name>FieldRow</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="420"/>
        <source>Auto</source>
        <translation>自動</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="421"/>
        <source>Auto range</source>
        <translation>自動範圍</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="436"/>
        <source>Opacity</source>
        <translation>不透明度</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="437"/>
        <source>Field opacity (0 = transparent, 1 = fully opaque)</source>
        <translation>場變數不透明度（0 = 透明，1 = 完全不透明）</translation>
    </message>
</context>
<context>
    <name>FieldSelector3D</name>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="47"/>
        <source>DISPLACEMENT</source>
        <translation>位移</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="69"/>
        <source>U — world-frame displacement along X (left camera&apos;s +X, image right), in mm</source>
        <translation>U — 世界座標系沿 X 的位移（左相機 +X，影像向右），單位 mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="72"/>
        <source>V — world-frame displacement along Y (left camera&apos;s +Y, image down), in mm</source>
        <translation>V — 世界座標系沿 Y 的位移（左相機 +Y，影像向下），單位 mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="75"/>
        <source>W — world-frame displacement along Z (left camera&apos;s optical axis, toward the scene): out-of-plane motion, in mm</source>
        <translation>W — 世界座標系沿 Z 的位移（左相機光軸，指向場景）：離面運動，單位 mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="78"/>
        <source>|D| — displacement magnitude √(U²+V²+W²), in mm</source>
        <translation>|D| — 位移幅值 √(U²+V²+W²)，單位 mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="80"/>
        <location filename="../../gui/widgets/field_selector.py" line="107"/>
        <source>Velocity — per-node speed |D(k) − D(k−1)| × frame rate, in the display unit per second. Depends on the frame rate set in the UNITS section; frame 1 has no predecessor (empty).</source>
        <translation>速度 — 每節點速率 |D(k) − D(k−1)| × 幀率，以每秒顯示單位表示。取決於 UNITS 區域中設定的幀率；第 1 幀沒有前一幀（顯示為空）。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="103"/>
        <source>Run an analysis first — velocity needs results.</source>
        <translation>請先執行分析 — 速度場需要結果。</translation>
    </message>
</context>
<context>
    <name>FrameMasksSection3D</name>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="65"/>
        <source>Per-frame masks</source>
        <translation>逐幀遮罩</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="69"/>
        <source>Optional: one mask image per frame (non-zero = valid), for
specimens whose valid region changes, e.g. a crack or a
boundary that moves. Without them the ROI of frame 1 is used
for every frame.</source>
        <translation>可選：每幀一張遮罩影像（非零 = 有效），用於
有效區域會變化的試樣，例如裂紋或
移動的邊界。不提供時，所有幀都使用
第 1 幀的 ROI。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="83"/>
        <source>Import…</source>
        <translation>匯入…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="84"/>
        <source>Choose the folder holding this camera&apos;s mask images</source>
        <translation>選擇存放該相機遮罩影像的資料夾</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="87"/>
        <source>Clear</source>
        <translation>清除</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="97"/>
        <source>Left</source>
        <translation>左</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="97"/>
        <source>Right</source>
        <translation>右</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="104"/>
        <source>{0}: {1} masks</source>
        <translation>{0}：{1} 張遮罩</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="106"/>
        <source>{0}: none</source>
        <translation>{0}：無</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="114"/>
        <source>Choose the mask folder</source>
        <translation>選擇遮罩資料夾</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="128"/>
        <source>Masks not imported for the {0} camera: {1}</source>
        <translation>{0}相機的遮罩未匯入：{1}</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="142"/>
        <source>{0} camera: {1} per-frame masks from {2}</source>
        <translation>{0}相機：從 {2} 載入 {1} 張逐幀遮罩</translation>
    </message>
</context>
<context>
    <name>FrameNavigator3D</name>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="45"/>
        <source>Previous frame (←)</source>
        <translation>上一幀 (←)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="52"/>
        <location filename="../../gui/widgets/frame_navigator.py" line="160"/>
        <source>Play animation (Space)</source>
        <translation>播放動畫 (Space)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="59"/>
        <source>Next frame (→)</source>
        <translation>下一幀 (→)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="68"/>
        <source>Playback speed (frames per second). Default 2 fps.</source>
        <translation>播放速度（幀/秒）。預設 2 fps。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="153"/>
        <source>Pause animation (Space)</source>
        <translation>暫停動畫 (Space)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="175"/>
        <source>FRAME {0}/{1}</source>
        <translation>幀 {0}/{1}</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="177"/>
        <source>FRAME 0/0</source>
        <translation>幀 0/0</translation>
    </message>
</context>
<context>
    <name>FrameRangeRow</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="656"/>
        <source>All frames</source>
        <translation>所有影格</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="660"/>
        <source>From frame</source>
        <translation>起始影格</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="670"/>
        <source>to</source>
        <translation>至</translation>
    </message>
</context>
<context>
    <name>ImageCanvas3D</name>
    <message>
        <location filename="../../gui/widgets/image_view.py" line="763"/>
        <source>The three points are nearly in a line — spread them around the edge</source>
        <translation>三個點幾乎共線——請沿圓周分散選取</translation>
    </message>
</context>
<context>
    <name>ImagesTab</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="55"/>
        <source>Fields</source>
        <translation>場變數</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="75"/>
        <source>Format</source>
        <translation>格式</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="84"/>
        <source>JPEG quality</source>
        <translation>JPEG 品質</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="91"/>
        <source>Resolution (long edge)</source>
        <translation>解析度（長邊）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="100"/>
        <source>Include colorbar</source>
        <translation>包含色條</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="105"/>
        <source>Background</source>
        <translation>背景</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="119"/>
        <source>Export Images</source>
        <translation>匯出影像</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="130"/>
        <source>Load an image sequence first (open the project in the main window).</source>
        <translation>請先載入影像序列（在主視窗中開啟專案）。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="156"/>
        <source>Choose an output folder first.</source>
        <translation>請先選擇輸出資料夾。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="160"/>
        <source>No fields enabled.</source>
        <translation>未啟用任何場變數。</translation>
    </message>
</context>
<context>
    <name>InitGuessSection3D</name>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="112"/>
        <source>Clear</source>
        <translation>清除</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="74"/>
        <source>Starting Points</source>
        <translation>種子點</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="77"/>
        <source>Click one or more points on the LEFT camera, frame 1 — at least
one per connected ROI region. Each point&apos;s neighborhood is matched
automatically into the right camera (stereo offset) and into
frame 2 (motion seed), then a first-order deformation field is
propagated to every mesh node — no search tuning needed. Best for
wide stereo baselines, large first-frame motion, or discontinuous
fields. If no point is placed, the run falls back to FFT.</source>
        <translation>在左相機第 1 幀上點擊一個或多個點——每個連通的 ROI 區域至少一個。
每個點的鄰域會自動匹配到右相機（立體偏移）以及第 2 幀（運動種子），
隨後將一階變形場傳播到每個網格節點——無需調整搜尋參數。適合寬基線
立體、首幀大位移或不連續場。若未放置種子點，執行時將回退為 FFT。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="94"/>
        <location filename="../../gui/widgets/init_guess_section.py" line="192"/>
        <source>Place points…</source>
        <translation>放置種子點…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="98"/>
        <source>Enter placement mode on the canvas. Left-click the LEFT camera,
frame 1 to ADD a point; right-click removes the nearest; Esc exits.</source>
        <translation>進入畫布放置模式。在左相機第 1 幀上左鍵點擊以新增一個點；
右鍵點擊移除最近的點；按 Esc 離開。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="103"/>
        <source>Auto-place</source>
        <translation>自動放置</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="106"/>
        <source>Place one Starting Point automatically, deep inside the ROI on
the LEFT camera, frame 1. Add more by hand for disconnected
regions or strongly varying motion.</source>
        <translation>在左相機第 1 幀的 ROI 內部深處
自動放置一個種子點。對不連通區域或
運動變化劇烈的情況，請再手動添加。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="113"/>
        <source>Remove all Starting Points</source>
        <translation>移除所有種子點</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="122"/>
        <source>FFT (cross-correlation)</source>
        <translation>FFT（互相關）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="125"/>
        <source>Full-grid FFT cross-correlation seeds every frame&apos;s temporal
match; the search radius is the Temporal Search parameter.
The frame-1 left-right match does not use FFT: without a
Starting Point, probe patches matched along the epipolar lines
centre its search.</source>
        <translation>全網格 FFT 互相關為每一幀的時序匹配提供初值；
搜尋半徑即「時序搜尋」參數。
第一幀的左右匹配不使用 FFT：沒有種子點時，
由沿極線匹配的探測塊決定其搜尋中心。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="135"/>
        <source>Previous frame</source>
        <translation>上一幀</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="138"/>
        <source>Start every frame from the previous frame&apos;s solution — no
cross-correlation at all. Fastest; can silently freeze on large
motion or decorrelation — the validity gate will flag affected
frames.</source>
        <translation>每一幀都從上一幀的解開始——完全不做互相關。
速度最快；在大位移或散斑退相關時可能靜默凍結——
有效性門檻會標記受影響的幀。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="192"/>
        <source>Placing… (click to exit)</source>
        <translation>放置中…（再次點擊離開）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="234"/>
        <source>No point placed: the run finds the stereo offset from probe patches and seeds frame 1 by FFT. Place a point (or Auto-place) for large first-frame motion.</source>
        <translation>未放置種子點：執行時將用探測子區確定立體偏移，並用 FFT 初始化第 1 幀。若第 1 幀運動較大，請放置一個點（或自動放置）。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="241"/>
        <location filename="../../gui/widgets/init_guess_section.py" line="274"/>
        <source>{0} point(s) placed</source>
        <translation>已放置 {0} 個種子點</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="277"/>
        <source>{0} point(s) · {1}/{2} regions ready</source>
        <translation>{0} 個種子點 · {1}/{2} 個區域就緒</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="284"/>
        <source>{0} point(s) · {1}/{2} regions seeded — rest auto-seeded at run</source>
        <translation>{0} 個種子點 · 已布種 {1}/{2} 個區域——其餘將在執行時自動布種</translation>
    </message>
</context>
<context>
    <name>Issues</name>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="220"/>
        <location filename="../../gui/issue_text.py" line="30"/>
        <source>left camera</source>
        <translation>左相機</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="222"/>
        <location filename="../../gui/issue_text.py" line="31"/>
        <source>right camera</source>
        <translation>右相機</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="39"/>
        <source>calibration file not set</source>
        <translation>未設定標定檔</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="42"/>
        <source>left/right sequences not set</source>
        <translation>未設定左/右影像序列</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="45"/>
        <source>need at least 2 frames</source>
        <translation>至少需要 2 幀</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="46"/>
        <source>ROI not set</source>
        <translation>未設定 ROI</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="47"/>
        <source>ROI is empty (xmin&lt;xmax, ymin&lt;ymax required)</source>
        <translation>ROI 為空（需 xmin&lt;xmax 且 ymin&lt;ymax）</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="50"/>
        <source>left and right sequences use the same image files</source>
        <translation>左右序列使用了相同的影像檔案</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="66"/>
        <source>sequence length mismatch: {0} vs {1}</source>
        <translation>序列長度不符：左 {0} 幀，右 {1} 幀</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="70"/>
        <source>calibration file cannot be read: {0}</source>
        <translation>無法讀取標定檔案：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="74"/>
        <source>{0}: image not readable: {1}</source>
        <translation>{0}：無法讀取影像：{1}</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="78"/>
        <source>{0}: frame sizes differ ({1} vs {2})</source>
        <translation>{0}：幀尺寸不一致（{1} 與 {2}）</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="82"/>
        <source>ROI mask is {0} but the images are {1}: redraw or import it again</source>
        <translation>ROI 遮罩為 {0}，而影像為 {1}：請重新繪製或重新匯入</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="88"/>
        <source>{0}: the calibration was made for {1} images, but the images are {2}. Use the calibration of this setup (binned or cropped images need their own calibration).</source>
        <translation>{0}：標定是針對 {1} 的影像做的，但這些影像為 {2}。請使用本套裝置的標定（像素合併或裁切過的影像需要各自的標定）。</translation>
    </message>
</context>
<context>
    <name>LeftSidebar3D</name>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="83"/>
        <source>IMAGES</source>
        <translation>影像</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="90"/>
        <source>Drop LEFT camera
folder or click</source>
        <translation>拖入左相機資料夾
或點擊選擇</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="91"/>
        <source>Drop RIGHT camera
folder or click</source>
        <translation>拖入右相機資料夾
或點擊選擇</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="96"/>
        <source>Natural Sort (1, 2, …, 10)</source>
        <translation>自然排序 (1, 2, …, 10)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="99"/>
        <source>Sort file names numerically (img2 before img10). Default on; turn off for strict alphabetical order. Applies to the next folder load.</source>
        <translation>按數字大小排序檔名（img2 在 img10 之前）。預設開啟；關閉則使用嚴格字母序。對下一次載入的資料夾生效。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="117"/>
        <location filename="../../gui/panels/left_sidebar.py" line="716"/>
        <source>No images loaded</source>
        <translation>尚未載入影像</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="143"/>
        <source>CALIBRATION</source>
        <translation>標定</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="147"/>
        <source>WORKFLOW TYPE</source>
        <translation>工作流類型</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="154"/>
        <source>INITIAL GUESS</source>
        <translation>初始猜測</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="158"/>
        <source>REGION OF INTEREST</source>
        <translation>感興趣區域</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="162"/>
        <source>PARAMETERS</source>
        <translation>參數</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="166"/>
        <source>ADVANCED</source>
        <translation>高級</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="232"/>
        <source>Incremental: each frame is compared to the previous reference frame.
Suitable for large accumulated deformation, required for large rotations.

Accumulative: every frame is compared to frame 1.
Accurate for small, monotonic deformation only.</source>
        <translation>增量式：每幀與前一個參考幀比較。
適用於大量累積變形，大旋轉場景必須使用。

累積式：每幀都與第 1 幀比較。
僅適用於小的、單調的變形。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="250"/>
        <source>Local DIC</source>
        <translation>Local DIC</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="252"/>
        <source>Local DIC: Independent subset matching (IC-GN). Fast,
preserves sharp local features. Best for small
deformations or high-quality images.

AL-DIC: Augmented Lagrangian with global FEM
regularization. Enforces displacement compatibility
between subsets. Best for large deformations, noisy
images, or when strain accuracy matters.</source>
        <translation>Local DIC：獨立子集匹配（IC-GN）。速度快，
保留局部銳利特徵。適合小變形
或高質量影像。

AL-DIC：全局 FEM 正則化的增廣拉格朗日方法。
強制子集間的位移相容性。適合大變形、
噪聲影像，或對應變精度要求高的場景。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="262"/>
        <source>Solver</source>
        <translation>求解器</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="336"/>
        <location filename="../../gui/panels/left_sidebar.py" line="360"/>
        <source>bbox: not set</source>
        <translation>包圍盒：未設定</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="363"/>
        <source>bbox: {0}–{1}, {2}–{3} px</source>
        <translation>包圍盒：{0}–{1}，{2}–{3} 像素</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="383"/>
        <source>IC-GN subset window size in pixels (odd number). Default 33.
Larger = more robust on sparse speckle, smoother fields;
smaller = finer spatial detail but noisier. The subset must
span several speckles.</source>
        <translation>IC-GN 子集視窗尺寸（像素，奇數）。預設 33。
更大 = 對稀疏散斑更穩健、場更平滑；更小 = 空間細節更精細但雜訊更大。
子集必須涵蓋若干散斑。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="227"/>
        <source>Accumulative</source>
        <translation>累積式</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="228"/>
        <source>Incremental</source>
        <translation>增量式</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="239"/>
        <source>Tracking Mode</source>
        <translation>追蹤模式</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="318"/>
        <source>Draw on the LEFT camera, frame 1 — all later frames and the right camera follow from it.</source>
        <translation>在左相機第 1 幀上繪製——所有後續幀與右相機都由它推算。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="389"/>
        <source>Subset Size</source>
        <translation>子集尺寸</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="397"/>
        <source>Node spacing in pixels (power of 2). Default 16. Smaller =
denser measurement grid and longer runs; larger = faster but
coarser fields. Typically ¼–½ of the Subset Size.</source>
        <translation>節點間距（像素，2 的冪）。預設 16。更小 = 測量網格更密、執行更久；
更大 = 更快但場更粗糙。通常取子集尺寸的 1/4 到 1/2。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="402"/>
        <source>Subset Step</source>
        <translation>子集步長</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="408"/>
        <source>Stereo Search</source>
        <translation>立體搜尋</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="417"/>
        <source>off</source>
        <translation>關閉</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="427"/>
        <source>Epipolar Band</source>
        <translation>極線帶</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="440"/>
        <source>Temporal Search</source>
        <translation>時序搜尋</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="446"/>
        <source>Mesh refinement</source>
        <translation>網格加密</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="453"/>
        <source>Refine at mask boundaries (holes)</source>
        <translation>在遮罩邊界（孔洞）處加密</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="456"/>
        <source>Quadtree-subdivide mesh elements crossing interior mask
holes so the mesh hugs the hole edges. Default off (uniform
grid); enable when the ROI mask has cut-outs whose rims you
care about.</source>
        <translation>對穿過掩膜內部孔洞的網格單元做四叉樹細分，使網格貼合孔洞邊緣。
預設關閉（均勻網格）；當 ROI 掩膜有需要關注邊緣的挖空時可啟用。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="463"/>
        <source>Refine at ROI edges</source>
        <translation>在 ROI 邊緣處加密</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="466"/>
        <source>Quadtree-subdivide mesh elements along the outer ROI
boundary. Default off; enable for curved / irregular ROI
outlines where the uniform grid staircases.</source>
        <translation>沿 ROI 外邊界對網格單元做四叉樹細分。
預設關閉；ROI 輪廓彎曲/不規則、均勻網格出現鋸齒時可啟用。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="478"/>
        <source>How aggressively refined elements shrink: the minimum element
is step / 2^level. Default 1 (light); 3 is heavy — finer
boundary detail but many more nodes and a slower run.</source>
        <translation>控制加密單元縮小的程度：最小單元為 step / 2^level。
預設 1（輕度）；3 為重度 — 邊界細節更精細，但節點大幅增加、執行更慢。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="483"/>
        <source>Refinement Level</source>
        <translation>加密級別</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="610"/>
        <source>Half-width (pixels) of the temporal FFT integer search that seeds
each per-frame match. Set comfortably larger than the expected
inter-frame motion; with Auto-expand on (default) the engine can
still grow the search past this on a boundary-clipped peak.</source>
        <translation>時序 FFT 整數搜尋的半寬（像素），用於為每一幀的匹配提供初始值。
請設定為明顯大於預期的幀間運動；當「自動擴大」開啟（預設）時，
峰值觸及搜尋邊界時引擎仍可將搜尋範圍擴大到超過此值。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="626"/>
        <source>Current images: the engine starts the FFT search clamped to
{0} px (max(10, min(H, W) / 4 - subset)); Auto-expand can grow
it to {1} px (max(32, min(H, W) / 2)) on clipped peaks.</source>
        <translation>目前影像：引擎在執行開始時會將 FFT 搜尋限制為 {0} px
（max(10, min(H, W) / 4 - 子區)）；當峰值被截斷時，「自動擴大」
可將其增大到 {1} px（max(32, min(H, W) / 2)）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="622"/>
        <source>Current images: values above {0} px cannot widen the search
(the window is clamped at the image borders).</source>
        <translation>目前影像：超過 {0} px 的取值無法再擴大搜尋
（搜尋視窗在影像邊界處被裁剪）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="268"/>
        <source>Extra filters (correlation, outliers)</source>
        <translation>額外過濾（相關性、離群點）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="271"/>
        <source>Post-run filters: drop points whose correlation (ZNSSD),
reprojection error or 3D-outlier distance is too poor.
Default off (keep every tracked point); enable for noisy
data when a few bad points pollute the fields. The log
reports how many points each filter removed.</source>
        <translation>執行後過濾：剔除相關性（ZNSSD）、重投影誤差
或三維離群距離過差的點。
預設關閉（保留所有追蹤點）；資料雜訊大、少數壞點
汙染場時可開啟。日誌會報告
每個過濾器剔除的點數。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="420"/>
        <source>Epipolar band: the left-to-right match is searched only within
this many pixels of the line the calibration predicts for each
node, over the Stereo Search distance along it, so a look-alike
off the line cannot be picked. Default 15 px; never narrower
than the Epipolar limit; 0 searches a square window instead.</source>
        <translation>極線帶：左右匹配只在校正為每個節點預測的極線
兩側這麼多像素以內搜尋，沿極線方向的範圍為
立體搜尋距離，因此極線外的相似紋理不會被誤選。
預設 15 px；不會窄於極線限制；為 0 時改用
正方形視窗搜尋。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="604"/>
        <source>How far (pixels) the left-to-right stereo match searches around
each node&apos;s expected position: along the epipolar line, or in a
square window when the Epipolar Band is off. Set it larger than
the error expected in that position.</source>
        <translation>左右立體匹配在每個節點的預期位置周圍搜尋的
距離（像素）：沿極線方向搜尋；極線帶關閉時
在正方形視窗內搜尋。應大於該預期位置可能的誤差。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="648"/>
        <source>Inactive with the current Initial Guess / Tracking Mode: with
Previous frame in Accumulative mode every frame starts from the
previous result and no FFT runs, so this control has no effect.</source>
        <translation>在目前的初值 / 追蹤模式下不起作用：累積式模式下選擇上一幀時，
每一幀都從上一幀的結果開始，不執行 FFT，
因此此設定沒有作用。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="663"/>
        <source>No images found in {0}</source>
        <translation>在 {0} 中未找到影像</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="671"/>
        <source>left camera</source>
        <translation>左相機</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="671"/>
        <source>right camera</source>
        <translation>右相機</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="674"/>
        <source>This folder holds both cameras ({0}): using its {1} images for the {2}</source>
        <translation>該資料夾包含兩個相機的影像（{0}）：將其中 {1} 張用於{2}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="685"/>
        <source>{0}: {1} images from {2}</source>
        <translation>{0}：從 {2} 載入 {1} 張影像</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="721"/>
        <source>Paired: {0} frames per camera</source>
        <translation>已配對：每相機 {0} 幀</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="727"/>
        <source>Mismatch: {0} left vs {1} right</source>
        <translation>數量不符：左 {0} 幀，右 {1} 幀</translation>
    </message>
</context>
<context>
    <name>MainMenuMixin</name>
    <message>
        <location filename="../../gui/main_menu.py" line="58"/>
        <source>&amp;File</source>
        <translation>檔案(&amp;F)</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="60"/>
        <source>New Project</source>
        <translation>新建專案</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="66"/>
        <source>Open Project…</source>
        <translation>開啟專案…</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="73"/>
        <source>Recent Projects</source>
        <translation>最近的專案</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="79"/>
        <source>Save Project</source>
        <translation>儲存專案</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="84"/>
        <source>Save Project As…</source>
        <translation>另存專案為…</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="94"/>
        <source>Associate .aldic3d files with pyALDIC-3D…</source>
        <translation>將 .aldic3d 檔案關聯到 pyALDIC-3D…</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="97"/>
        <source>Register .aldic3d so double-clicking a project file opens pyALDIC-3D (current user only, no admin rights needed).</source>
        <translation>註冊 .aldic3d 關聯後，雙擊專案檔案即可在 pyALDIC-3D 中開啟（僅目前使用者，無需管理員權限）。</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="105"/>
        <source>Quit</source>
        <translation>離開</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="113"/>
        <source>&amp;Help</source>
        <translation>說明(&amp;H)</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="114"/>
        <source>User Guide</source>
        <translation>使用手冊</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="118"/>
        <source>Keyboard Shortcuts</source>
        <translation>鍵盤快速鍵</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="121"/>
        <source>About pyALDIC-3D</source>
        <translation>關於 pyALDIC-3D</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="132"/>
        <source>&amp;Settings</source>
        <translation>設定(&amp;S)</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="133"/>
        <location filename="../../gui/main_menu.py" line="180"/>
        <source>Language</source>
        <translation>語言</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="157"/>
        <location filename="../../gui/main_menu.py" line="163"/>
        <source>File Association</source>
        <translation>檔案關聯</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="158"/>
        <source>Could not register the .aldic3d association: {0}</source>
        <translation>無法註冊 .aldic3d 關聯：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="165"/>
        <source>Done — double-clicking a .aldic3d file now opens it in pyALDIC-3D (registered for the current user).</source>
        <translation>完成 — 現在雙擊 .aldic3d 檔案即可在 pyALDIC-3D 中開啟（已為目前使用者註冊）。</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="174"/>
        <source>The interface language changes to {0} after pyALDIC-3D restarts.</source>
        <translation>重新啟動 pyALDIC-3D 後，介面語言將切換為 {0}。</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="188"/>
        <source>Could not open a web browser. The user guide is at {0}</source>
        <translation>無法開啟網頁瀏覽器。使用手冊位於 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="214"/>
        <source>(not reachable)</source>
        <translation>（無法存取）</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="220"/>
        <source>No recent projects</source>
        <translation>尚無最近專案</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="224"/>
        <source>Clear list</source>
        <translation>清空清單</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="232"/>
        <source>The project file is not reachable right now: {0}</source>
        <translation>暫時無法存取專案檔案：{0}</translation>
    </message>
</context>
<context>
    <name>MainWindow3D</name>
    <message>
        <location filename="../../gui/main_window.py" line="144"/>
        <source>pyALDIC-3D ready</source>
        <translation>pyALDIC-3D 已就緒</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="185"/>
        <source>Run an analysis first — there are no results to post-process</source>
        <translation>請先執行分析——目前沒有可後處理的結果</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="217"/>
        <source>Strain window available — open it from the sidebar</source>
        <translation>應變視窗已就緒 — 可從側邊欄開啟</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="279"/>
        <location filename="../../gui/main_window.py" line="297"/>
        <source>Analysis Running</source>
        <translation>分析執行中</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="280"/>
        <source>An analysis is running — cancel it and quit?</source>
        <translation>有分析正在執行——取消並結束？</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="285"/>
        <location filename="../../gui/main_window.py" line="301"/>
        <location filename="../../gui/main_window.py" line="685"/>
        <source>Yes</source>
        <translation>是</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="286"/>
        <location filename="../../gui/main_window.py" line="302"/>
        <location filename="../../gui/main_window.py" line="686"/>
        <source>No</source>
        <translation>否</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="298"/>
        <source>An analysis is running — cancel it and switch projects?</source>
        <translation>分析正在執行——要取消它並切換專案嗎？</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="332"/>
        <source>Unsaved Changes</source>
        <translation>未儲存的變更</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="333"/>
        <source>The project has unsaved changes. Save them before continuing?</source>
        <translation>專案有未儲存的變更。是否在繼續前儲存？</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="340"/>
        <source>Save</source>
        <translation>儲存</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="341"/>
        <source>Discard</source>
        <translation>捨棄</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="342"/>
        <location filename="../../gui/main_window.py" line="601"/>
        <location filename="../../gui/main_window.py" line="687"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="363"/>
        <source>Switched to left camera, frame 1 for ROI editing</source>
        <translation>已切換到左相機第 1 幀以編輯 ROI</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="368"/>
        <source>Load images first, then draw the region of interest</source>
        <translation>請先載入影像，再繪製感興趣區域</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="381"/>
        <source>Load images first, then place a starting point</source>
        <translation>請先載入影像，再放置種子點</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="399"/>
        <source>Starting points are already placed; clear them to auto-place</source>
        <translation>已放置種子點；如需自動放置，請先清除</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="405"/>
        <source>Draw the ROI first: the point is placed inside it</source>
        <translation>請先繪製 ROI：該點會放在 ROI 內部</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="412"/>
        <source>Starting point placed automatically at ({0:.0f}, {1:.0f})</source>
        <translation>已自動放置種子點於 ({0:.0f}, {1:.0f})</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="420"/>
        <source>Load images first, then use the brush</source>
        <translation>請先載入影像，再使用畫筆</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="507"/>
        <source>Loading project…</source>
        <translation>正在載入專案…</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="509"/>
        <source>Could not open the project: {0}</source>
        <translation>無法開啟專案：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="512"/>
        <source>Could not open the project:
{0}

{1}</source>
        <translation>無法開啟專案：
{0}

{1}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="524"/>
        <source>Opened {0}</source>
        <translation>已開啟 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="547"/>
        <source>Open cancelled: {0}</source>
        <translation>已取消開啟：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="554"/>
        <source>Camera {0}: {1} image(s) not found (was {2}). Results stay viewable and exportable; running again needs the images.</source>
        <translation>相機 {0}：找不到 {1} 張影像（原位置 {2}）。結果仍可檢視和匯出；重新執行需要這些影像。</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="561"/>
        <source>Relocated {0} camera-{1} images: {2} -&gt; {3}</source>
        <translation>已重新定位相機 {1} 的 {0} 張影像：{2} -&gt; {3}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="568"/>
        <source>Calibration file found at {0}</source>
        <translation>已在 {0} 找到標定檔案</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="575"/>
        <source>The calibration file was not found; using the copy saved in the project: {0}</source>
        <translation>未找到標定檔案；改用專案中儲存的副本：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="579"/>
        <source>The rigid motion was not removed (the results are shown as measured): {0}</source>
        <translation>未去除剛體運動（結果按量測值顯示）：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="591"/>
        <source>Images Not Found</source>
        <translation>找不到影像</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="594"/>
        <source>Some of this project&apos;s images cannot be found. Open it anyway? Results stay viewable and exportable; running again needs the images.</source>
        <translation>找不到本專案的部分影像。仍要開啟嗎？結果仍可檢視和匯出；重新執行需要這些影像。</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="600"/>
        <source>Open anyway</source>
        <translation>仍然開啟</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="609"/>
        <location filename="../../gui/main_window.py" line="619"/>
        <source>Locate Images</source>
        <translation>定位影像</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="611"/>
        <source>The selected folder does not contain this project&apos;s camera {0} frames. Pick the folder holding the original image files, or cancel to abort opening.</source>
        <translation>所選資料夾中不包含本專案相機 {0} 的影像幀。請選擇存放原始影像檔案的資料夾，或取消以中止開啟。</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="621"/>
        <source>The image folder saved with this project was not found:
{0}

Select the folder that now contains the camera {1} frames (file names must match).</source>
        <translation>隨專案儲存的影像資料夾未找到：
{0}

請選擇目前存放相機 {1} 影像幀的資料夾（檔案名稱必須一致）。</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="628"/>
        <source>Locate images for camera {0}</source>
        <translation>定位相機 {0} 的影像</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="670"/>
        <source>Include Results?</source>
        <translation>包含結果？</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="671"/>
        <source>Include the analysis results in this project file?</source>
        <translation>在此專案檔案中包含分析結果嗎？</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="674"/>
        <source>Including results (about {0} uncompressed) lets you reopen the project without recomputing. Choose No to save a small configuration-only file for sharing.</source>
        <translation>包含結果（未壓縮約 {0}）可在重新開啟專案時無需重新計算。選擇「否」則儲存一個便於分享的小型純設定檔。</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="712"/>
        <source>unknown size</source>
        <translation>未知大小</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="722"/>
        <source>Saving project…</source>
        <translation>正在儲存專案…</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="726"/>
        <source>Could not save the project: {0}</source>
        <translation>無法儲存專案：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="730"/>
        <source>Could not save the project:
{0}

{1}

The previous version of the file, if any, is unchanged.</source>
        <translation>無法儲存專案：
{0}

{1}

該檔案的舊版本（如有）保持不變。</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="738"/>
        <source>Saved {0}</source>
        <translation>已儲存 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="437"/>
        <source>Untitled</source>
        <translation>未命名</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="438"/>
        <source>{0}[*] — pyALDIC-3D</source>
        <translation>{0}[*] — pyALDIC-3D</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="483"/>
        <source>New project</source>
        <translation>新建專案</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="492"/>
        <location filename="../../gui/main_window.py" line="511"/>
        <source>Open Project</source>
        <translation>開啟專案</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="494"/>
        <location filename="../../gui/main_window.py" line="656"/>
        <source>pyALDIC-3D project (*.aldic3d)</source>
        <translation>pyALDIC-3D 專案 (*.aldic3d)</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="654"/>
        <location filename="../../gui/main_window.py" line="728"/>
        <source>Save Project</source>
        <translation>儲存專案</translation>
    </message>
</context>
<context>
    <name>ManualParamsDialog</name>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="53"/>
        <source>Manual Camera Parameters</source>
        <translation>手動輸入相機參數</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="61"/>
        <source>Left camera (world frame)</source>
        <translation>左相機（世界座標系）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="62"/>
        <source>Right camera</source>
        <translation>右相機</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="67"/>
        <source>Stereo extrinsics  (X_R = R · X_L + T)</source>
        <translation>立體外參（X_R = R · X_L + T）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="71"/>
        <source>{0} (deg)</source>
        <translation>{0}（度）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="78"/>
        <source>{0} (mm)</source>
        <translation>{0}（mm）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="87"/>
        <source>Euler composition R = Rz·Ry·Rx in degrees (MatchID/OpenCorr convention); distortion order k1, k2, p1, p2, k3 (OpenCV).</source>
        <translation>尤拉角組合 R = Rz·Ry·Rx（度，MatchID/OpenCorr 約定）；畸變係數順序 k1, k2, p1, p2, k3（OpenCV）。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="101"/>
        <source>Save as YAML…</source>
        <translation>另存為 YAML…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="106"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="142"/>
        <source>Baseline |T| = {0:.2f} mm</source>
        <translation>基線 |T| = {0:.2f} mm</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="147"/>
        <source>Baseline is zero — enter the translation T first.</source>
        <translation>基線為零——請先輸入平移向量 T。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="154"/>
        <source>Save calibration as</source>
        <translation>校正另存為</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="156"/>
        <source>OpenCV YAML (*.yml *.yaml *.xml)</source>
        <translation>OpenCV YAML (*.yml *.yaml *.xml)</translation>
    </message>
</context>
<context>
    <name>MeshAppearanceControls</name>
    <message>
        <location filename="../../gui/widgets/mesh_appearance.py" line="39"/>
        <source>Mesh:</source>
        <translation>網格：</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/mesh_appearance.py" line="40"/>
        <source>Line color and width of the mesh overlay (Show Grid)</source>
        <translation>網格疊加線的顏色和線寬（顯示網格）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/mesh_appearance.py" line="45"/>
        <source>Mesh overlay line color — click to choose</source>
        <translation>網格疊加線顏色 — 點擊選擇</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/mesh_appearance.py" line="53"/>
        <source>Mesh overlay line width (screen pixels)</source>
        <translation>網格疊加線寬（螢幕像素）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/mesh_appearance.py" line="79"/>
        <source>Choose mesh line color</source>
        <translation>選擇網格線顏色</translation>
    </message>
</context>
<context>
    <name>NextStepHint</name>
    <message>
        <location filename="../../gui/widgets/next_step_hint.py" line="50"/>
        <source>Load the left and right camera folders</source>
        <translation>載入左右相機資料夾</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/next_step_hint.py" line="55"/>
        <source>Calibrate from images or import a calibration</source>
        <translation>從影像標定或匯入標定</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/next_step_hint.py" line="60"/>
        <source>Draw the ROI on the left camera, frame 1</source>
        <translation>在左相機第 1 幀上繪製 ROI</translation>
    </message>
</context>
<context>
    <name>PairActionsMixin</name>
    <message>
        <location filename="../../gui/panels/pair_actions.py" line="58"/>
        <source>Removed {0} image pair(s)</source>
        <translation>已移除 {0} 個影像對</translation>
    </message>
    <message>
        <location filename="../../gui/panels/pair_actions.py" line="69"/>
        <source>Remove Image Pairs</source>
        <translation>移除影像對</translation>
    </message>
    <message>
        <location filename="../../gui/panels/pair_actions.py" line="72"/>
        <source>Removing {0} pair(s) changes the sequence — the current results will be discarded. Continue?</source>
        <translation>移除 {0} 個影像對將改變序列 — 目前結果將被捨棄。是否繼續？</translation>
    </message>
    <message>
        <location filename="../../gui/panels/pair_actions.py" line="78"/>
        <source>Yes</source>
        <translation>是</translation>
    </message>
    <message>
        <location filename="../../gui/panels/pair_actions.py" line="79"/>
        <source>No</source>
        <translation>否</translation>
    </message>
    <message>
        <location filename="../../gui/panels/pair_actions.py" line="94"/>
        <source>Folder does not exist: {0}</source>
        <translation>資料夾不存在：{0}</translation>
    </message>
</context>
<context>
    <name>PairBars</name>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="138"/>
        <source>no solve yet</source>
        <translation>尚未求解</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="160"/>
        <source>worst-camera RMS per pair; dashed = reject threshold</source>
        <translation>每對影像的最差相機 RMS；虛線 = 剔除閾值</translation>
    </message>
</context>
<context>
    <name>PairListWidget</name>
    <message>
        <location filename="../../gui/widgets/pair_list.py" line="25"/>
        <source>Left</source>
        <translation>左</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/pair_list.py" line="25"/>
        <source>Right</source>
        <translation>右</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/pair_list.py" line="70"/>
        <source>Remove {0} selected pair(s)</source>
        <translation>移除選取的 {0} 個影像對</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/pair_list.py" line="73"/>
        <source>Reveal in Explorer</source>
        <translation>在檔案總管中顯示</translation>
    </message>
</context>
<context>
    <name>PreviewTab</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="120"/>
        <source>Open this tab to render a preview.</source>
        <translation>開啟此分頁以算繪預覽。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="128"/>
        <source>Field</source>
        <translation>場變數</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="135"/>
        <source>Frame</source>
        <translation>影格</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="144"/>
        <source>Camera</source>
        <translation>相機</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="148"/>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="226"/>
        <source>Left</source>
        <translation>左</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="149"/>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="225"/>
        <source>Right</source>
        <translation>右</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="180"/>
        <source>FIELD APPEARANCE</source>
        <translation>欄位外觀</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="185"/>
        <source>Colormap</source>
        <translation>色彩對映</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="187"/>
        <source>Auto</source>
        <translation>自動</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="188"/>
        <source>Auto range</source>
        <translation>自動範圍</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="191"/>
        <source>Range</source>
        <translation>範圍</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="197"/>
        <source>Min</source>
        <translation>最小</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="198"/>
        <source>Max</source>
        <translation>最大</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="205"/>
        <source>Opacity</source>
        <translation>不透明度</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="207"/>
        <source>Apply to all fields</source>
        <translation>套用到所有欄位</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="210"/>
        <source>Apply this field&apos;s colormap, opacity and auto-range to every enabled field (each field keeps its own min/max).</source>
        <translation>將該欄位的 colormap、不透明度和自動範圍套用到所有已啟用欄位（每個欄位保留各自的 min/max）。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="220"/>
        <source>COLORBAR STYLE</source>
        <translation>色條樣式</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="227"/>
        <source>Top</source>
        <translation>上</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="228"/>
        <source>Bottom</source>
        <translation>下</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="232"/>
        <source>Position</source>
        <translation>位置</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="238"/>
        <source>Font size</source>
        <translation>字級</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="244"/>
        <source>Font family</source>
        <translation>字型</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="252"/>
        <source>Bar thickness</source>
        <translation>色條粗細</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="255"/>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="274"/>
        <source>Black</source>
        <translation>黑色</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="255"/>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="274"/>
        <source>White</source>
        <translation>白色</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="258"/>
        <source>Background</source>
        <translation>背景</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="266"/>
        <source>Add a blank border around the exported content, as a fraction of the long edge (0 = none).</source>
        <translation>在匯出內容外圍加一圈空白邊框，寬度為長邊的比例（0 = 無）。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="271"/>
        <source>Margin</source>
        <translation>邊距</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="277"/>
        <source>Margin color</source>
        <translation>邊距顏色</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="279"/>
        <source>Refresh preview</source>
        <translation>重新整理預覽</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="531"/>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="545"/>
        <source>Preview failed: </source>
        <translation>預覽失敗：</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="430"/>
        <source>Enable a field on the Images tab to preview.</source>
        <translation>在 Images 頁啟用一個欄位以進行預覽。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="549"/>
        <source>No data for this field/frame.</source>
        <translation>該欄位/影格沒有資料。</translation>
    </message>
</context>
<context>
    <name>Progress</name>
    <message>
        <location filename="../../gui/progress_text.py" line="30"/>
        <source>Preparing: checking the images and building the mesh</source>
        <translation>準備：檢查影像並建立網格</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="33"/>
        <source>Preparing: initial guess for the left camera</source>
        <translation>準備：左相機初值</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="36"/>
        <source>Preparing: mesh and initial guess for the right camera</source>
        <translation>準備：右相機網格與初值</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="39"/>
        <source>Preparing: estimating the stereo offset</source>
        <translation>準備：估計立體偏移</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="42"/>
        <location filename="../../gui/progress_text.py" line="53"/>
        <source>tracking complete</source>
        <translation>追蹤完成</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="43"/>
        <source>normalizing images</source>
        <translation>影像正規化</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="46"/>
        <location filename="../../gui/progress_text.py" line="49"/>
        <source>composing displacements</source>
        <translation>合成位移</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="52"/>
        <source>assembling results</source>
        <translation>彙整結果</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="62"/>
        <source>Left camera</source>
        <translation>左相機</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="64"/>
        <source>Right camera</source>
        <translation>右相機</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="66"/>
        <source>{0}: {1}</source>
        <translation>{0}：{1}</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="74"/>
        <source>tracking frame {0} of {1}</source>
        <translation>追蹤第 {0}/{1} 幀</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="80"/>
        <source>verifying frame {0} of {1} (keeping the frames tracked before the stop)</source>
        <translation>校驗第 {0}/{1} 幀（保留停止前已追蹤的幀）</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="85"/>
        <source>verifying frame {0} of {1}</source>
        <translation>校驗第 {0}/{1} 幀</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="89"/>
        <source>assembling frame {0} of {1}</source>
        <translation>彙整第 {0}/{1} 幀</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="94"/>
        <source>strain: frame {0} of {1}</source>
        <translation>應變：第 {0}/{1} 幀</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="99"/>
        <source>Preparing: matching the two cameras at {0} nodes</source>
        <translation>準備：在 {0} 個節點上匹配兩個相機</translation>
    </message>
</context>
<context>
    <name>ProgressRow</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="156"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="173"/>
        <source>Exporting…</source>
        <translation>正在匯出…</translation>
    </message>
</context>
<context>
    <name>QCoreApplication.self</name>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="225"/>
        <source>{0}: the board images are not all the same size ({1} is {2}, {3} is {4}). Use images of one size for each camera.</source>
        <translation>{0}：校正板影像的尺寸不一致（{1} 為 {2}，{3} 為 {4}）。每個相機請使用同一尺寸的影像。</translation>
    </message>
</context>
<context>
    <name>ROIToolbar</name>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="75"/>
        <source>+ Add</source>
        <translation>+ 添加</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="77"/>
        <source>Add region to the Region of Interest (Polygon / Rectangle / Circle)</source>
        <translation>向感興趣區域添加形狀（多邊形 / 矩形 / 圓形）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="81"/>
        <source>Cut</source>
        <translation>裁剪</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="83"/>
        <source>Cut region from the Region of Interest (Polygon / Rectangle / Circle)</source>
        <translation>從感興趣區域裁剪形狀（多邊形 / 矩形 / 圓形）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="87"/>
        <source>+ Refine</source>
        <translation>+ 加密</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="90"/>
        <source>Paint extra mesh-refinement zones with a brush
(on the LEFT camera, frame 1 — the reference mesh geometry)</source>
        <translation>用畫筆繪製額外的網格加密區域
（在左相機第 1 幀上 — 參考網格幾何）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="110"/>
        <source>Import</source>
        <translation>匯入</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="111"/>
        <source>Import mask from image file</source>
        <translation>從影像檔案匯入掩模</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="120"/>
        <source>Save</source>
        <translation>儲存</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="121"/>
        <source>Save current mask to PNG file</source>
        <translation>將當前掩模儲存為 PNG 檔案</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="126"/>
        <source>Invert</source>
        <translation>反選</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="127"/>
        <source>Invert the Region of Interest mask</source>
        <translation>反轉感興趣區域掩模</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="132"/>
        <source>Clear</source>
        <translation>清除</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="133"/>
        <source>Clear all Region of Interest masks</source>
        <translation>清除所有感興趣區域掩模</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="159"/>
        <source>Polygon</source>
        <translation>多邊形</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="163"/>
        <source>Rectangle</source>
        <translation>矩形</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="167"/>
        <source>Circle</source>
        <translation>圓形</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="171"/>
        <source>Circle (3-point)</source>
        <translation>圓（三點）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="185"/>
        <source>Radius</source>
        <translation>半徑</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="202"/>
        <source>Paint</source>
        <translation>繪製</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="206"/>
        <source>Erase</source>
        <translation>擦除</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="215"/>
        <source>Clear Brush</source>
        <translation>清除畫筆</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="247"/>
        <source>Import Mask Image</source>
        <translation>匯入掩模影像</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="249"/>
        <source>Images (*.png *.bmp *.tif *.tiff *.jpg *.jpeg);;All Files (*)</source>
        <translation>影像 (*.png *.bmp *.tif *.tiff *.jpg *.jpeg);;所有檔案 (*)</translation>
    </message>
</context>
<context>
    <name>RefUpdateSection3D</name>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="55"/>
        <source>Reference Update</source>
        <translation>參考幀更新</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="60"/>
        <source>Every Frame</source>
        <translation>每幀</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="61"/>
        <source>Every N Frames</source>
        <translation>每 N 幀</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="62"/>
        <source>Custom Frames</source>
        <translation>自定義幀</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="65"/>
        <source>How often the incremental reference frame advances.
Every Frame (default): frame k matches against k−1 — tracks
large accumulated deformation, but drift can accumulate.
Every N Frames: the reference advances only every N frames —
less drift, needs correlation to survive N frames of motion.
Custom Frames: reference updates exactly at the listed frames.</source>
        <translation>增量模式下參考幀推進的頻率。
每幀（預設）：第 k 幀與第 k−1 幀匹配 — 可追蹤大量累積變形，
但漂移會累積。
每 N 幀：參考幀每 N 幀才推進一次 — 漂移更小，但相關性需要
經受 N 幀的運動。
自定義幀：參考幀僅在列出的幀處更新。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="78"/>
        <source>Update every</source>
        <translation>更新間隔</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="85"/>
        <source> frames</source>
        <translation> 幀</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="87"/>
        <source>Reference-update interval N: frames k use the last reference at i·N &lt; k</source>
        <translation>參考幀更新間隔 N：第 k 幀使用 i·N &lt; k 的最近參考幀</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="93"/>
        <source>e.g. 5, 10, 20 (0-based frame indices)</source>
        <translation>例如 5, 10, 20（從 0 開始的幀索引）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="96"/>
        <source>Comma-separated 0-based frame indices that become reference
frames (frame 0 always is one). The last frame cannot be a
reference.</source>
        <translation>以逗號分隔的從 0 開始的幀索引，這些幀將成為參考幀
（第 0 幀始終是參考幀）。最後一幀不能作為參考幀。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="141"/>
        <source>Enter comma-separated 0-based frame numbers, e.g. 5, 10, 20</source>
        <translation>請輸入以逗號分隔、從 0 開始的幀編號，例如 5, 10, 20</translation>
    </message>
</context>
<context>
    <name>RightSidebar3D</name>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="99"/>
        <source>Run 3D Analysis</source>
        <translation>執行 3D 分析</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="105"/>
        <location filename="../../gui/panels/right_sidebar.py" line="457"/>
        <source>Run the full stereo correspondence + triangulation pipeline on the loaded image pairs (F5).</source>
        <translation>對已載入的影像對執行完整的立體對應 + 三角化流程（F5）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="112"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="127"/>
        <source>Export Results</source>
        <translation>匯出結果</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="135"/>
        <source>Open Strain Window</source>
        <translation>開啟應變窗口</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="148"/>
        <source>Parameters changed since this result — re-run to update</source>
        <translation>參數在此結果之後已變更 — 重新執行以更新</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="156"/>
        <source>PROGRESS</source>
        <translation>進度</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="163"/>
        <location filename="../../gui/panels/right_sidebar.py" line="639"/>
        <source>Ready</source>
        <translation>就緒</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="168"/>
        <source>ELAPSED  --:--</source>
        <translation>已用  --:--</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="171"/>
        <source>REMAINING  --:--</source>
        <translation>剩餘  --:--</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="177"/>
        <source>FIELD</source>
        <translation>場變量</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="183"/>
        <source>Show on deformed frame</source>
        <translation>在變形幀上顯示</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="187"/>
        <source>When checked, overlay results on the deformed (current) frame instead of the reference frame</source>
        <translation>勾選後，將結果疊加在變形（當前）幀上，而非參考幀</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="196"/>
        <source>Camera</source>
        <translation>相機</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="200"/>
        <source>Left</source>
        <translation>左</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="203"/>
        <source>Show the LEFT camera&apos;s images (the reference view: ROI, seed and mesh live here). Default.</source>
        <translation>顯示左相機的影像（參考視圖：ROI、起始點與網格都定義在這裡）。預設。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="207"/>
        <source>Right</source>
        <translation>右</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="210"/>
        <source>Show the RIGHT camera&apos;s images with the field warped onto them — a cross-check that the stereo match is sound.</source>
        <translation>顯示右相機的影像，並將場變數映射到其上 — 用於檢查立體匹配是否可靠。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="226"/>
        <source>VISUALIZATION</source>
        <translation>可視化</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="229"/>
        <source>Colormap</source>
        <translation>色彩對映</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="237"/>
        <source>Colormap for the field overlay and the 3D surface. Default turbo (perceptually ordered, high contrast); pick RdBu_r or coolwarm for signed fields centered on zero.</source>
        <translation>場疊加圖與 3D 曲面使用的顏色映射。預設 turbo（感知有序、高對比）；對以零為中心的有符號場可選 RdBu_r 或 coolwarm。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="246"/>
        <source>Auto range</source>
        <translation>自動範圍</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="250"/>
        <source>Rescale the color range to each frame&apos;s data range (2–98 percentile of the visible values). Default on; uncheck to type fixed Min/Max bounds that hold across frames.</source>
        <translation>根據每幀的資料範圍自動縮放顏色範圍（取可見值的 2–98 百分位）。預設開啟；取消勾選可輸入對所有幀生效的固定最小/最大值。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="262"/>
        <source>Min</source>
        <translation>最小</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="270"/>
        <source>Lower color-range bound (only with Auto range off)</source>
        <translation>顏色範圍下限（僅在關閉自動範圍時可用）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="271"/>
        <source>Upper color-range bound (only with Auto range off)</source>
        <translation>顏色範圍上限（僅在關閉自動範圍時可用）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="277"/>
        <source>Max</source>
        <translation>最大</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="283"/>
        <source>Opacity</source>
        <translation>不透明度</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="290"/>
        <source>Overlay opacity (0 = transparent, 100 = opaque)</source>
        <translation>疊加圖透明度（0 = 透明，100 = 不透明）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="297"/>
        <source>UNITS</source>
        <translation>單位</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="304"/>
        <source>LOG</source>
        <translation>日誌</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="313"/>
        <source>All messages</source>
        <translation>全部訊息</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="314"/>
        <source>Info</source>
        <translation>資訊</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="315"/>
        <source>Warnings + errors</source>
        <translation>警告與錯誤</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="316"/>
        <source>Errors only</source>
        <translation>僅錯誤</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="319"/>
        <source>Show only log messages of this severity</source>
        <translation>僅顯示此嚴重程度的日誌訊息</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="322"/>
        <source>Save…</source>
        <translation>儲存…</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="327"/>
        <source>Save the full log to a text file</source>
        <translation>將完整日誌儲存為文字檔</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="330"/>
        <source>Clear</source>
        <translation>清除</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="335"/>
        <source>Clear the log console (messages are not recoverable)</source>
        <translation>清空日誌主控台（訊息不可恢復）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="420"/>
        <source>Save log</source>
        <translation>儲存日誌</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="420"/>
        <source>Text files (*.txt)</source>
        <translation>文字檔 (*.txt)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="431"/>
        <source>Log saved to {0}</source>
        <translation>日誌已儲存到 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="453"/>
        <location filename="../../gui/panels/right_sidebar.py" line="469"/>
        <source>Not ready — {0}</source>
        <translation>尚未就緒 — {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="473"/>
        <source>Ready to run. No starting point: the stereo offset is found automatically and frame 1 is seeded by FFT.</source>
        <translation>可以執行。未放置種子點：立體偏移將自動確定，第 1 幀由 FFT 初始化。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="478"/>
        <source>Ready to run.</source>
        <translation>就緒，可以執行。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="513"/>
        <source>Export displacement and strain results to NPZ / MAT / CSV</source>
        <translation>將位移和應變結果匯出為 NPZ / MAT / CSV</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="517"/>
        <source>Compute and visualize strain in a separate post-processing window. Requires displacement results from a completed Run.</source>
        <translation>在獨立的後處理窗口中計算並可視化應變。需先完成一次運行以獲得位移結果。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="523"/>
        <source>Available after the running analysis finishes.</source>
        <translation>待正在執行的分析完成後可用。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="525"/>
        <source>Run an analysis first — there are no results yet.</source>
        <translation>請先執行分析 — 目前還沒有結果。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="543"/>
        <source>Not ready: {0}</source>
        <translation>尚未就緒：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="560"/>
        <source>Starting 3D analysis…</source>
        <translation>正在啟動 3D 分析…</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="579"/>
        <source>Cancelling — finishing current frame…</source>
        <translation>正在取消 — 正在完成當前幀…</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="580"/>
        <source>Cancelling…</source>
        <translation>正在取消…</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="605"/>
        <source>Stopped early — partial results kept</source>
        <translation>提前停止——已保留部分結果</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="598"/>
        <source>Analysis complete</source>
        <translation>分析完成</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="428"/>
        <location filename="../../gui/panels/right_sidebar.py" line="617"/>
        <source>Failed: {0}</source>
        <translation>失敗：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="118"/>
        <source>Cancel the current analysis. Frames computed so far are kept as a partial result; only when nothing was computed yet does the run return to IDLE.</source>
        <translation>取消目前分析。已計算的幀將作為部分結果保留；僅當尚未計算任何幀時，執行才會恢復為閒置狀態。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="616"/>
        <source>Analysis failed</source>
        <translation>分析失敗</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="621"/>
        <source>Analysis Failed</source>
        <translation>分析失敗</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="623"/>
        <source>The analysis stopped with an error:

{0}

The log has the details.</source>
        <translation>分析因錯誤而停止：

{0}

詳情請見日誌。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="642"/>
        <source>Run cancelled</source>
        <translation>執行已取消</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="557"/>
        <location filename="../../gui/panels/right_sidebar.py" line="640"/>
        <location filename="../../gui/panels/right_sidebar.py" line="649"/>
        <source>ELAPSED  {0}</source>
        <translation>已用  {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="558"/>
        <location filename="../../gui/panels/right_sidebar.py" line="597"/>
        <location filename="../../gui/panels/right_sidebar.py" line="641"/>
        <location filename="../../gui/panels/right_sidebar.py" line="655"/>
        <source>REMAINING  {0}</source>
        <translation>剩餘  {0}</translation>
    </message>
</context>
<context>
    <name>RigidMotion</name>
    <message>
        <location filename="../../gui/rigid_motion_text.py" line="17"/>
        <source>translation</source>
        <translation>平移</translation>
    </message>
    <message>
        <location filename="../../gui/rigid_motion_text.py" line="19"/>
        <source>translation + rotation</source>
        <translation>平移 + 轉動</translation>
    </message>
    <message>
        <location filename="../../gui/rigid_motion_text.py" line="21"/>
        <source>off</source>
        <translation>關閉</translation>
    </message>
    <message>
        <location filename="../../gui/rigid_motion_text.py" line="30"/>
        <source> · rigid motion removed ({0})</source>
        <translation> · 已去除剛體運動（{0}）</translation>
    </message>
</context>
<context>
    <name>RigidMotionPanel3D</name>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="51"/>
        <source>Remove</source>
        <translation>去除</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="55"/>
        <source>Off</source>
        <translation>關閉</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="55"/>
        <source>Translation only</source>
        <translation>僅平移</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="55"/>
        <source>Translation + rotation</source>
        <translation>平移 + 轉動</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="61"/>
        <source>Remove each frame&apos;s best-fit rigid-body motion (relative to frame 1)
from the displacement everywhere: the field maps, the 3D view,
the strain and every export. Green-Lagrange strain is unchanged
by it; the displacement and the slopes ∂w/∂x, ∂w/∂y are not.</source>
        <translation>從各處的位移中去除每幀（相對第 1 幀）的最佳擬合剛體運動：
場圖、3D 視圖、應變以及所有匯出。Green-Lagrange 應變
不受其影響；位移和斜率 ∂w/∂x、∂w/∂y 會隨之變化。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="80"/>
        <source>+ Rectangle</source>
        <translation>+ 矩形</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="81"/>
        <source>+ Polygon</source>
        <translation>+ 多邊形</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="82"/>
        <source>− Rectangle</source>
        <translation>− 矩形</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="83"/>
        <source>− Polygon</source>
        <translation>− 多邊形</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="89"/>
        <source>Add an area to the fit region (drawn on frame 1)</source>
        <translation>向擬合區域新增一塊區域（在第 1 幀上繪製）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="91"/>
        <source>Remove an area from the fit region</source>
        <translation>從擬合區域挖除一塊區域</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="98"/>
        <source>Use all valid points</source>
        <translation>使用全部有效點</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="100"/>
        <source>Clear the drawn region: fit on every valid point</source>
        <translation>清除繪製的區域：在全部有效點上擬合</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="104"/>
        <source>Show fit region</source>
        <translation>顯示擬合區域</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="115"/>
        <source>Per frame: shift of the fitted points&apos; centroid ΔX/ΔY/ΔZ (µm), rotation θ (mrad), fit residual RMS (µm), points used N.</source>
        <translation>逐幀：擬合點形心的位移 ΔX/ΔY/ΔZ（µm）、轉角 θ（mrad）、擬合殘差 RMS（µm）、所用點數 N。</translation>
    </message>
</context>
<context>
    <name>RunErrors</name>
    <message>
        <location filename="../../gui/run_error_text.py" line="26"/>
        <source>No point of frame 1 could be matched between the left and right images: the stereo check rejected {0} links for their distance from the epipolar line (median {1} px). The calibration probably does not match these images (a camera moved, a wrong file, or left and right swapped). Check or redo the calibration.</source>
        <translation>第 1 幀沒有任何點能在左右影像之間匹配：立體校驗因偏離極線剔除了 {0} 個匹配（中位數 {1} px）。標定很可能與這些影像不符（相機移動過、用錯了檔案，或左右相機顛倒）。請檢查或重新標定。</translation>
    </message>
    <message>
        <location filename="../../gui/run_error_text.py" line="34"/>
        <source>No point of frame 1 could be matched between the left and right images. Likely causes, most likely first: (1) left and right are swapped: load the left camera&apos;s images as the left camera; (2) the calibration does not belong to these images (another rig or session, or binned or cropped images); (3) the region of interest has no speckle texture. Otherwise check the Starting Point and that both cameras see the region.</source>
        <translation>第 1 幀沒有任何點能在左右影像之間匹配。可能的原因（按可能性排序）：(1) 左右相機顛倒：請把左相機的影像作為左相機載入；(2) 標定不屬於這些影像（來自其他裝置或其他時段，或影像經過像素合併或裁切）；(3) 感興趣區域內沒有散斑紋理。否則請檢查種子點，並確認兩台相機都能看到該區域。</translation>
    </message>
    <message>
        <location filename="../../gui/run_error_text.py" line="48"/>
        <source>This run would need about {0} GB of memory, more than {1} of the {2} GB available, for {3} frames. Analyse fewer frames, choose a coarser PARAMETERS &gt; Subset Step, or draw a smaller region of interest; closing other applications also helps.</source>
        <translation>此次執行約需 {0} GB 記憶體，超過可用 {2} GB 的 {1}（共 {3} 幀）。請分析更少的幀、在 參數 &gt; 子集步長 中選擇更大的步長，或繪製更小的感興趣區域；關閉其他程式也有幫助。</translation>
    </message>
</context>
<context>
    <name>RunSummaryMixin</name>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="25"/>
        <source>Analysis complete</source>
        <translation>分析完成</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="50"/>
        <source>Stopped early at frame {0}/{1} — kept {2} computed frames (later frames are empty)</source>
        <translation>在第 {0}/{1} 幀提前停止——已保留 {2} 個已計算幀（其後幀為空）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="56"/>
        <source>Run interrupted: {0}</source>
        <translation>執行被中斷：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="60"/>
        <source>Frame-1 stereo match: {0}/{1} points matched ({2}%)</source>
        <translation>第 1 幀立體匹配：{0}/{1} 個點匹配成功（{2}%）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="69"/>
        <source>Camera {0}: validity gate removed {1} node-frames (correlation with the reference frame failed)</source>
        <translation>相機 {0}：有效性門檻移除了 {1} 個節點幀（與參考幀的相關性驗證失敗）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="76"/>
        <source>Frame {0}: only {1}% of points valid</source>
        <translation>第 {0} 幀：僅 {1}% 的點有效</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="83"/>
        <source>Quality gate (ZNSSD) removed {0} positions</source>
        <translation>品質門檻（ZNSSD）移除了 {0} 個位置</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="84"/>
        <source>Reprojection gate removed {0} positions</source>
        <translation>重投影門檻移除了 {0} 個位置</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="85"/>
        <source>3D outlier filter removed {0} positions</source>
        <translation>3D 離群點過濾移除了 {0} 個位置</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="100"/>
        <source>Frame {0} is the first of {1} frames whose left-right point pairs lie off their epipolar lines (median up to {2} px; frame 1: {3} px): the two images of those frames probably do not show the same moment. Likely causes: an image missing from or added to one camera&apos;s sequence, unsynchronised cameras, or a camera that moved during the test. Check that the left and right image lists pair up frame by frame; the 3D results of those frames are not reliable.</source>
        <translation>第 {0} 幀是 {1} 個左右點對偏離極線的幀中的第一個（中位數最高 {2} px；第 1 幀：{3} px）：這些幀的兩幅影像很可能不是同一時刻拍攝的。可能原因：某台相機的序列缺少或多出一幅影像、兩台相機不同步，或試驗過程中有相機移動。請檢查左右影像清單是否逐幀對應；這些幀的 3D 結果不可靠。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="120"/>
        <source>Camera {0}: the initial-guess search had to widen on {1} frames (up to {2} px), which slows the run. If the motion between reference frames is that large, raise PARAMETERS &gt; Temporal Search.</source>
        <translation>相機 {0}：初始估計的搜尋範圍在 {1} 幀上不得不擴大（最大 {2} px），這會拖慢執行。若參考幀之間的運動確實這麼大，請增大 參數 &gt; 時序搜尋。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="126"/>
        <source>Camera {0}: the initial-guess search had to widen on {1} frames (up to {2} px), which slows the run. In incremental mode this usually means the frame-1 region no longer covers the specimen at later reference frames: import per-frame masks (REGION OF INTEREST) or use WORKFLOW TYPE &gt; Accumulative.</source>
        <translation>相機 {0}：初始估計的搜尋範圍在 {1} 幀上不得不擴大（最大 {2} px），這會拖慢執行。在增量模式下，這通常表示第 1 幀繪製的區域在之後的參考幀上已不再覆蓋試件：請匯入逐幀遮罩（感興趣區域），或改用 工作流類型 &gt; 累積式。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="144"/>
        <source>Validity falls from {0}% (frame 2) to {1}%: tracking every frame against frame 1 cannot follow large deformation. Try WORKFLOW TYPE &gt; Incremental.</source>
        <translation>有效率從 {0}%（第 2 幀）降至 {1}%：每幀都與第 1 幀比較的追蹤無法跟隨大變形。請嘗試 工作流類型 &gt; 增量式。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="150"/>
        <source>Validity falls from {0}% (frame 2) to {1}%: the motion between reference frames is too large to track. Update the reference every frame (Reference Update &gt; Every Frame).</source>
        <translation>有效率從 {0}%（第 2 幀）降至 {1}%：參考幀之間的運動太大，無法追蹤。請每幀更新參考幀（參考幀更新 &gt; 每幀）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="156"/>
        <source>Validity falls from {0}% (frame 2) to {1}%: if the valid region changes during the test (cracks, failure), import per-frame masks (REGION OF INTEREST).</source>
        <translation>有效率從 {0}%（第 2 幀）降至 {1}%：若試驗中有效區域會變化（裂紋、斷裂），請匯入逐幀遮罩（感興趣區域）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="164"/>
        <source>No valid points in ANY frame — the run produced an empty result. Check ROI, masks and seeding (details above).</source>
        <translation>所有幀均無有效點——本次執行產生了空結果。請檢查 ROI、遮罩與種子點設定（詳見上方訊息）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="172"/>
        <source>Partial result — {0} of {1} frames computed, median validity {2}%</source>
        <translation>部分結果——已計算 {1} 幀中的 {0} 幀，有效率中位數 {2}%</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="180"/>
        <source>Analysis complete — {0} frames, median validity {1}%, {2} frame(s) below {3}% (see above)</source>
        <translation>分析完成——共 {0} 幀，中位有效率 {1}%，{2} 幀低於 {3}%（見上方）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="193"/>
        <source>Analysis complete — {0} frames, median validity {1}%</source>
        <translation>分析完成——共 {0} 幀，有效率中位數 {1}%</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="215"/>
        <source>Stereo check removed {0} links for weak left-right correlation (ZNSSD above {1}) and {2} for epipolar distance (above {3} px).</source>
        <translation>立體校驗因左右相關性偏弱（ZNSSD 高於 {1}）移除了 {0} 個匹配，因極線距離（超過 {3} px）移除了 {2} 個。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="227"/>
        <source>The frame-1 stereo links lie a median {0} px from their epipolar lines: the calibration probably does not match these images (a camera moved, a wrong file, or left and right swapped). Check or redo the calibration.</source>
        <translation>第 1 幀的立體匹配到其極線的距離中位數為 {0} px：標定很可能與這些影像不符（相機移動過、用錯了檔案，或左右相機顛倒）。請檢查或重新標定。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="234"/>
        <source>Many frame-1 stereo links lie off their epipolar lines: the calibration probably does not match these images (a camera moved, a wrong file, or left and right swapped). Check or redo the calibration.</source>
        <translation>第 1 幀的許多立體匹配偏離其極線：標定很可能與這些影像不符（相機移動過、用錯了檔案，或左右相機顛倒）。請檢查或重新標定。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="244"/>
        <source>The frame-1 stereo links lie a median {0} px from their epipolar lines (a calibration that fits the images gives under 0.3 px): a camera has probably moved since the calibration (bumped, refocused or re-aimed), which biases the 3D shape and displacements. Recalibrate the rig as it stands now.</source>
        <translation>第 1 幀的立體匹配與其極線的距離中位數為 {0} px（與影像相符的標定應小於 0.3 px）：自標定以來很可能有相機移動過（被碰到、重新對焦或重新調整方向），這會使三維形貌和位移產生偏差。請按裝置目前狀態重新標定。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="255"/>
        <source>Correct stereo links can correlate weakly on a rough or strongly inclined surface. If points are missing, raise ADVANCED &gt; Result checks &gt; Stereo check (for example to 1.0).</source>
        <translation>在粗糙或明顯傾斜的表面上，正確的立體匹配也可能相關性偏弱。若缺點較多，請調高 高級 &gt; 結果校驗 &gt; 立體校驗（例如調到 1.0）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="268"/>
        <source>Camera {0}: on frame {1}, {2} points lay more than {3} px from the nearest point measured on reference frame {4}; their displacement was copied from that point and may be wrong ({5} frames affected). Give each reference frame a region of interest that covers the specimen (per-frame masks, REGION OF INTEREST).</source>
        <translation>相機 {0}：第 {1} 幀上有 {2} 個點距參考幀 {4} 上最近的量測點超過 {3} px；它們的位移是從該點複製的，可能有誤（受影響 {5} 幀）。請為每個參考幀提供涵蓋試件的感興趣區域（逐幀遮罩，見感興趣區域）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="283"/>
        <source>Camera {0}: {1} of {2} points ({3}%) stopped being tracked by frame {4}: they moved onto pixels outside the region of interest or where nothing was measured. Check that each frame&apos;s region of interest covers the specimen.</source>
        <translation>相機 {0}：到第 {4} 幀時，{2} 個點中有 {1} 個（{3}%）已停止追蹤：它們移到了感興趣區域之外或沒有量測值的像素上。請檢查每一幀的感興趣區域是否涵蓋試件。</translation>
    </message>
</context>
<context>
    <name>RunWarnings</name>
    <message>
        <location filename="../../gui/warning_text.py" line="24"/>
        <source>No Starting Point placed: frame 1 is seeded by an FFT search (place a point for large first-frame motion)</source>
        <translation>未放置種子點：第 1 幀由 FFT 搜尋初始化（第 1 幀運動較大時請放置一個點）</translation>
    </message>
    <message>
        <location filename="../../gui/warning_text.py" line="32"/>
        <source>FFT search range reduced from {0} to {1} px to fit the {2} × {3} px images</source>
        <translation>FFT 搜尋範圍由 {0} px 縮小到 {1} px，以適應 {2} × {3} px 的影像</translation>
    </message>
</context>
<context>
    <name>ShortcutsDialog</name>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="74"/>
        <source>Keyboard Shortcuts</source>
        <translation>鍵盤快速鍵</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="86"/>
        <source>Run the 3D analysis</source>
        <translation>執行 3D 分析</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="87"/>
        <source>Fit the image to the viewport</source>
        <translation>使影像符合檢視區</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="88"/>
        <source>Zoom in / out</source>
        <translation>放大 / 縮小</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="89"/>
        <source>Previous / next frame</source>
        <translation>上一幀 / 下一幀</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="90"/>
        <source>Play / pause (on the canvas: hold to pan)</source>
        <translation>播放 / 暫停（在畫布上：按住以平移）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="91"/>
        <source>New project</source>
        <translation>新建專案</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="92"/>
        <source>Open a project</source>
        <translation>開啟專案</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="93"/>
        <source>Save the project</source>
        <translation>儲存專案</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="94"/>
        <source>Save the project as…</source>
        <translation>另存專案為…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="95"/>
        <source>Cancel the active drawing tool</source>
        <translation>取消目前的繪製工具</translation>
    </message>
</context>
<context>
    <name>StrainFieldSelector3D</name>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="51"/>
        <source>U — displacement along the world X axis (left camera)</source>
        <translation>U — 沿世界座標系 X 軸的位移（左相機）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="52"/>
        <source>V — displacement along the world Y axis (left camera)</source>
        <translation>V — 沿世界座標系 Y 軸的位移（左相機）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="53"/>
        <source>W — displacement along the world Z axis (left camera)</source>
        <translation>W — 沿世界座標系 Z 軸的位移（左相機）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="54"/>
        <source>|D| — displacement magnitude</source>
        <translation>|D| — 位移大小</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="55"/>
        <source>∂w/∂x — out-of-plane slope along the strain frame&apos;s x axis</source>
        <translation>∂w/∂x — 沿應變座標系 x 軸的離面斜率</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="56"/>
        <source>∂w/∂y — out-of-plane slope along the strain frame&apos;s y axis</source>
        <translation>∂w/∂y — 沿應變座標系 y 軸的離面斜率</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="59"/>
        <source>εxx — normal strain along the strain frame&apos;s x axis</source>
        <translation>εxx — 沿應變座標系 x 軸的正應變</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="60"/>
        <source>εyy — normal strain along the strain frame&apos;s y axis</source>
        <translation>εyy — 沿應變座標系 y 軸的正應變</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="61"/>
        <source>εxy — in-plane shear strain (tensor component)</source>
        <translation>εxy — 面內剪應變（張量分量）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="62"/>
        <source>ε₁ — major principal strain (largest in-plane eigenvalue)</source>
        <translation>ε₁ — 最大主應變（面內最大特徵值）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="63"/>
        <source>ε₂ — minor principal strain (smallest in-plane eigenvalue)</source>
        <translation>ε₂ — 最小主應變（面內最小特徵值）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="64"/>
        <source>γ max — maximum shear strain, (ε₁ − ε₂) / 2</source>
        <translation>γ max — 最大剪應變，(ε₁ − ε₂) / 2</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="65"/>
        <source>von Mises — equivalent strain (plane-stress invariant)</source>
        <translation>von Mises — 等效應變（平面應力不變量）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="71"/>
        <source>Displacement</source>
        <translation>位移</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="72"/>
        <source>Slope</source>
        <translation>斜率</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="73"/>
        <source>Strain</source>
        <translation>應變</translation>
    </message>
</context>
<context>
    <name>StrainNavigator3D</name>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="52"/>
        <source>Previous frame (←)</source>
        <translation>上一幀 (←)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="59"/>
        <location filename="../../gui/widgets/strain_navigator.py" line="128"/>
        <source>Play animation (Space)</source>
        <translation>播放動畫 (Space)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="66"/>
        <source>Next frame (→)</source>
        <translation>下一幀 (→)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="75"/>
        <source>Playback speed (frames per second). Default 2 fps.</source>
        <translation>播放速度（幀/秒）。預設 2 fps。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="79"/>
        <location filename="../../gui/widgets/strain_navigator.py" line="198"/>
        <source>FRAME 0/0</source>
        <translation>幀 0/0</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="181"/>
        <source>Pause animation (Space)</source>
        <translation>暫停動畫 (Space)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="196"/>
        <source>FRAME {0}/{1}</source>
        <translation>幀 {0}/{1}</translation>
    </message>
</context>
<context>
    <name>StrainParamPanel3D</name>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="82"/>
        <source>Side length, in pixels, of the square window around each node used to fit the local displacement gradient (the virtual strain gauge).

• Larger window → smoother strain, lower spatial resolution.
• Smaller window → sharper strain, more noise.
• Must span at least 3×3 nodes: use ≥ 2 × node spacing + 1 px.</source>
        <translation>以像素為單位的方形視窗邊長，用於在每個節點周圍擬合局部位移梯度（虛擬應變計）。

• 視窗越大 → 應變越平滑，空間解析度越低。
• 視窗越小 → 應變越銳利，雜訊越大。
• 至少需涵蓋 3×3 個節點：請使用 ≥ 2 × 節點間距 + 1 px。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="90"/>
        <source>Strain window</source>
        <translation>應變窗（VSG）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="102"/>
        <source>Number of mesh nodes per axis inside the square strain window — the local plane fit uses every valid node in it. The mm size maps the pixel window through the median 3D spacing of adjacent nodes on the reference surface.</source>
        <translation>方形應變窗內每個座標軸方向涵蓋的網格節點數——局部平面擬合會使用窗內的所有有效節點。毫米尺寸透過參考表面上相鄰節點三維間距的中位數將像素視窗換算為實體尺寸。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="120"/>
        <source>Green-Lagrange (default)</source>
        <translation>Green-Lagrange（預設）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="121"/>
        <source>Infinitesimal</source>
        <translation>無窮小應變</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="125"/>
        <source>Almansi (Eulerian, true tensor)</source>
        <translation>Almansi（歐拉，真實張量）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="129"/>
        <source>Finite-strain measure derived from the SAME displacement-
gradient fit, in the same tangent frame:
Green-Lagrange E = ½(FᵀF − I) — finite strain, reference
configuration (default).
Infinitesimal e = ½(∇u + ∇uᵀ) — small-strain linearization.
Almansi (Eulerian, true tensor) e = ½(I − F⁻ᵀF⁻¹) — the EXACT
finite-strain tensor in the deformed configuration. This is NOT
the 2D app&apos;s linearized per-axis &apos;Eulerian-Almansi&apos; formula
(1/(1−∂u/∂x)−1, …), which differs by ~22% at 10% strain.</source>
        <translation>由同一位移梯度擬合、在同一切平面座標系中導出的有限應變度量：
Green-Lagrange E = ½(FᵀF − I) — 參考組態下的有限應變（預設）。
Infinitesimal e = ½(∇u + ∇uᵀ) — 小應變線性化。
Almansi（歐拉，真實張量）e = ½(I − F⁻ᵀF⁻¹) — 變形組態下的
精確有限應變張量。這不是 2D 應用中線性化的逐軸「歐拉-阿爾曼西」
公式（1/(1−∂u/∂x)−1, …），後者在 10% 應變時相差約 22%。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="140"/>
        <source>Strain type</source>
        <translation>應變類型</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="149"/>
        <source>Hides low-confidence strain near invalid or missing nodes, where
the strain window loses support on one side and the local plane
fit becomes unreliable.
Coefficient × window radius = width of the trimmed band (in px,
on the reference grid).
0.00 = keep every node (no trimming) · 0.70 = recommended ·
1.00 = strictest. Displacement is never affected.</source>
        <translation>隱藏無效或缺失節點附近的低可信度應變——在這些位置應變視窗
單側失去支撐，局部平面擬合不再可靠。
係數 × 視窗半徑 = 被裁剪帶的寬度（以參考網格像素計）。
0.00 = 保留所有節點（不裁剪） · 0.70 = 建議值 · 1.00 = 最嚴格。
位移不受影響。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="162"/>
        <source>Trim low-confidence edges</source>
        <translation>裁剪低可信度邊緣</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="176"/>
        <source>Fill gaps in the ROI</source>
        <translation>填補 ROI 內的空缺</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="180"/>
        <source>Interpolates the reference position and displacement of every
ROI node without a measured point (smooth interpolation inside
the measured area, thin-plate spline at its rim) before the
strain fit, so every ROI node gets a strain value.
Filled nodes are interpolated, not measured; the export marks
them (strain_filled). Displacement is never changed.</source>
        <translation>在應變擬合之前，對 ROI 內每個沒有量測點的節點內插出參考位置和位移
（量測區域內部用平滑內插，邊緣用薄板樣條），
使每個 ROI 節點都有應變值。
補出的節點是內插得到的，不是量測值；
匯出檔中會標記它們（strain_filled）。
位移結果不會被改變。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="205"/>
        <source>Off</source>
        <translation>關閉</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="206"/>
        <source>Light (σ = 0.5 × step)</source>
        <translation>輕度（σ = 0.5 × step）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="207"/>
        <source>Medium (σ = 1 × step)</source>
        <translation>中等（σ = 1 × step）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="208"/>
        <source>Strong (σ = 2 × step) ⚠</source>
        <translation>強（σ = 2 × step）⚠</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="214"/>
        <source>Gaussian smoothing of the displacement field before the gradient fit.
σ is the kernel width; step = DIC node spacing.
  Light  (0.5 × step): subtle, preserves fine features.
  Medium (1 × step): balanced, for noisy data.
  Strong (2 × step) ⚠: aggressive, may blur real gradients.</source>
        <translation>在梯度擬合前對位移場進行高斯平滑。
σ 為核寬度；step = DIC 節點間距。
  輕度（0.5 × step）：細微，保留精細特徵。
  中等（1 × step）：均衡，適合雜訊數據。
  強（2 × step）⚠：激進，可能模糊真實梯度。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="221"/>
        <source>Strain field smoothing</source>
        <translation>應變場平滑</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="225"/>
        <source>Surface tangent plane</source>
        <translation>表面切平面</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="226"/>
        <source>Left camera frame</source>
        <translation>左相機座標系</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="227"/>
        <source>Custom (3 points)</source>
        <translation>自訂（三點）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="230"/>
        <source>Per-node tangent plane fitted to the reference surface: z is the surface normal pointing toward the camera, x is the left-camera +X projected onto the plane, y = z × x. The right default for curved specimens.</source>
        <translation>對參考曲面逐節點擬合的切平面：z 為指向相機的表面法線，x 為左相機 +X 在該平面上的投影，y = z × x。曲面試樣的最佳預設選擇。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="236"/>
        <source>Report strain in the fixed left-camera (world) axes. Meaningful for flat specimens aligned with the image plane.</source>
        <translation>在固定的左相機（世界）座標軸中回報應變。適用於與像平面對齊的平面試樣。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="240"/>
        <source>A fixed specimen frame built from 3 picked points on the reference image: Origin, a point along +X, and a point on the +Y side.</source>
        <translation>由參考影像上拾取的 3 個點構建的固定試樣座標系：原點、+X 方向上的一點、以及 +Y 一側的一點。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="258"/>
        <source>Coordinate system</source>
        <translation>座標系</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="263"/>
        <source>Pick 3 points…</source>
        <translation>拾取 3 個點…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="268"/>
        <source>Click three points on the reference image: the Origin, a point along +X, then a point on the +Y side. Each click snaps to the nearest valid mesh node. Enabled only for Custom (3 points).</source>
        <translation>在參考影像上依次點擊三個點：原點、+X 方向上的一點、+Y 一側的一點。每次點擊都會吸附到最近的有效網格節點。僅在「自訂（3 點）」模式下可用。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="326"/>
        <source>Trimmed: {0} nodes ({1}%)</source>
        <translation>已裁剪：{0} 個節點 ({1}%)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="334"/>
        <source>Crack-aware: ROI barrier honored (mesh, strain, render)</source>
        <translation>裂紋感知：已遵循 ROI 屏障（網格、應變、算繪）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="424"/>
        <source>Strain window ≈ {0}×{1} nodes</source>
        <translation>應變窗 ≈ {0}×{1} 個節點</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="428"/>
        <source>≈ {0} × {1} mm</source>
        <translation>≈ {0} × {1} mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="438"/>
        <source>⚠ Window radius ({0} px) &lt; node spacing ({1} px); the plane fit needs a 3×3 node gauge. Use ≥ {2} px.</source>
        <translation>⚠ 視窗半徑（{0} px）&lt; 節點間距（{1} px）；平面擬合至少需要 3×3 節點的應變計。請使用 ≥ {2} px。</translation>
    </message>
</context>
<context>
    <name>StrainRenderMixin</name>
    <message>
        <location filename="../../gui/strain_canvas.py" line="245"/>
        <source>Could not draw the overlay: {0}</source>
        <translation>無法繪製疊加層：{0}</translation>
    </message>
</context>
<context>
    <name>StrainRigidMotionMixin</name>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="59"/>
        <source>RIGID MOTION</source>
        <translation>剛體運動</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="82"/>
        <source>Run 3D analysis first — no results to post-process.</source>
        <translation>請先執行 3D 分析——沒有可後處理的結果。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="105"/>
        <source>Rigid motion not removed: {0}</source>
        <translation>未去除剛體運動：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="147"/>
        <source>Fit region: all valid points</source>
        <translation>擬合區域：全部有效點</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="149"/>
        <source>Fit region: drawn</source>
        <translation>擬合區域：已繪製</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="151"/>
        <source>Fit region: drawn ({0} nodes)</source>
        <translation>擬合區域：已繪製（{0} 個節點）</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="154"/>
        <source>Rigid motion is not removed.</source>
        <translation>未去除剛體運動。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="157"/>
        <source>Removed ({0}), fitted on {1} points.</source>
        <translation>已去除（{0}），基於 {1} 個點擬合。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="162"/>
        <source>the fit region does not cover this run</source>
        <translation>擬合區域沒有覆蓋本次運算</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="163"/>
        <source>Not removed: {0}</source>
        <translation>未去除：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="165"/>
        <source>It will be removed once the analysis has run.</source>
        <translation>執行分析後將去除剛體運動。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="166"/>
        <source>Not fitted on this frame: {0}</source>
        <translation>此幀未能擬合：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="169"/>
        <source>⚠ Rigid-motion setting changed -- click Compute Strain</source>
        <translation>⚠ 剛體運動設定已變更 — 請點擊「計算應變」</translation>
    </message>
</context>
<context>
    <name>StrainVizPanel3D</name>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="35"/>
        <source>Show on deformed frame</source>
        <translation>在變形幀上顯示</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="39"/>
        <source>When checked, overlay results on the deformed (current) frame instead of the reference frame</source>
        <translation>勾選後，將結果疊加在變形（當前）幀上，而非參考幀</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="49"/>
        <source>Colormap for the strain overlay. Default turbo; pick RdBu_r or coolwarm for signed strain centered on zero.</source>
        <translation>應變疊加圖使用的顏色映射。預設 turbo；對以零為中心的有符號應變可選 RdBu_r 或 coolwarm。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="53"/>
        <source>Colormap</source>
        <translation>色彩對映</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="55"/>
        <source>Auto range</source>
        <translation>自動範圍</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="59"/>
        <source>Rescale the color range to each frame&apos;s data range (2–98 percentile of the visible values). Default on; uncheck to type fixed Min/Max bounds that hold across frames.</source>
        <translation>根據每幀的資料範圍自動縮放顏色範圍（取可見值的 2–98 百分位）。預設開啟；取消勾選可輸入對所有幀生效的固定最小/最大值。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="74"/>
        <source>Lower color-range bound (only with Auto range off)</source>
        <translation>顏色範圍下限（僅在關閉自動範圍時可用）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="75"/>
        <source>Upper color-range bound (only with Auto range off)</source>
        <translation>顏色範圍上限（僅在關閉自動範圍時可用）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="82"/>
        <source>Min</source>
        <translation>最小</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="84"/>
        <source>Max</source>
        <translation>最大</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="93"/>
        <source>Overlay opacity (0 = transparent, 100 = opaque)</source>
        <translation>疊加圖透明度（0 = 透明，100 = 不透明）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="94"/>
        <source>Opacity</source>
        <translation>不透明度</translation>
    </message>
</context>
<context>
    <name>StrainWindow3D</name>
    <message>
        <location filename="../../gui/strain_window.py" line="115"/>
        <source>Strain Post-Processing</source>
        <translation>應變後處理</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="156"/>
        <source>STRAIN PARAMETERS</source>
        <translation>應變參數</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="166"/>
        <source>Compute Strain</source>
        <translation>計算應變</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="172"/>
        <source>Export Results</source>
        <translation>匯出結果</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="176"/>
        <location filename="../../gui/strain_window.py" line="694"/>
        <source>Export displacement and strain results to NPZ / MAT / CSV</source>
        <translation>將位移和應變結果匯出為 NPZ / MAT / CSV</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="195"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="197"/>
        <source>Stop the strain computation at the next frame.</source>
        <translation>在下一幀處停止應變計算。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="206"/>
        <source>FIELD</source>
        <translation>場變量</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="212"/>
        <source>VISUALIZATION</source>
        <translation>可視化</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="216"/>
        <source>LOG</source>
        <translation>日誌</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="339"/>
        <source>Computation Running</source>
        <translation>計算執行中</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="340"/>
        <source>A strain computation is running — cancel it and close?</source>
        <translation>應變計算正在執行——是否取消並關閉？</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="345"/>
        <source>Yes</source>
        <translation>是</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="346"/>
        <source>No</source>
        <translation>否</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="406"/>
        <location filename="../../gui/strain_window.py" line="473"/>
        <location filename="../../gui/strain_window.py" line="588"/>
        <source>Strain compute failed: {0}</source>
        <translation>應變計算失敗：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="418"/>
        <location filename="../../gui/strain_window.py" line="550"/>
        <source>Run 3D analysis first — no results to post-process.</source>
        <translation>請先執行 3D 分析——沒有可後處理的結果。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="421"/>
        <location filename="../../gui/strain_window.py" line="562"/>
        <location filename="../../gui/strain_window.py" line="590"/>
        <source>Click Origin, then +X, then +Y on the image</source>
        <translation>請在影像上依次點擊原點、+X 點、+Y 點</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="429"/>
        <source>Computing strain…</source>
        <translation>正在計算應變…</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="446"/>
        <source>Cancelling…</source>
        <translation>正在取消…</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="451"/>
        <source>Computing strain… {0}%</source>
        <translation>正在計算應變… {0}%</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="464"/>
        <source>Complete</source>
        <translation>完成</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="478"/>
        <source>Strain computation cancelled.</source>
        <translation>應變計算已取消。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="483"/>
        <source>Strain computation complete.</source>
        <translation>應變計算完成。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="488"/>
        <source>⚠ Params changed -- click Compute Strain</source>
        <translation>⚠ 參數已變更 — 請點擊「計算應變」</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="573"/>
        <source>No valid point near the click — pick on the result field</source>
        <translation>點擊處附近沒有有效點——請在結果場上選取</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="581"/>
        <location filename="../../gui/strain_window.py" line="598"/>
        <source>Picked {0}/3 points</source>
        <translation>已拾取 {0}/3 個點</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="600"/>
        <source>x→{0}  y→{1}  z→{2}</source>
        <translation>x→{0}  y→{1}  z→{2}</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="611"/>
        <source>O</source>
        <translation>O</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="611"/>
        <source>+X</source>
        <translation>+X</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="611"/>
        <source>+Y</source>
        <translation>+Y</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="679"/>
        <source>Run a 3D analysis first — strain needs displacement results.</source>
        <translation>請先執行 3D 分析 — 應變計算需要位移結果。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="683"/>
        <source>Pick the 3 specimen-frame points first (Origin, +X, +Y).</source>
        <translation>請先揀取 3 個試件座標系點（原點、+X、+Y）。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="688"/>
        <source>Compute Green-Lagrange surface strain from the displacement field with the parameters above.</source>
        <translation>使用上方參數由位移場計算 Green-Lagrange 表面應變。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="698"/>
        <source>Run an analysis first — there are no results yet.</source>
        <translation>請先執行分析 — 目前還沒有結果。</translation>
    </message>
</context>
<context>
    <name>UnitsSection3D</name>
    <message>
        <location filename="../../gui/widgets/units_section.py" line="37"/>
        <source>Display unit for displacement and velocity values (colorbar,
3D scalar bar). Display only — the data and every export stay
in millimetres. Strain is dimensionless and unaffected.</source>
        <translation>位移與速度數值的顯示單位（顏色條、3D 純量條）。
僅影響顯示 — 資料和所有匯出始終以毫米為單位。
應變為無因次量，不受影響。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/units_section.py" line="42"/>
        <source>Display unit</source>
        <translation>顯示單位</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/units_section.py" line="49"/>
        <source>not set (per frame)</source>
        <translation>未設定（按幀）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/units_section.py" line="54"/>
        <source>Acquisition frame rate. Used only by the Velocity field:
velocity = |D(k) − D(k−1)| × frame rate, shown in the
display unit per second. Leave it at &apos;not set&apos; to see the
velocity per frame.</source>
        <translation>擷取幀率。僅用於速度場：
速度 = |D(k) − D(k−1)| × 幀率，以顯示單位/秒
顯示。保持「未設定」則按幀
顯示速度。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/units_section.py" line="60"/>
        <source>Frame rate</source>
        <translation>幀率</translation>
    </message>
</context>
<context>
    <name>View3D</name>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="156"/>
        <source>3D view — run an analysis to see the reconstructed surface.</source>
        <translation>3D 檢視 — 執行分析後即可檢視重建曲面。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="226"/>
        <location filename="../../gui/widgets/view3d.py" line="362"/>
        <source>3D view unavailable: {0}</source>
        <translation>3D 檢視不可用：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="310"/>
        <source>Starting the 3D view…</source>
        <translation>正在啟動 3D 檢視…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="367"/>
        <source>No valid 3D points in this frame — nothing to display.</source>
        <translation>此幀沒有有效的 3D 點——沒有可顯示的內容。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="409"/>
        <source>Save 3D view image</source>
        <translation>儲存 3D 視圖影像</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="411"/>
        <source>PNG image (*.png)</source>
        <translation>PNG 影像 (*.png)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="419"/>
        <source>Could not save the image: {0}</source>
        <translation>無法儲存影像：{0}</translation>
    </message>
</context>
<context>
    <name>View3DTab</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="76"/>
        <source>Field</source>
        <translation>場變數</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="88"/>
        <source>Colormap</source>
        <translation>色彩對映</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="97"/>
        <source>Resolution</source>
        <translation>解析度</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="110"/>
        <source>Auto range</source>
        <translation>自動範圍</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="113"/>
        <source>Like the 3D view: each frame&apos;s 2–98 percentile of the values inside the ROI. Untick to use a fixed Min/Max for every frame.</source>
        <translation>與 3D 視圖相同：每幀取 ROI 內數值的 2–98 百分位。取消勾選則對所有幀使用固定的最小/最大值。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="120"/>
        <source>Min</source>
        <translation>最小</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="126"/>
        <source>Max</source>
        <translation>最大</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="139"/>
        <source>Frame sequence</source>
        <translation>影格序列</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="142"/>
        <source>Per-frame image sequence (PNG)</source>
        <translation>逐幀影像序列（PNG）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="147"/>
        <source>Animation</source>
        <translation>動畫</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="154"/>
        <source>Frames per second</source>
        <translation>每秒影格數</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="161"/>
        <source>Frame step</source>
        <translation>抽幀間隔</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="175"/>
        <source>Turntable</source>
        <translation>環繞旋轉</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="180"/>
        <source>Turntable (360° orbit at frame {0})</source>
        <translation>環繞旋轉（在第 {0} 影格繞 360°）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="183"/>
        <source>Orbit frames</source>
        <translation>環繞影格數</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="208"/>
        <source>Export 3D View</source>
        <translation>匯出 3D 視圖</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="266"/>
        <source>GIF timing has 1/100 s steps: {0} fps will play at {1} fps. Choose MP4 for faster playback.</source>
        <translation>GIF 的影格間隔精度為 1/100 秒：{0} fps 將以 {1} fps 播放。如需更高影格率請選擇 MP4。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="279"/>
        <source>Choose an output folder first.</source>
        <translation>請先選擇輸出資料夾。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="285"/>
        <source>Nothing selected to export.</source>
        <translation>未選擇任何要匯出的內容。</translation>
    </message>
</context>
<context>
    <name>View3DToolbar</name>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="54"/>
        <source>Reset</source>
        <translation>重設</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="54"/>
        <source>Back to the view from the left camera, framed</source>
        <translation>回到從左相機看的視角並重新取景</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="55"/>
        <source>Camera</source>
        <translation>相機</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="55"/>
        <source>Look from the left camera (as in the images)</source>
        <translation>從左相機方向看（與影像一致）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="56"/>
        <source>Normal</source>
        <translation>正視</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="56"/>
        <source>Look straight at the specimen surface</source>
        <translation>垂直正對試件表面看</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="57"/>
        <source>Side</source>
        <translation>側視</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="57"/>
        <source>Edge-on: the out-of-plane profile</source>
        <translation>側向平視：離面變形輪廓</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="58"/>
        <source>Iso</source>
        <translation>斜視</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="58"/>
        <source>Oblique view of the specimen</source>
        <translation>試件的斜視圖</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="67"/>
        <source>Save image…</source>
        <translation>儲存影像…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="68"/>
        <source>Save the 3D view as a PNG image</source>
        <translation>將 3D 視圖儲存為 PNG 影像</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="76"/>
        <source>Deformation ×</source>
        <translation>變形放大 ×</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="82"/>
        <source>Exaggerate the displacement in the 3D geometry (reference shape plus
factor × displacement) so a micron-scale change is visible. The
colours always show the true values.</source>
        <translation>在 3D 幾何中放大位移（參考形狀加上
倍數 × 位移），讓微米級的變化也能看清。
顏色始終表示真實數值。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="91"/>
        <source>Auto</source>
        <translation>自動</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="92"/>
        <source>Pick a factor that makes the change visible</source>
        <translation>自動選擇一個能看清變化的倍數</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="97"/>
        <source>Out-of-plane only</source>
        <translation>僅離面</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="99"/>
        <source>Exaggerate only the displacement along the specimen normal
(in-plane noise stays at true scale)</source>
        <translation>只放大沿試件法向的位移
（面內雜訊保持真實比例）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="105"/>
        <source>Reference shape</source>
        <translation>參考形狀</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="105"/>
        <source>Show the frame-1 surface as a wireframe</source>
        <translation>以線框顯示第 1 幀表面</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="108"/>
        <source>Cameras</source>
        <translation>相機</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="108"/>
        <source>Show the two camera frusta (zooms the view out)</source>
        <translation>顯示兩台相機的視錐（視圖會縮小）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="111"/>
        <source>Shading</source>
        <translation>光照</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="112"/>
        <source>Light the surface so its shape reads; off shows the exact colormap colours</source>
        <translation>為表面打光以看清形狀；關閉時顯示準確的色圖顏色</translation>
    </message>
</context>
<context>
    <name>ZoomBar</name>
    <message>
        <location filename="../../gui/widgets/strain_support.py" line="81"/>
        <source>Fit</source>
        <extracomment>The rigid-motion fit region&apos;s fill (amber), distinct from the blue ROI.</extracomment>
        <translation>適配</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_support.py" line="82"/>
        <source>Fit image to viewport</source>
        <translation>將影像適配到視口</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_support.py" line="89"/>
        <source>Current zoom — click to reset to 100% (1:1 pixels).
Wheel: zoom · Right/middle drag: pan · Space: pan mode</source>
        <translation>當前縮放 — 點擊恢復 100%（1:1 像素）。
滾輪：縮放 · 右鍵/中鍵拖動：平移 · 空白鍵：平移模式</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_support.py" line="95"/>
        <source>Zoom in</source>
        <translation>放大</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_support.py" line="99"/>
        <source>Zoom out</source>
        <translation>縮小</translation>
    </message>
</context>
<context>
    <name>dialog</name>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="24"/>
        <source>Close</source>
        <translation>關閉</translation>
    </message>
</context>
</TS>
