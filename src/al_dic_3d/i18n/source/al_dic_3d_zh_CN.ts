<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="sd_PK">
<context>
    <name>AboutDialog</name>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="36"/>
        <source>About pyALDIC-3D</source>
        <translation>关于 pyALDIC-3D</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="47"/>
        <source>Version {0}</source>
        <translation>版本 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="52"/>
        <source>Stereo (3D) digital image correlation — full-field displacement and surface strain from a calibrated camera pair.</source>
        <translation>立体（3D）数字图像相关——由标定的相机对获得全场位移与表面应变。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="63"/>
        <source>Citation: Zenodo DOI pending release.</source>
        <translation>引用：Zenodo DOI 待发布。</translation>
    </message>
</context>
<context>
    <name>AdvancedSection3D</name>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="38"/>
        <source>Track Both</source>
        <translation>双相机追踪</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="39"/>
        <source>Stereo Each Frame</source>
        <translation>逐帧立体匹配</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="40"/>
        <source>Reference Direct</source>
        <translation>参考帧直接匹配</translation>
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
        <translation>立体对应关系随时间传播的方式。
双相机追踪（默认）：仅在第 1 帧做一次立体匹配，之后在每台相机内做时序追踪 — 最快，只需一次立体求解。
逐帧立体匹配：每帧重新做立体匹配 — 时序追踪漂移时更稳健，但更慢。
参考帧直接匹配：两台相机的每一帧都直接与第 1 帧匹配 — 不累积漂移，仅适用于小运动。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="52"/>
        <source>Strategy</source>
        <translation>策略</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="59"/>
        <source>1 = single global pass (fastest), 3 = default, 5+ = diminishing returns</source>
        <translation>1 = 单次全局求解（最快），3 = 默认值，5 次以上收益递减</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="61"/>
        <source>AL-DIC Iterations</source>
        <translation>AL-DIC 迭代次数</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="63"/>
        <source>Only affects AL-DIC solver. Ignored by Local DIC.</source>
        <translation>仅对 AL-DIC 求解器生效，Local DIC 会忽略。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="69"/>
        <source>Parallel camera tracking</source>
        <translation>并行相机追踪</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="72"/>
        <source>Track both cameras concurrently — modest speedup (the solver already uses all cores), doubles peak memory</source>
        <translation>并行追踪两台相机——提速有限（求解器本已用满全部核心），峰值内存翻倍</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="79"/>
        <source>Auto-expand FFT search on clipped peaks</source>
        <translation>FFT 峰值被截断时自动扩大搜索区域</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="83"/>
        <source>When the temporal FFT integer peak lands on the search-region
boundary, retry with a larger region (engine default on).
Disable for strictly bounded runtimes; then Temporal Search
must cover the largest per-frame motion by itself.</source>
        <translation>当时序 FFT 整数峰值落在搜索区域边界上时，
自动以更大的区域重试（引擎默认开启）。
如需严格限定运行时间可关闭；此时“时序搜索”必须
自行覆盖最大的帧间运动。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="92"/>
        <source>Result checks</source>
        <translation>结果校验</translation>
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
        <translation>跟踪校验：每个跟踪点必须仍与其参考帧子区相似
（相关失配，0 = 完美，4 = 最差）。
低于该值 60% 的点直接通过；不超过该值的点
需邻点一致才通过；其余作为跟踪失败剔除。
默认 1.0（相关系数 0.5）。极大应变时可调高
（如 1.5），需要更严格结果时调低；
0 表示关闭该校验。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="109"/>
        <source>Tracking check</source>
        <translation>跟踪校验</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="114"/>
        <source>Stereo check: a left/right match is kept only if its
correlation mismatch is at most this value. Default 0.6
(correlation 0.7); 0 turns the check off.</source>
        <translation>立体校验：左右匹配的相关失配
不超过该值时才保留。默认 0.6
（相关系数 0.7）；0 表示关闭该校验。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="119"/>
        <source>Stereo check</source>
        <translation>立体校验</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="124"/>
        <source>Weak-match check: a left/right match whose correlation mismatch
is above the Stereo check but at most this value is kept when
its 3D point lies on the surface of the stronger matches around
it. Default 1.0; 0 keeps only the Stereo check.</source>
        <translation>弱匹配校验：相关失配高于立体校验阈值、但不超过此值的左右匹配，
若其三维点位于周围较强匹配点构成的表面上，则予以保留。
默认 1.0；设为 0 时只使用立体校验。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="130"/>
        <source>Weak-match check</source>
        <translation>弱匹配校验</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="135"/>
        <source>Epipolar limit: a left/right match must lie within this many
pixels of the line the calibration predicts. Default 2 px;
raise it only for a poor calibration; 0 turns the check off.</source>
        <translation>极线限制：左右匹配点与标定预测的直线
的距离不得超过该像素数。默认 2 px；
仅在标定较差时调高；0 表示关闭该校验。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="141"/>
        <source>Epipolar limit</source>
        <translation>极线限制</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="151"/>
        <source>off</source>
        <translation>关闭</translation>
    </message>
</context>
<context>
    <name>AnimationTab</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="57"/>
        <source>Fields</source>
        <translation>场变量</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="77"/>
        <source>Format</source>
        <translation>格式</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="84"/>
        <source>Frames per second</source>
        <translation>每秒帧数</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="91"/>
        <source>Frame step</source>
        <translation>抽帧间隔</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="92"/>
        <source>Keep every Nth frame (1 = all)</source>
        <translation>每 N 帧保留一帧（1 = 全部保留）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="99"/>
        <source>Resolution (long edge)</source>
        <translation>分辨率（长边）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="119"/>
        <source>Include colorbar</source>
        <translation>包含色条</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="123"/>
        <source>All fields side by side in one video</source>
        <translation>所有场并排输出为一个视频</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="126"/>
        <source>Write one video per camera with every enabled field next to the
others, each with its own colorbar, instead of one video per field.</source>
        <translation>每个相机输出一个视频，所有勾选的场并排排列，
各自带色条，而不是每个场单独一个视频。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="131"/>
        <source>Show coordinate axes</source>
        <translation>显示坐标轴</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="134"/>
        <source>Draw the axes each field is reported in, lower left: displacement
in the left-camera frame (y down the image, z away from the camera),
strain in its strain frame (by default y up the image, z towards
the viewer). A dot means towards the viewer, a cross away.</source>
        <translation>在左下角画出各场所用的坐标轴：位移在左相机坐标系中
（y 沿图像向下，z 远离相机），应变在其应变坐标系中
（默认 y 沿图像向上，z 指向观察者）。
圆点表示指向观察者，叉号表示远离观察者。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="141"/>
        <source>Crop to the ROI</source>
        <translation>裁剪到 ROI</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="144"/>
        <source>Show only the region of interest and a small margin around it,
at full image resolution, instead of the whole camera image.</source>
        <translation>只显示感兴趣区域及其周围的一小圈边距（保持原图分辨率），
而不是整幅相机图像。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="151"/>
        <source>Background</source>
        <translation>背景</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="165"/>
        <source>Export Animation</source>
        <translation>导出动画</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="176"/>
        <source>Load an image sequence first (open the project in the main window).</source>
        <translation>请先加载图像序列（在主窗口中打开项目）。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="185"/>
        <source>GIF timing has 1/100 s steps: {0} fps will play at {1} fps. Choose MP4 for faster playback.</source>
        <translation>GIF 的帧间隔精度为 1/100 秒：{0} fps 将以 {1} fps 播放。如需更高帧率请选择 MP4。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="205"/>
        <source>Choose an output folder first.</source>
        <translation>请先选择输出文件夹。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="209"/>
        <source>No fields enabled.</source>
        <translation>未启用任何场变量。</translation>
    </message>
</context>
<context>
    <name>Application</name>
    <message>
        <location filename="../../gui/app.py" line="288"/>
        <source>pyALDIC-3D has hit an error</source>
        <translation>pyALDIC-3D 遇到错误</translation>
    </message>
    <message>
        <location filename="../../gui/app.py" line="289"/>
        <source>An unexpected error occurred. The application may not behave correctly from here on, so saving your project and restarting is recommended.</source>
        <translation>发生了意外错误。此后程序可能无法正常工作，建议保存项目并重新启动。</translation>
    </message>
    <message>
        <location filename="../../gui/app.py" line="299"/>
        <source>Details were written to {0}</source>
        <translation>详细信息已写入 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/app.py" line="348"/>
        <source>Preparing compute kernels in the background…</source>
        <translation>正在后台准备计算内核…</translation>
    </message>
    <message>
        <location filename="../../gui/app.py" line="361"/>
        <source>Compute kernels ready ({0} s).</source>
        <translation>计算内核已就绪（{0} 秒）。</translation>
    </message>
</context>
<context>
    <name>BackgroundRow</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="638"/>
        <source>Original (frame 1 background)</source>
        <translation>原始配置（第 1 帧作背景）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="639"/>
        <source>Deformed (current frame background)</source>
        <translation>变形配置（当前帧作背景）</translation>
    </message>
</context>
<context>
    <name>BoardFormMixin</name>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="52"/>
        <source>Chessboard</source>
        <translation>棋盘格</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="53"/>
        <source>ChArUco</source>
        <translation>ChArUco</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="54"/>
        <source>Circle grid</source>
        <translation>圆点阵列</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="55"/>
        <source>Coded dot target (3 ring markers)</source>
        <translation>编码圆点靶（3 个环形标记）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="57"/>
        <source>Type</source>
        <translation>类型</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="70"/>
        <source>Square size (mm)</source>
        <translation>方格边长（mm）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="75"/>
        <source>Marker size (mm)</source>
        <translation>标记边长（mm）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="80"/>
        <source>Dot pitch (mm)</source>
        <translation>圆点间距（mm）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="85"/>
        <source>Dot diameter (mm)</source>
        <translation>圆点直径（mm）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="89"/>
        <source>Asymmetric grid</source>
        <translation>非对称阵列</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="91"/>
        <source>Board printed with OpenCV &lt; 4.7</source>
        <translation>使用 OpenCV &lt; 4.7 打印的标定板</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="111"/>
        <source>Inner corners (columns x rows)</source>
        <translation>内角点（列 × 行）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="113"/>
        <source>Squares (columns x rows)</source>
        <translation>方格（列 × 行）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="115"/>
        <source>Dots (columns x rows)</source>
        <translation>圆点（列 × 行）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="124"/>
        <source>For a chessboard, count the INNER corners: a board of 10 x 8 squares has 9 x 7.</source>
        <translation>棋盘格请数内角点：10 × 8 个方格的标定板有 9 × 7 个内角点。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="128"/>
        <source>For ChArUco, count the SQUARES (not the inner corners), and check the marker size and the OpenCV &lt; 4.7 setting.</source>
        <translation>ChArUco 请数方格（不是内角点），并检查标记边长和“OpenCV &lt; 4.7”选项。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="131"/>
        <source>For a dot grid, count the DOTS in one row and in one column.</source>
        <translation>圆点板请数一行和一列中的圆点个数。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="208"/>
        <source>The board was not found in any image.</source>
        <translation>在所有图像中都没有找到标定板。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="211"/>
        <source>The board was found in both images of only {0} of {1} pairs (the solve needs {2}).</source>
        <translation>只有 {0}/{1} 对图像的左右两幅中都找到了标定板（求解至少需要 {2} 对）。</translation>
    </message>
</context>
<context>
    <name>CalibrationDialog</name>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="91"/>
        <source>Stereo Calibration</source>
        <translation>立体标定</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="131"/>
        <source>CALIBRATION IMAGE PAIRS</source>
        <translation>标定图像对</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="134"/>
        <source>Add left images…</source>
        <translation>添加左相机图像…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="136"/>
        <source>Add right images…</source>
        <translation>添加右相机图像…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="138"/>
        <source>Clear</source>
        <translation>清除</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="140"/>
        <source>Save detections…</source>
        <translation>保存检测结果…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="143"/>
        <source>Load detections…</source>
        <translation>加载检测结果…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="150"/>
        <source>No images loaded</source>
        <translation>尚未加载图像</translation>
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
        <translation>点数</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="161"/>
        <source>RMS L/R</source>
        <translation>RMS 左/右</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="162"/>
        <source>Max E</source>
        <translation>最大误差</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="163"/>
        <source>Status</source>
        <translation>状态</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="174"/>
        <source>SELECTED PAIR (L | R)</source>
        <translation>选中的图像对（左 | 右）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="175"/>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="315"/>
        <source>select a pair to preview detected points</source>
        <translation>选择一对图像以预览检测到的点</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="182"/>
        <source>Click to enlarge the annotated detection</source>
        <translation>点击放大标注检测结果</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="186"/>
        <source>PER-PAIR REPROJECTION ERROR</source>
        <translation>逐对重投影误差</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="191"/>
        <source>Reject threshold (px)</source>
        <translation>剔除阈值（像素）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="200"/>
        <source>Recalibrate</source>
        <translation>重新标定</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="212"/>
        <source>CALIBRATION BOARD</source>
        <translation>标定板</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="738"/>
        <source>Discard calibration?</source>
        <translation>放弃标定结果？</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="739"/>
        <source>This calibration has not been saved. Close the dialog and discard it?</source>
        <translation>此标定结果尚未保存。要关闭对话框并放弃它吗？</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="215"/>
        <source>Print board… (1:1 PDF)</source>
        <translation>打印标定板…（1:1 PDF）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="219"/>
        <source>SOLVER OPTIONS</source>
        <translation>求解选项</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="220"/>
        <source>Jointly refine intrinsics (advanced)</source>
        <translation>联合精化内参（高级）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="221"/>
        <source>Estimate tangential distortion p1/p2</source>
        <translation>估计切向畸变 p1/p2</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="222"/>
        <source>Fix k3 = 0 (low-distortion lens)</source>
        <translation>固定 k3 = 0（低畸变镜头）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="223"/>
        <source>Release-object method (printed boards)</source>
        <translation>Release-object 方法（打印标定板）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="224"/>
        <source>Dot eccentricity correction</source>
        <translation>圆点偏心修正</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="226"/>
        <source>Joint bundle adjustment (robust, uses mono views)</source>
        <translation>联合光束平差（鲁棒，可利用单相机视图）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="227"/>
        <source>Optimize board shape (printed boards)</source>
        <translation>优化标定板形貌（打印板）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="242"/>
        <source>Calibrate</source>
        <translation>标定</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="253"/>
        <source>RESULT</source>
        <translation>结果</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="254"/>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="409"/>
        <source>No calibration yet</source>
        <translation>尚未标定</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="259"/>
        <source>Verify with board images…</source>
        <translation>用标定板图像验证…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="271"/>
        <source>Accept &amp;&amp; Save…</source>
        <translation>接受并保存…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="277"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="289"/>
        <source>Choose {0} calibration images</source>
        <translation>选择 {0} 相机标定图像</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="291"/>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="674"/>
        <source>Images (*.png *.tif *.tiff *.bmp *.jpg *.jpeg)</source>
        <translation>图像文件 (*.png *.tif *.tiff *.bmp *.jpg *.jpeg)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="337"/>
        <source>{0} left / {1} right images</source>
        <translation>左 {0} 张 / 右 {1} 张</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="386"/>
        <source>Working… {0}</source>
        <translation>处理中… {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="429"/>
        <source>Calibration failed: {0}</source>
        <translation>标定失败：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="461"/>
        <source>used</source>
        <translation>已采用</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="395"/>
        <source>L: {0}</source>
        <translation>左：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="350"/>
        <source>Load the same number of left and right images, at least {0} pairs: the solve needs {0} usable pairs.</source>
        <translation>请加载数量相同的左、右图像，至少 {0} 对：求解需要 {0} 对可用的图像对。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="397"/>
        <source>R: {0}</source>
        <translation>右：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="475"/>
        <source>Stereo RMS {0:.3f} px | epipolar {1:.3f} px</source>
        <translation>立体 RMS {0:.3f} px | 极线 {1:.3f} px</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="478"/>
        <source>Baseline {0:.2f} mm | pairs {1}/{2}</source>
        <translation>基线 {0:.2f} mm | 图像对 {1}/{2}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="485"/>
        <source>Board distance from the left camera {0:.0f}-{1:.0f} mm</source>
        <translation>标定板到左相机的距离 {0:.0f}-{1:.0f} mm</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="488"/>
        <source>fx {0:.1f}  fy {1:.1f}  cx {2:.1f}  cy {3:.1f}</source>
        <translation>fx {0:.1f}  fy {1:.1f}  cx {2:.1f}  cy {3:.1f}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="491"/>
        <source>Coverage L {0:.0%} / R {1:.0%} | tilt {2:.0f}-{3:.0f}°</source>
        <translation>覆盖率 左 {0:.0%} / 右 {1:.0%} | 倾角 {2:.0f}-{3:.0f}°</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="500"/>
        <source>Bundle adjustment: RMS {0:.3f} -&gt; {1:.3f} px ({2:.0f} mono views)</source>
        <translation>光束平差：RMS {0:.3f} -&gt; {1:.3f} px（单相机视图 {2:.0f} 个）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="506"/>
        <source>Board flatness: z-range {0:.3f} mm</source>
        <translation>标定板平整度：z 范围 {0:.3f} mm</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="509"/>
        <source>Warning: {0}</source>
        <translation>警告：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="647"/>
        <source>Save board PDF</source>
        <translation>保存标定板 PDF</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="649"/>
        <source>PDF (*.pdf)</source>
        <translation>PDF (*.pdf)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="660"/>
        <source>Board PDF written: {0}</source>
        <translation>标定板 PDF 已写入：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="676"/>
        <source>Choose LEFT verification image</source>
        <translation>选择左相机验证图像</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="681"/>
        <source>Choose RIGHT verification image</source>
        <translation>选择右相机验证图像</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="690"/>
        <source>Verification failed: {0}</source>
        <translation>验证失败：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="696"/>
        <source>Verify: pitch {0:.4f} mm vs {1:g} mm — scale error {2:.3%}, plane RMS {3:.4f} mm</source>
        <translation>验证：间距 {0:.4f} mm 对比 {1:g} mm——尺度误差 {2:.3%}，平面 RMS {3:.4f} mm</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="710"/>
        <source>Save calibration as</source>
        <translation>标定另存为</translation>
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
        <translation>相机 {0}：标定板只覆盖到图像角点半径的 {1:.0%}。在此之外，镜头模型是推测的：两个同样好的拟合在那里最多相差 {2:.2f} px。请补拍标定板靠近图像四角的视图，把感兴趣区域限制在覆盖范围内，或者对低畸变镜头固定 k3。</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="57"/>
        <source>Camera {0}: the board reached {1:.0%} of the image-corner radius; the lens model is fitted only inside that radius.</source>
        <translation>相机 {0}：标定板覆盖到图像角点半径的 {1:.0%}；镜头模型只在这个半径以内拟合。</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="40"/>
        <source>Camera {0}: the board reached {1:.0%} of the image-corner radius. Beyond it the lens model is a guess: two equally good fits differ by up to {2:.2f} px there. With k3 fixed, the corners are right only if the lens has no k3 distortion: add views with the board near the image corners, or keep the region of interest inside the covered area.</source>
        <translation>相机 {0}：标定板只覆盖到图像角点半径的 {1:.0%}。在此之外，镜头模型是推测的：两个同样好的拟合在那里最多相差 {2:.2f} px。固定 k3 后，只有当镜头确实没有 k3 畸变时角点区域才准确：请补拍标定板靠近图像四角的视图，或者把感兴趣区域限制在覆盖范围内。</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="63"/>
        <source>Camera {0}: the residuals follow a pattern the lens model does not explain (binned excess {1:.1f}, fitted field {2:.1f} × noise; about 1 when the model fits), although the board shape is already optimised. A lens the model cannot describe, a board that bends differently from view to view, or detector bias can cause this.</source>
        <translation>相机 {0}：残差呈现镜头模型解释不了的规律（分格超额 {1:.1f}，拟合场 {2:.1f} × 噪声；模型合适时约为 1），尽管标定板形貌已经优化过。可能的原因：模型描述不了的镜头、在不同视图中弯曲程度不同的标定板，或检测偏差。</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="72"/>
        <source>Camera {0}: the residuals follow a pattern the lens model does not explain (binned excess {1:.1f}, fitted field {2:.1f} × noise; about 1 when the model fits). Often the board is the cause (not flat, or its points not exactly where the board description puts them): tick Joint bundle adjustment and Optimize board shape. A lens the model cannot describe or detector bias can also cause this.</source>
        <translation>相机 {0}：残差呈现镜头模型解释不了的规律（分格超额 {1:.1f}，拟合场 {2:.1f} × 噪声；模型合适时约为 1）。常见原因是标定板本身（不平，或者点的实际位置与标定板描述不完全一致）：请勾选“联合光束平差”和“优化标定板形貌”。模型描述不了的镜头或检测偏差也可能导致这种情况。</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="82"/>
        <source>Camera {0}: the extrapolation check was skipped (too few usable views).</source>
        <translation>相机 {0}：外推检查已跳过（可用视图太少）。</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="88"/>
        <source>Camera {0}: the lens-model check was skipped: the points fill only {1} image cells.</source>
        <translation>相机 {0}：镜头模型检查已跳过：标定点只落在 {1} 个图像格子里。</translation>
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
        <translation>从图像标定…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="56"/>
        <source>Run the built-in stereo calibrator on your target photos
(checkerboard / ChArUco / dot grid). Writes an opencv_yaml
file and loads it — the recommended path when you have
calibration images.</source>
        <translation>对您的标定靶照片运行内置立体标定器（棋盘格 / ChArUco / 圆点网格）。
写出 opencv_yaml 文件并加载 — 有标定图像时推荐使用此方式。</translation>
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
        <translation>要导入的标定文件格式。默认 opencv_yaml（内置标定器写出的格式）。
请按来源选择：dice（DICe XML）、matchid（MatchID .caldat）、
opencorr（OpenCorr CSV）、mmc（MultiDIC/MMC .mat）、
matlabcv（MATLAB stereoParams .mat）。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="87"/>
        <source>Import calibration…</source>
        <translation>导入标定…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="90"/>
        <source>Load an existing stereo calibration file in the selected
Format. The status line below shows fx / fy and the baseline
as a sanity check.</source>
        <translation>以所选格式加载已有的立体标定文件。
下方状态行会显示 fx / fy 与基线，用作合理性检查。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="98"/>
        <source>Manual parameters…</source>
        <translation>手动输入参数…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="101"/>
        <source>Type intrinsics and extrinsics by hand (fx, fy, cx, cy,
distortion, R, T) — the fallback when no calibration file
exists. Writes an opencv_yaml file and loads it.</source>
        <translation>手动输入内参与外参（fx、fy、cx、cy、畸变、R、T）
— 没有任何标定文件时的后备方案。写出 opencv_yaml 文件并加载。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="109"/>
        <source>No calibration loaded</source>
        <translation>尚未加载标定</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="153"/>
        <source>Choose calibration file</source>
        <translation>选择标定文件</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="155"/>
        <source>Calibration files (*.xml *.yaml *.yml *.mat *.csv *.txt *.caldat)</source>
        <translation>标定文件 (*.xml *.yaml *.yml *.mat *.csv *.txt *.caldat)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="181"/>
        <source>Error: {0}</source>
        <translation>错误：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="189"/>
        <source>{0}
fx {1:.0f}  fy {2:.0f}  |  baseline {3:.1f} mm</source>
        <translation>{0}
fx {1:.0f}  fy {2:.0f}  |  基线 {3:.1f} mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="195"/>
        <source>calibration loaded: baseline {0:.1f} mm</source>
        <translation>标定已加载：基线 {0:.1f} mm</translation>
    </message>
</context>
<context>
    <name>CameraDropZone</name>
    <message>
        <location filename="../../gui/widgets/camera_drop_zone.py" line="76"/>
        <source>{0} frames</source>
        <translation>{0} 帧</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/camera_drop_zone.py" line="103"/>
        <source>Click to pick this camera&apos;s image folder, or drag the folder here. Both cameras need the same number of frames.</source>
        <translation>点击选择该相机的图像文件夹，或将文件夹拖到此处。两台相机的帧数必须一致。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/camera_drop_zone.py" line="114"/>
        <source>Select image folder</source>
        <translation>选择图像文件夹</translation>
    </message>
</context>
<context>
    <name>CameraRow</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="606"/>
        <source>Camera</source>
        <translation>相机</translation>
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
        <translation>适配</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="96"/>
        <source>Fit the image to the viewport (Ctrl+0)</source>
        <translation>将图像适配到视口 (Ctrl+0)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="103"/>
        <source>Current zoom — click to reset to 100% (1:1 pixels).
Wheel: zoom · Right/middle drag: pan · Space: pan mode</source>
        <translation>当前缩放 — 点击恢复 100%（1:1 像素）。
滚轮：缩放 · 右键/中键拖动：平移 · 空格：平移模式</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="110"/>
        <source>Zoom in (Ctrl+=)</source>
        <translation>放大 (Ctrl+=)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="114"/>
        <source>Zoom out (Ctrl+-)</source>
        <translation>缩小 (Ctrl+-)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="135"/>
        <source>Show Grid</source>
        <translation>显示网格</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="138"/>
        <source>Show the computational mesh preview on the reference view
(left camera, frame 1). Rebuilt live from the current Subset
Step / refinement settings — what you see is the run&apos;s mesh.
Default on; turn off to declutter the canvas.</source>
        <translation>在参考视图（左相机第 1 帧）上显示计算网格预览。
随当前子集步长/加密设置实时重建 — 所见即运行时使用的网格。
默认开启；关闭可让画布更简洁。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="151"/>
        <source>Hovering a mesh node shows its correlation subset window
(the Subset Size box). Needs Show Grid. Use it to judge
whether the subset spans enough speckle texture.</source>
        <translation>悬停在网格节点上时显示其相关子集窗口（子集尺寸框）。
需要先开启“显示网格”。可用来判断子集是否覆盖足够的散斑纹理。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="164"/>
        <source>Switch the canvas to the reconstructed 3D surface (colored by
the selected field, with the camera frusta). Uncheck to return
to the 2D image view. Requires results.</source>
        <translation>将画布切换为重建的 3D 曲面（按所选场变量着色，并显示相机视锥）。
取消勾选可返回 2D 图像视图。需要有结果。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="148"/>
        <source>Show Subset</source>
        <translation>显示子集</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="122"/>
        <source>Show ROI</source>
        <translation>显示 ROI</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="125"/>
        <source>Show the drawn region of interest (blue) and refinement zones
on the reference view (left camera, frame 1). Turned off when
an analysis finishes so the results are not tinted; drawing
with an ROI or brush tool turns it back on.</source>
        <translation>在参考视图（左相机第 1 帧）上显示绘制的感兴趣区域（蓝色）
和细化区域。分析完成时自动关闭，
以免结果被染上颜色；使用 ROI 或画笔工具
绘制时会重新打开。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="161"/>
        <source>3D View</source>
        <translation>3D 视图</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="351"/>
        <source>Load images before importing an ROI mask</source>
        <translation>请先加载图像，再导入 ROI 掩膜</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="356"/>
        <source>Could not import the mask: {0}</source>
        <translation>无法导入掩膜：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="359"/>
        <source>ROI mask imported from {0}</source>
        <translation>已从 {0} 导入 ROI 掩膜</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="364"/>
        <source>No ROI mask to save — draw one first</source>
        <translation>没有可保存的 ROI 掩膜——请先绘制</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="372"/>
        <source>Save Mask</source>
        <translation>保存掩模</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="372"/>
        <source>PNG image (*.png)</source>
        <translation>PNG 图像 (*.png)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="379"/>
        <source>Could not save the mask: {0}</source>
        <translation>无法保存掩膜：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="382"/>
        <source>ROI mask saved to {0}</source>
        <translation>ROI 掩膜已保存到 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="584"/>
        <source>Analysis produced no valid points — nothing to display. See the log.</source>
        <translation>分析未产生任何有效点——没有可显示的内容。请查看日志。</translation>
    </message>
</context>
<context>
    <name>CanvasRenderMixin</name>
    <message>
        <location filename="../../gui/panels/canvas_render.py" line="68"/>
        <source>Could not map the ROI into the right camera: {0}</source>
        <translation>无法将 ROI 映射到右相机：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_render.py" line="207"/>
        <source>3D view — run an analysis to see the reconstructed surface.</source>
        <translation>3D 视图 — 运行分析后即可查看重建曲面。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_render.py" line="214"/>
        <source>Selected field is not available.</source>
        <translation>所选场变量不可用。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_render.py" line="405"/>
        <source>Could not draw the overlay: {0}</source>
        <translation>无法绘制叠加层：{0}</translation>
    </message>
</context>
<context>
    <name>CanvasToolsMixin</name>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="55"/>
        <source>Starting points cleared</source>
        <translation>已清除种子点</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="81"/>
        <source>Starting points are placed on the LEFT camera, frame 1 — switch there to add a point</source>
        <translation>种子点只能放置在左相机第 1 帧——请切换到该视图后再添加</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="92"/>
        <source>Starting point {0} placed at ({1}, {2})</source>
        <translation>种子点 {0} 已放置于 ({1}, {2})</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="112"/>
        <source>Starting point removed at ({0}, {1})</source>
        <translation>已移除位于 ({0}, {1}) 的种子点</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="170"/>
        <source>Fit</source>
        <translation>适配</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="172"/>
        <source>Zoom to 100%</source>
        <translation>缩放至 100%</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="175"/>
        <source>Copy image to clipboard</source>
        <translation>复制图像到剪贴板</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="178"/>
        <source>Clear ROI</source>
        <translation>清除 ROI</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="181"/>
        <source>Clear seed points</source>
        <translation>清除种子点</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="191"/>
        <source>Canvas image copied to the clipboard</source>
        <translation>画布图像已复制到剪贴板</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="206"/>
        <source>1. Drop the left/right camera folders in the sidebar
2. Calibrate or import calibration
3. Draw the ROI and Run</source>
        <translation>1. 将左/右相机文件夹拖入侧边栏
2. 标定或导入标定
3. 绘制 ROI 并运行</translation>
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
        <translation>初始猜测</translation>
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
        <translation>FFT（未放置种子点）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="81"/>
        <source>Local DIC</source>
        <translation>Local DIC</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="84"/>
        <source>Starting Point</source>
        <translation>种子点</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="85"/>
        <source>Previous frame</source>
        <translation>上一帧</translation>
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
        <translation>累积式</translation>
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
        <translation>复制全部</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/console_log3d.py" line="44"/>
        <source>Save log to file…</source>
        <translation>将日志保存到文件…</translation>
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
        <translation>NumPy 归档 (.npz)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="54"/>
        <source>MATLAB (.mat)</source>
        <translation>MATLAB (.mat)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="56"/>
        <source>CSV (one file per frame)</source>
        <translation>CSV（每帧一个文件）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="57"/>
        <source>PLY point clouds (per frame)</source>
        <translation>PLY 点云（逐帧）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="58"/>
        <source>VTU mesh series (ParaView)</source>
        <translation>VTU 网格序列（ParaView）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="61"/>
        <source>✓ Parameters file (JSON) always exported</source>
        <translation>✓ 参数文件（JSON）始终会被导出</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="68"/>
        <source>Displacement</source>
        <translation>位移</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="72"/>
        <source>Strain</source>
        <translation>应变</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="79"/>
        <source>3D points, reprojection error, and source flags are always exported.</source>
        <translation>3D 点、重投影误差与来源标记始终会被导出。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="88"/>
        <source>Export Data</source>
        <translation>导出数据</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="105"/>
        <source>Select:</source>
        <translation>选择：</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="108"/>
        <source>All</source>
        <translation>全选</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="109"/>
        <source>None</source>
        <translation>全不选</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="158"/>
        <source>Choose an output folder first.</source>
        <translation>请先选择输出文件夹。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="189"/>
        <source>Wrote: {0}</source>
        <translation>已写入：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="193"/>
        <source>Export cancelled — kept: {0}</source>
        <translation>导出已取消 — 已保留：{0}</translation>
    </message>
</context>
<context>
    <name>DetectionFilesMixin</name>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="263"/>
        <source>Save detections</source>
        <translation>保存检测结果</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="265"/>
        <location filename="../../gui/dialogs/calibration_support.py" line="295"/>
        <source>NumPy detections (*.npz)</source>
        <translation>NumPy 检测结果 (*.npz)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="279"/>
        <source>Detections saved: {0}</source>
        <translation>检测结果已保存：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="293"/>
        <source>Load detections</source>
        <translation>加载检测结果</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="317"/>
        <source>Loaded {0} detection pairs — Recalibrate re-solves without re-detecting</source>
        <translation>已加载 {0} 组检测结果——点击重新标定即可免检测重解</translation>
    </message>
</context>
<context>
    <name>DetectionZoomDialog</name>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="331"/>
        <source>Detection preview — pair {0}</source>
        <translation>检测预览 — 图像对 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="340"/>
        <source>Wheel: zoom · Right/middle drag: pan</source>
        <translation>滚轮：缩放 · 右键/中键拖动：平移</translation>
    </message>
</context>
<context>
    <name>ExportDialog</name>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="145"/>
        <source>Export Results</source>
        <translation>导出结果</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="152"/>
        <source>OUTPUT FOLDER</source>
        <translation>输出文件夹</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="155"/>
        <source>Select output folder…</source>
        <translation>选择输出文件夹…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="157"/>
        <source>Browse…</source>
        <translation>浏览…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="158"/>
        <source>Choose the folder all exports are written into</source>
        <translation>选择所有导出内容写入的文件夹</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="161"/>
        <source>Open Folder</source>
        <translation>打开文件夹</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="162"/>
        <source>Open the output folder in the file explorer</source>
        <translation>在文件资源管理器中打开输出文件夹</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="174"/>
        <source>Data</source>
        <translation>数据</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="175"/>
        <source>Images</source>
        <translation>图像</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="176"/>
        <source>Animation</source>
        <translation>动画</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="177"/>
        <source>Preview &amp; Colorbar</source>
        <translation>预览与色条</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="178"/>
        <source>3D View</source>
        <translation>3D 视图</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="182"/>
        <source>Numeric results: field-selective NPZ / MAT / CSV tables plus PLY / VTU meshes for external tools.</source>
        <translation>数值结果：可按场变量选择的 NPZ / MAT / CSV 表格，以及供外部工具使用的 PLY / VTU 网格。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="186"/>
        <source>Rendered per-camera field overlays as PNG images, one per frame, using the Preview &amp; Colorbar style.</source>
        <translation>按相机渲染的场叠加图 PNG 图像（每帧一张），使用“预览与色条”样式。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="190"/>
        <source>GIF / MP4 animations of the field overlay across frames, using the Preview &amp; Colorbar style.</source>
        <translation>场叠加图跨帧的 GIF / MP4 动画，使用“预览与色条”样式。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="194"/>
        <source>WYSIWYG style source: the colorbar and margins configured here are used by every Images / Animation export.</source>
        <translation>所见即所得的样式来源：此处配置的色条与边距将用于所有图像/动画导出。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="484"/>
        <source>Export Running</source>
        <translation>导出进行中</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="485"/>
        <source>An export is still running — cancel it and close?</source>
        <translation>仍有导出任务在运行 — 取消并关闭？</translation>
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
        <translation>文件夹不存在：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="210"/>
        <source>Close</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="198"/>
        <source>Offscreen renders of the 3D surface as images, a deforming animation or a turntable, from your current 3D view.</source>
        <translation>3D 曲面的离屏渲染，可导出为图像、变形动画或环绕动画，使用您当前的 3D 视角。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="508"/>
        <source>Choose output folder</source>
        <translation>选择输出文件夹</translation>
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
        <translation>导出已取消 — 已保留 {0} 个文件</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="289"/>
        <source>(the unfinished animation was deleted)</source>
        <translation>（未完成的动画已删除）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="296"/>
        <source>Nothing was written: no data to draw for {0}.</source>
        <translation>未写入任何文件：{0} 没有可绘制的数据。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="299"/>
        <source>Nothing was written — the export produced no files.</source>
        <translation>未写入任何文件 — 导出没有生成文件。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="307"/>
        <source>{0} frame(s) had no data to draw ({1})</source>
        <translation>{0} 帧没有可绘制的数据（{1}）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="313"/>
        <source>no data for {0}</source>
        <translation>{0} 没有数据</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="317"/>
        <source>the right-camera ROI could not be derived; the tracked area was used</source>
        <translation>无法推算右相机的 ROI；已改用跟踪区域</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="278"/>
        <source>Error: {0}</source>
        <translation>错误：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="282"/>
        <source>Wrote {0} file(s)</source>
        <translation>已写入 {0} 个文件</translation>
    </message>
</context>
<context>
    <name>ExportTabs</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="625"/>
        <source>Full resolution</source>
        <translation>原始分辨率</translation>
    </message>
</context>
<context>
    <name>FieldRow</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="420"/>
        <source>Auto</source>
        <translation>自动</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="421"/>
        <source>Auto range</source>
        <translation>自动范围</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="436"/>
        <source>Opacity</source>
        <translation>不透明度</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="437"/>
        <source>Field opacity (0 = transparent, 1 = fully opaque)</source>
        <translation>场变量不透明度（0 = 透明，1 = 完全不透明）</translation>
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
        <translation>U — 世界坐标系沿 X 的位移（左相机 +X，图像向右），单位 mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="72"/>
        <source>V — world-frame displacement along Y (left camera&apos;s +Y, image down), in mm</source>
        <translation>V — 世界坐标系沿 Y 的位移（左相机 +Y，图像向下），单位 mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="75"/>
        <source>W — world-frame displacement along Z (left camera&apos;s optical axis, toward the scene): out-of-plane motion, in mm</source>
        <translation>W — 世界坐标系沿 Z 的位移（左相机光轴，指向场景）：离面运动，单位 mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="78"/>
        <source>|D| — displacement magnitude √(U²+V²+W²), in mm</source>
        <translation>|D| — 位移幅值 √(U²+V²+W²)，单位 mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="80"/>
        <location filename="../../gui/widgets/field_selector.py" line="107"/>
        <source>Velocity — per-node speed |D(k) − D(k−1)| × frame rate, in the display unit per second. Depends on the frame rate set in the UNITS section; frame 1 has no predecessor (empty).</source>
        <translation>速度 — 每节点速率 |D(k) − D(k−1)| × 帧率，以每秒显示单位表示。取决于 UNITS 区域中设置的帧率；第 1 帧没有前一帧（显示为空）。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="103"/>
        <source>Run an analysis first — velocity needs results.</source>
        <translation>请先运行分析 — 速度场需要结果。</translation>
    </message>
</context>
<context>
    <name>FrameMasksSection3D</name>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="65"/>
        <source>Per-frame masks</source>
        <translation>逐帧掩膜</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="69"/>
        <source>Optional: one mask image per frame (non-zero = valid), for
specimens whose valid region changes, e.g. a crack or a
boundary that moves. Without them the ROI of frame 1 is used
for every frame.</source>
        <translation>可选：每帧一张掩膜图像（非零 = 有效），用于
有效区域会变化的试样，例如裂纹或
移动的边界。不提供时，所有帧都使用
第 1 帧的 ROI。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="83"/>
        <source>Import…</source>
        <translation>导入…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="84"/>
        <source>Choose the folder holding this camera&apos;s mask images</source>
        <translation>选择存放该相机掩膜图像的文件夹</translation>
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
        <translation>{0}：{1} 张掩膜</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="106"/>
        <source>{0}: none</source>
        <translation>{0}：无</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="114"/>
        <source>Choose the mask folder</source>
        <translation>选择掩膜文件夹</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="128"/>
        <source>Masks not imported for the {0} camera: {1}</source>
        <translation>{0}相机的掩膜未导入：{1}</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="142"/>
        <source>{0} camera: {1} per-frame masks from {2}</source>
        <translation>{0}相机：从 {2} 载入 {1} 张逐帧掩膜</translation>
    </message>
</context>
<context>
    <name>FrameNavigator3D</name>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="45"/>
        <source>Previous frame (←)</source>
        <translation>上一帧 (←)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="52"/>
        <location filename="../../gui/widgets/frame_navigator.py" line="160"/>
        <source>Play animation (Space)</source>
        <translation>播放动画 (Space)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="59"/>
        <source>Next frame (→)</source>
        <translation>下一帧 (→)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="68"/>
        <source>Playback speed (frames per second). Default 2 fps.</source>
        <translation>播放速度（帧/秒）。默认 2 fps。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="153"/>
        <source>Pause animation (Space)</source>
        <translation>暂停动画 (Space)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="175"/>
        <source>FRAME {0}/{1}</source>
        <translation>帧 {0}/{1}</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="177"/>
        <source>FRAME 0/0</source>
        <translation>帧 0/0</translation>
    </message>
</context>
<context>
    <name>FrameRangeRow</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="656"/>
        <source>All frames</source>
        <translation>所有帧</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="660"/>
        <source>From frame</source>
        <translation>起始帧</translation>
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
        <translation>三个点几乎共线——请沿圆周分散选取</translation>
    </message>
</context>
<context>
    <name>ImagesTab</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="55"/>
        <source>Fields</source>
        <translation>场变量</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="75"/>
        <source>Format</source>
        <translation>格式</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="84"/>
        <source>JPEG quality</source>
        <translation>JPEG 质量</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="91"/>
        <source>Resolution (long edge)</source>
        <translation>分辨率（长边）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="100"/>
        <source>Include colorbar</source>
        <translation>包含色条</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="105"/>
        <source>Background</source>
        <translation>背景</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="119"/>
        <source>Export Images</source>
        <translation>导出图像</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="130"/>
        <source>Load an image sequence first (open the project in the main window).</source>
        <translation>请先加载图像序列（在主窗口中打开项目）。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="156"/>
        <source>Choose an output folder first.</source>
        <translation>请先选择输出文件夹。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="160"/>
        <source>No fields enabled.</source>
        <translation>未启用任何场变量。</translation>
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
        <translation>种子点</translation>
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
        <translation>在左相机第 1 帧上点击一个或多个点——每个连通的 ROI 区域至少一个。
每个点的邻域会自动匹配到右相机（立体偏移）以及第 2 帧（运动种子），
随后将一阶变形场传播到每个网格节点——无需调整搜索参数。适合宽基线
立体、首帧大位移或不连续场。若未放置种子点，运行时将回退为 FFT。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="94"/>
        <location filename="../../gui/widgets/init_guess_section.py" line="192"/>
        <source>Place points…</source>
        <translation>放置种子点…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="98"/>
        <source>Enter placement mode on the canvas. Left-click the LEFT camera,
frame 1 to ADD a point; right-click removes the nearest; Esc exits.</source>
        <translation>进入画布放置模式。在左相机第 1 帧上左键单击以添加一个点；
右键单击移除最近的点；按 Esc 退出。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="103"/>
        <source>Auto-place</source>
        <translation>自动放置</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="106"/>
        <source>Place one Starting Point automatically, deep inside the ROI on
the LEFT camera, frame 1. Add more by hand for disconnected
regions or strongly varying motion.</source>
        <translation>在左相机第 1 帧的 ROI 内部深处
自动放置一个种子点。对不连通区域或
运动变化剧烈的情况，请再手动添加。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="113"/>
        <source>Remove all Starting Points</source>
        <translation>移除所有种子点</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="122"/>
        <source>FFT (cross-correlation)</source>
        <translation>FFT（互相关）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="125"/>
        <source>Full-grid FFT cross-correlation seeds every frame&apos;s temporal
match; the search radius is the Temporal Search parameter.
The frame-1 left-right match does not use FFT: without a
Starting Point, probe patches matched along the epipolar lines
centre its search.</source>
        <translation>全网格 FFT 互相关为每一帧的时序匹配提供初值；
搜索半径即“时序搜索”参数。
第一帧的左右匹配不使用 FFT：没有种子点时，
由沿极线匹配的探测块确定其搜索中心。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="135"/>
        <source>Previous frame</source>
        <translation>上一帧</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="138"/>
        <source>Start every frame from the previous frame&apos;s solution — no
cross-correlation at all. Fastest; can silently freeze on large
motion or decorrelation — the validity gate will flag affected
frames.</source>
        <translation>每一帧都从上一帧的解开始——完全不做互相关。
速度最快；在大位移或散斑退相关时可能静默冻结——
有效性门控会标记受影响的帧。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="192"/>
        <source>Placing… (click to exit)</source>
        <translation>放置中…（再次点击退出）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="234"/>
        <source>No point placed: the run finds the stereo offset from probe patches and seeds frame 1 by FFT. Place a point (or Auto-place) for large first-frame motion.</source>
        <translation>未放置种子点：运行时将用探测子区确定立体偏移，并用 FFT 初始化第 1 帧。若第 1 帧运动较大，请放置一个点（或自动放置）。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="241"/>
        <location filename="../../gui/widgets/init_guess_section.py" line="274"/>
        <source>{0} point(s) placed</source>
        <translation>已放置 {0} 个种子点</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="277"/>
        <source>{0} point(s) · {1}/{2} regions ready</source>
        <translation>{0} 个种子点 · {1}/{2} 个区域就绪</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="284"/>
        <source>{0} point(s) · {1}/{2} regions seeded — rest auto-seeded at run</source>
        <translation>{0} 个种子点 · 已布种 {1}/{2} 个区域——其余将在运行时自动布种</translation>
    </message>
</context>
<context>
    <name>Issues</name>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="220"/>
        <location filename="../../gui/issue_text.py" line="30"/>
        <source>left camera</source>
        <translation>左相机</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="222"/>
        <location filename="../../gui/issue_text.py" line="31"/>
        <source>right camera</source>
        <translation>右相机</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="39"/>
        <source>calibration file not set</source>
        <translation>未设置标定文件</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="42"/>
        <source>left/right sequences not set</source>
        <translation>未设置左/右图像序列</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="45"/>
        <source>need at least 2 frames</source>
        <translation>至少需要 2 帧</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="46"/>
        <source>ROI not set</source>
        <translation>未设置 ROI</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="47"/>
        <source>ROI is empty (xmin&lt;xmax, ymin&lt;ymax required)</source>
        <translation>ROI 为空（需 xmin&lt;xmax 且 ymin&lt;ymax）</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="50"/>
        <source>left and right sequences use the same image files</source>
        <translation>左右序列使用了相同的图像文件</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="66"/>
        <source>sequence length mismatch: {0} vs {1}</source>
        <translation>序列长度不匹配：左 {0} 帧，右 {1} 帧</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="70"/>
        <source>calibration file cannot be read: {0}</source>
        <translation>无法读取标定文件：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="74"/>
        <source>{0}: image not readable: {1}</source>
        <translation>{0}：无法读取图像：{1}</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="78"/>
        <source>{0}: frame sizes differ ({1} vs {2})</source>
        <translation>{0}：帧尺寸不一致（{1} 与 {2}）</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="82"/>
        <source>ROI mask is {0} but the images are {1}: redraw or import it again</source>
        <translation>ROI 掩膜为 {0}，而图像为 {1}：请重新绘制或重新导入</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="88"/>
        <source>{0}: the calibration was made for {1} images, but the images are {2}. Use the calibration of this setup (binned or cropped images need their own calibration).</source>
        <translation>{0}：标定是针对 {1} 的图像做的，但这些图像为 {2}。请使用本套装置的标定（像素合并或裁剪过的图像需要各自的标定）。</translation>
    </message>
</context>
<context>
    <name>LeftSidebar3D</name>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="83"/>
        <source>IMAGES</source>
        <translation>图像</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="90"/>
        <source>Drop LEFT camera
folder or click</source>
        <translation>拖入左相机文件夹
或点击选择</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="91"/>
        <source>Drop RIGHT camera
folder or click</source>
        <translation>拖入右相机文件夹
或点击选择</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="96"/>
        <source>Natural Sort (1, 2, …, 10)</source>
        <translation>自然排序 (1, 2, …, 10)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="99"/>
        <source>Sort file names numerically (img2 before img10). Default on; turn off for strict alphabetical order. Applies to the next folder load.</source>
        <translation>按数字大小排序文件名（img2 在 img10 之前）。默认开启；关闭则使用严格字母序。对下一次加载的文件夹生效。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="117"/>
        <location filename="../../gui/panels/left_sidebar.py" line="716"/>
        <source>No images loaded</source>
        <translation>尚未加载图像</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="143"/>
        <source>CALIBRATION</source>
        <translation>标定</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="147"/>
        <source>WORKFLOW TYPE</source>
        <translation>工作流类型</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="154"/>
        <source>INITIAL GUESS</source>
        <translation>初始猜测</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="158"/>
        <source>REGION OF INTEREST</source>
        <translation>感兴趣区域</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="162"/>
        <source>PARAMETERS</source>
        <translation>参数</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="166"/>
        <source>ADVANCED</source>
        <translation>高级</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="232"/>
        <source>Incremental: each frame is compared to the previous reference frame.
Suitable for large accumulated deformation, required for large rotations.

Accumulative: every frame is compared to frame 1.
Accurate for small, monotonic deformation only.</source>
        <translation>增量式：每帧与前一个参考帧比较。
适用于大量累积变形，大旋转场景必须使用。

累积式：每帧都与第 1 帧比较。
仅适用于小的、单调的变形。</translation>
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
        <translation>Local DIC：独立子集匹配（IC-GN）。速度快，
保留局部锐利特征。适合小变形
或高质量图像。

AL-DIC：全局 FEM 正则化的增广拉格朗日方法。
强制子集间的位移相容性。适合大变形、
噪声图像，或对应变精度要求高的场景。</translation>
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
        <translation>包围盒：未设置</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="363"/>
        <source>bbox: {0}–{1}, {2}–{3} px</source>
        <translation>包围盒：{0}–{1}，{2}–{3} 像素</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="383"/>
        <source>IC-GN subset window size in pixels (odd number). Default 33.
Larger = more robust on sparse speckle, smoother fields;
smaller = finer spatial detail but noisier. The subset must
span several speckles.</source>
        <translation>IC-GN 子集窗口尺寸（像素，奇数）。默认 33。
更大 = 对稀疏散斑更稳健、场更平滑；更小 = 空间细节更精细但噪声更大。
子集必须覆盖若干散斑。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="227"/>
        <source>Accumulative</source>
        <translation>累积式</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="228"/>
        <source>Incremental</source>
        <translation>增量式</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="239"/>
        <source>Tracking Mode</source>
        <translation>追踪模式</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="318"/>
        <source>Draw on the LEFT camera, frame 1 — all later frames and the right camera follow from it.</source>
        <translation>在左相机第 1 帧上绘制——所有后续帧与右相机都由它推算。</translation>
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
        <translation>节点间距（像素，2 的幂）。默认 16。更小 = 测量网格更密、运行更久；
更大 = 更快但场更粗糙。通常取子集尺寸的 1/4 到 1/2。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="402"/>
        <source>Subset Step</source>
        <translation>子集步长</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="408"/>
        <source>Stereo Search</source>
        <translation>立体搜索</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="417"/>
        <source>off</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="427"/>
        <source>Epipolar Band</source>
        <translation>极线带</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="440"/>
        <source>Temporal Search</source>
        <translation>时序搜索</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="446"/>
        <source>Mesh refinement</source>
        <translation>网格加密</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="453"/>
        <source>Refine at mask boundaries (holes)</source>
        <translation>在掩膜边界（孔洞）处加密</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="456"/>
        <source>Quadtree-subdivide mesh elements crossing interior mask
holes so the mesh hugs the hole edges. Default off (uniform
grid); enable when the ROI mask has cut-outs whose rims you
care about.</source>
        <translation>对穿过掩膜内部孔洞的网格单元做四叉树细分，使网格贴合孔洞边缘。
默认关闭（均匀网格）；当 ROI 掩膜有需要关注边缘的挖空时可启用。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="463"/>
        <source>Refine at ROI edges</source>
        <translation>在 ROI 边缘处加密</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="466"/>
        <source>Quadtree-subdivide mesh elements along the outer ROI
boundary. Default off; enable for curved / irregular ROI
outlines where the uniform grid staircases.</source>
        <translation>沿 ROI 外边界对网格单元做四叉树细分。
默认关闭；ROI 轮廓弯曲/不规则、均匀网格出现锯齿时可启用。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="478"/>
        <source>How aggressively refined elements shrink: the minimum element
is step / 2^level. Default 1 (light); 3 is heavy — finer
boundary detail but many more nodes and a slower run.</source>
        <translation>控制加密单元缩小的程度：最小单元为 step / 2^level。
默认 1（轻度）；3 为重度 — 边界细节更精细，但节点大幅增加、运行更慢。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="483"/>
        <source>Refinement Level</source>
        <translation>加密级别</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="610"/>
        <source>Half-width (pixels) of the temporal FFT integer search that seeds
each per-frame match. Set comfortably larger than the expected
inter-frame motion; with Auto-expand on (default) the engine can
still grow the search past this on a boundary-clipped peak.</source>
        <translation>时序 FFT 整数搜索的半宽（像素），用于为每一帧的匹配提供初值。
请设置为明显大于预期的帧间运动；当“自动扩大”开启（默认）时，
峰值触及搜索边界时引擎仍可将搜索范围扩大到超过此值。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="626"/>
        <source>Current images: the engine starts the FFT search clamped to
{0} px (max(10, min(H, W) / 4 - subset)); Auto-expand can grow
it to {1} px (max(32, min(H, W) / 2)) on clipped peaks.</source>
        <translation>当前图像：引擎在运行开始时会将 FFT 搜索限制为 {0} px
（max(10, min(H, W) / 4 - 子区)）；当峰值被截断时，“自动扩大”
可将其增大到 {1} px（max(32, min(H, W) / 2)）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="622"/>
        <source>Current images: values above {0} px cannot widen the search
(the window is clamped at the image borders).</source>
        <translation>当前图像：超过 {0} px 的取值无法再扩大搜索
（搜索窗口在图像边界处被裁剪）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="268"/>
        <source>Extra filters (correlation, outliers)</source>
        <translation>额外过滤（相关性、离群点）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="271"/>
        <source>Post-run filters: drop points whose correlation (ZNSSD),
reprojection error or 3D-outlier distance is too poor.
Default off (keep every tracked point); enable for noisy
data when a few bad points pollute the fields. The log
reports how many points each filter removed.</source>
        <translation>运行后过滤：剔除相关性（ZNSSD）、重投影误差
或三维离群距离过差的点。
默认关闭（保留所有跟踪点）；数据噪声大、少数坏点
污染场时可开启。日志会报告
每个过滤器剔除的点数。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="420"/>
        <source>Epipolar band: the left-to-right match is searched only within
this many pixels of the line the calibration predicts for each
node, over the Stereo Search distance along it, so a look-alike
off the line cannot be picked. Default 15 px; never narrower
than the Epipolar limit; 0 searches a square window instead.</source>
        <translation>极线带：左右匹配只在标定为每个节点预测的极线
两侧这么多像素以内搜索，沿极线方向的范围为
立体搜索距离，因此极线外的相似纹理不会被误选。
默认 15 px；不会窄于极线限制；为 0 时改用
正方形窗口搜索。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="604"/>
        <source>How far (pixels) the left-to-right stereo match searches around
each node&apos;s expected position: along the epipolar line, or in a
square window when the Epipolar Band is off. Set it larger than
the error expected in that position.</source>
        <translation>左右立体匹配在每个节点的预期位置周围搜索的
距离（像素）：沿极线方向搜索；极线带关闭时
在正方形窗口内搜索。应大于该预期位置可能的误差。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="648"/>
        <source>Inactive with the current Initial Guess / Tracking Mode: with
Previous frame in Accumulative mode every frame starts from the
previous result and no FFT runs, so this control has no effect.</source>
        <translation>在当前的初值 / 跟踪模式下不起作用：累积式模式下选择上一帧时，
每一帧都从上一帧的结果开始，不运行 FFT，
因此此设置没有作用。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="663"/>
        <source>No images found in {0}</source>
        <translation>在 {0} 中未找到图像</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="671"/>
        <source>left camera</source>
        <translation>左相机</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="671"/>
        <source>right camera</source>
        <translation>右相机</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="674"/>
        <source>This folder holds both cameras ({0}): using its {1} images for the {2}</source>
        <translation>该文件夹包含两个相机的图像（{0}）：将其中 {1} 张用于{2}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="685"/>
        <source>{0}: {1} images from {2}</source>
        <translation>{0}：从 {2} 载入 {1} 张图像</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="721"/>
        <source>Paired: {0} frames per camera</source>
        <translation>已配对：每相机 {0} 帧</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="727"/>
        <source>Mismatch: {0} left vs {1} right</source>
        <translation>数量不匹配：左 {0} 帧，右 {1} 帧</translation>
    </message>
</context>
<context>
    <name>MainMenuMixin</name>
    <message>
        <location filename="../../gui/main_menu.py" line="58"/>
        <source>&amp;File</source>
        <translation>文件(&amp;F)</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="60"/>
        <source>New Project</source>
        <translation>新建项目</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="66"/>
        <source>Open Project…</source>
        <translation>打开项目…</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="73"/>
        <source>Recent Projects</source>
        <translation>最近的项目</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="79"/>
        <source>Save Project</source>
        <translation>保存项目</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="84"/>
        <source>Save Project As…</source>
        <translation>项目另存为…</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="94"/>
        <source>Associate .aldic3d files with pyALDIC-3D…</source>
        <translation>将 .aldic3d 文件关联到 pyALDIC-3D…</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="97"/>
        <source>Register .aldic3d so double-clicking a project file opens pyALDIC-3D (current user only, no admin rights needed).</source>
        <translation>注册 .aldic3d 关联后，双击项目文件即可在 pyALDIC-3D 中打开（仅当前用户，无需管理员权限）。</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="105"/>
        <source>Quit</source>
        <translation>退出</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="113"/>
        <source>&amp;Help</source>
        <translation>帮助(&amp;H)</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="114"/>
        <source>User Guide</source>
        <translation>用户手册</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="118"/>
        <source>Keyboard Shortcuts</source>
        <translation>键盘快捷键</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="121"/>
        <source>About pyALDIC-3D</source>
        <translation>关于 pyALDIC-3D</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="132"/>
        <source>&amp;Settings</source>
        <translation>设置(&amp;S)</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="133"/>
        <location filename="../../gui/main_menu.py" line="180"/>
        <source>Language</source>
        <translation>语言</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="157"/>
        <location filename="../../gui/main_menu.py" line="163"/>
        <source>File Association</source>
        <translation>文件关联</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="158"/>
        <source>Could not register the .aldic3d association: {0}</source>
        <translation>无法注册 .aldic3d 关联：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="165"/>
        <source>Done — double-clicking a .aldic3d file now opens it in pyALDIC-3D (registered for the current user).</source>
        <translation>完成 — 现在双击 .aldic3d 文件即可在 pyALDIC-3D 中打开（已为当前用户注册）。</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="174"/>
        <source>The interface language changes to {0} after pyALDIC-3D restarts.</source>
        <translation>重新启动 pyALDIC-3D 后，界面语言将切换为 {0}。</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="188"/>
        <source>Could not open a web browser. The user guide is at {0}</source>
        <translation>无法打开网页浏览器。用户手册位于 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="214"/>
        <source>(not reachable)</source>
        <translation>（无法访问）</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="220"/>
        <source>No recent projects</source>
        <translation>暂无最近项目</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="224"/>
        <source>Clear list</source>
        <translation>清空列表</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="232"/>
        <source>The project file is not reachable right now: {0}</source>
        <translation>暂时无法访问项目文件：{0}</translation>
    </message>
</context>
<context>
    <name>MainWindow3D</name>
    <message>
        <location filename="../../gui/main_window.py" line="144"/>
        <source>pyALDIC-3D ready</source>
        <translation>pyALDIC-3D 已就绪</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="185"/>
        <source>Run an analysis first — there are no results to post-process</source>
        <translation>请先运行分析——目前没有可后处理的结果</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="217"/>
        <source>Strain window available — open it from the sidebar</source>
        <translation>应变窗口已就绪 — 可从侧边栏打开</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="279"/>
        <location filename="../../gui/main_window.py" line="297"/>
        <source>Analysis Running</source>
        <translation>分析正在运行</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="280"/>
        <source>An analysis is running — cancel it and quit?</source>
        <translation>有分析正在运行——取消并退出？</translation>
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
        <translation>分析正在运行——要取消它并切换项目吗？</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="332"/>
        <source>Unsaved Changes</source>
        <translation>未保存的更改</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="333"/>
        <source>The project has unsaved changes. Save them before continuing?</source>
        <translation>项目有未保存的更改。是否在继续前保存？</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="340"/>
        <source>Save</source>
        <translation>保存</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="341"/>
        <source>Discard</source>
        <translation>放弃</translation>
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
        <translation>已切换到左相机第 1 帧以编辑 ROI</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="368"/>
        <source>Load images first, then draw the region of interest</source>
        <translation>请先加载图像，再绘制感兴趣区域</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="381"/>
        <source>Load images first, then place a starting point</source>
        <translation>请先加载图像，再放置种子点</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="399"/>
        <source>Starting points are already placed; clear them to auto-place</source>
        <translation>已放置种子点；如需自动放置，请先清除</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="405"/>
        <source>Draw the ROI first: the point is placed inside it</source>
        <translation>请先绘制 ROI：该点会放在 ROI 内部</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="412"/>
        <source>Starting point placed automatically at ({0:.0f}, {1:.0f})</source>
        <translation>已自动放置种子点于 ({0:.0f}, {1:.0f})</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="420"/>
        <source>Load images first, then use the brush</source>
        <translation>请先加载图像，再使用画笔</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="507"/>
        <source>Loading project…</source>
        <translation>正在加载项目…</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="509"/>
        <source>Could not open the project: {0}</source>
        <translation>无法打开项目：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="512"/>
        <source>Could not open the project:
{0}

{1}</source>
        <translation>无法打开项目：
{0}

{1}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="524"/>
        <source>Opened {0}</source>
        <translation>已打开 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="547"/>
        <source>Open cancelled: {0}</source>
        <translation>已取消打开：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="554"/>
        <source>Camera {0}: {1} image(s) not found (was {2}). Results stay viewable and exportable; running again needs the images.</source>
        <translation>相机 {0}：找不到 {1} 张图像（原位置 {2}）。结果仍可查看和导出；重新运行需要这些图像。</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="561"/>
        <source>Relocated {0} camera-{1} images: {2} -&gt; {3}</source>
        <translation>已重新定位相机 {1} 的 {0} 张图像：{2} -&gt; {3}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="568"/>
        <source>Calibration file found at {0}</source>
        <translation>已在 {0} 找到标定文件</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="575"/>
        <source>The calibration file was not found; using the copy saved in the project: {0}</source>
        <translation>未找到标定文件；改用项目中保存的副本：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="579"/>
        <source>The rigid motion was not removed (the results are shown as measured): {0}</source>
        <translation>未去除刚体运动（结果按测量值显示）：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="591"/>
        <source>Images Not Found</source>
        <translation>找不到图像</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="594"/>
        <source>Some of this project&apos;s images cannot be found. Open it anyway? Results stay viewable and exportable; running again needs the images.</source>
        <translation>找不到本项目的部分图像。仍要打开吗？结果仍可查看和导出；重新运行需要这些图像。</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="600"/>
        <source>Open anyway</source>
        <translation>仍然打开</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="609"/>
        <location filename="../../gui/main_window.py" line="619"/>
        <source>Locate Images</source>
        <translation>定位图像</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="611"/>
        <source>The selected folder does not contain this project&apos;s camera {0} frames. Pick the folder holding the original image files, or cancel to abort opening.</source>
        <translation>所选文件夹中不包含本项目相机 {0} 的图像帧。请选择存放原始图像文件的文件夹，或取消以中止打开。</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="621"/>
        <source>The image folder saved with this project was not found:
{0}

Select the folder that now contains the camera {1} frames (file names must match).</source>
        <translation>随项目保存的图像文件夹未找到：
{0}

请选择当前存放相机 {1} 图像帧的文件夹（文件名必须一致）。</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="628"/>
        <source>Locate images for camera {0}</source>
        <translation>定位相机 {0} 的图像</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="670"/>
        <source>Include Results?</source>
        <translation>包含结果？</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="671"/>
        <source>Include the analysis results in this project file?</source>
        <translation>在此项目文件中包含分析结果吗？</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="674"/>
        <source>Including results (about {0} uncompressed) lets you reopen the project without recomputing. Choose No to save a small configuration-only file for sharing.</source>
        <translation>包含结果（未压缩约 {0}）可在重新打开项目时无需重新计算。选择“否”则保存一个便于分享的小型纯配置文件。</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="712"/>
        <source>unknown size</source>
        <translation>未知大小</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="722"/>
        <source>Saving project…</source>
        <translation>正在保存项目…</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="726"/>
        <source>Could not save the project: {0}</source>
        <translation>无法保存项目：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="730"/>
        <source>Could not save the project:
{0}

{1}

The previous version of the file, if any, is unchanged.</source>
        <translation>无法保存项目：
{0}

{1}

该文件的旧版本（如有）保持不变。</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="738"/>
        <source>Saved {0}</source>
        <translation>已保存 {0}</translation>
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
        <translation>新建项目</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="492"/>
        <location filename="../../gui/main_window.py" line="511"/>
        <source>Open Project</source>
        <translation>打开项目</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="494"/>
        <location filename="../../gui/main_window.py" line="656"/>
        <source>pyALDIC-3D project (*.aldic3d)</source>
        <translation>pyALDIC-3D 项目 (*.aldic3d)</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="654"/>
        <location filename="../../gui/main_window.py" line="728"/>
        <source>Save Project</source>
        <translation>保存项目</translation>
    </message>
</context>
<context>
    <name>ManualParamsDialog</name>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="53"/>
        <source>Manual Camera Parameters</source>
        <translation>手动输入相机参数</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="61"/>
        <source>Left camera (world frame)</source>
        <translation>左相机（世界坐标系）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="62"/>
        <source>Right camera</source>
        <translation>右相机</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="67"/>
        <source>Stereo extrinsics  (X_R = R · X_L + T)</source>
        <translation>立体外参（X_R = R · X_L + T）</translation>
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
        <translation>欧拉角组合 R = Rz·Ry·Rx（度，MatchID/OpenCorr 约定）；畸变系数顺序 k1, k2, p1, p2, k3（OpenCV）。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="101"/>
        <source>Save as YAML…</source>
        <translation>另存为 YAML…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="106"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="142"/>
        <source>Baseline |T| = {0:.2f} mm</source>
        <translation>基线 |T| = {0:.2f} mm</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="147"/>
        <source>Baseline is zero — enter the translation T first.</source>
        <translation>基线为零——请先输入平移向量 T。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="154"/>
        <source>Save calibration as</source>
        <translation>标定另存为</translation>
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
        <translation>网格：</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/mesh_appearance.py" line="40"/>
        <source>Line color and width of the mesh overlay (Show Grid)</source>
        <translation>网格叠加线的颜色和线宽（显示网格）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/mesh_appearance.py" line="45"/>
        <source>Mesh overlay line color — click to choose</source>
        <translation>网格叠加线颜色 — 点击选择</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/mesh_appearance.py" line="53"/>
        <source>Mesh overlay line width (screen pixels)</source>
        <translation>网格叠加线宽（屏幕像素）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/mesh_appearance.py" line="79"/>
        <source>Choose mesh line color</source>
        <translation>选择网格线颜色</translation>
    </message>
</context>
<context>
    <name>NextStepHint</name>
    <message>
        <location filename="../../gui/widgets/next_step_hint.py" line="50"/>
        <source>Load the left and right camera folders</source>
        <translation>加载左右相机文件夹</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/next_step_hint.py" line="55"/>
        <source>Calibrate from images or import a calibration</source>
        <translation>从图像标定或导入标定</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/next_step_hint.py" line="60"/>
        <source>Draw the ROI on the left camera, frame 1</source>
        <translation>在左相机第 1 帧上绘制 ROI</translation>
    </message>
</context>
<context>
    <name>PairActionsMixin</name>
    <message>
        <location filename="../../gui/panels/pair_actions.py" line="58"/>
        <source>Removed {0} image pair(s)</source>
        <translation>已移除 {0} 个图像对</translation>
    </message>
    <message>
        <location filename="../../gui/panels/pair_actions.py" line="69"/>
        <source>Remove Image Pairs</source>
        <translation>移除图像对</translation>
    </message>
    <message>
        <location filename="../../gui/panels/pair_actions.py" line="72"/>
        <source>Removing {0} pair(s) changes the sequence — the current results will be discarded. Continue?</source>
        <translation>移除 {0} 个图像对将改变序列 — 当前结果将被丢弃。是否继续？</translation>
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
        <translation>文件夹不存在：{0}</translation>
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
        <translation>每对图像的最差相机 RMS；虚线 = 剔除阈值</translation>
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
        <translation>移除选中的 {0} 个图像对</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/pair_list.py" line="73"/>
        <source>Reveal in Explorer</source>
        <translation>在资源管理器中显示</translation>
    </message>
</context>
<context>
    <name>PreviewTab</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="120"/>
        <source>Open this tab to render a preview.</source>
        <translation>打开此选项卡以渲染预览。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="128"/>
        <source>Field</source>
        <translation>场变量</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="135"/>
        <source>Frame</source>
        <translation>帧</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="144"/>
        <source>Camera</source>
        <translation>相机</translation>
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
        <translation>字段外观</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="185"/>
        <source>Colormap</source>
        <translation>颜色映射</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="187"/>
        <source>Auto</source>
        <translation>自动</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="188"/>
        <source>Auto range</source>
        <translation>自动范围</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="191"/>
        <source>Range</source>
        <translation>范围</translation>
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
        <translation>应用到所有字段</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="210"/>
        <source>Apply this field&apos;s colormap, opacity and auto-range to every enabled field (each field keeps its own min/max).</source>
        <translation>将该字段的 colormap、不透明度和自动范围应用到所有已启用字段（每个字段保留各自的 min/max）。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="220"/>
        <source>COLORBAR STYLE</source>
        <translation>色条样式</translation>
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
        <translation>字号</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="244"/>
        <source>Font family</source>
        <translation>字体</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="252"/>
        <source>Bar thickness</source>
        <translation>色条粗细</translation>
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
        <translation>在导出内容外围加一圈空白边框，宽度为长边的比例（0 = 无）。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="271"/>
        <source>Margin</source>
        <translation>边距</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="277"/>
        <source>Margin color</source>
        <translation>边距颜色</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="279"/>
        <source>Refresh preview</source>
        <translation>刷新预览</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="531"/>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="545"/>
        <source>Preview failed: </source>
        <translation>预览失败：</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="430"/>
        <source>Enable a field on the Images tab to preview.</source>
        <translation>在 Images 页启用一个字段以进行预览。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="549"/>
        <source>No data for this field/frame.</source>
        <translation>该字段/帧没有数据。</translation>
    </message>
</context>
<context>
    <name>Progress</name>
    <message>
        <location filename="../../gui/progress_text.py" line="30"/>
        <source>Preparing: checking the images and building the mesh</source>
        <translation>准备：检查图像并构建网格</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="33"/>
        <source>Preparing: initial guess for the left camera</source>
        <translation>准备：左相机初值</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="36"/>
        <source>Preparing: mesh and initial guess for the right camera</source>
        <translation>准备：右相机网格与初值</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="39"/>
        <source>Preparing: estimating the stereo offset</source>
        <translation>准备：估计立体偏移</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="42"/>
        <location filename="../../gui/progress_text.py" line="53"/>
        <source>tracking complete</source>
        <translation>跟踪完成</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="43"/>
        <source>normalizing images</source>
        <translation>图像归一化</translation>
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
        <translation>汇总结果</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="62"/>
        <source>Left camera</source>
        <translation>左相机</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="64"/>
        <source>Right camera</source>
        <translation>右相机</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="66"/>
        <source>{0}: {1}</source>
        <translation>{0}：{1}</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="74"/>
        <source>tracking frame {0} of {1}</source>
        <translation>跟踪第 {0}/{1} 帧</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="80"/>
        <source>verifying frame {0} of {1} (keeping the frames tracked before the stop)</source>
        <translation>校验第 {0}/{1} 帧（保留停止前已跟踪的帧）</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="85"/>
        <source>verifying frame {0} of {1}</source>
        <translation>校验第 {0}/{1} 帧</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="89"/>
        <source>assembling frame {0} of {1}</source>
        <translation>汇总第 {0}/{1} 帧</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="94"/>
        <source>strain: frame {0} of {1}</source>
        <translation>应变：第 {0}/{1} 帧</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="99"/>
        <source>Preparing: matching the two cameras at {0} nodes</source>
        <translation>准备：在 {0} 个节点上匹配两个相机</translation>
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
        <translation>正在导出…</translation>
    </message>
</context>
<context>
    <name>QCoreApplication.self</name>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="225"/>
        <source>{0}: the board images are not all the same size ({1} is {2}, {3} is {4}). Use images of one size for each camera.</source>
        <translation>{0}：标定板图像的尺寸不一致（{1} 为 {2}，{3} 为 {4}）。每个相机请使用同一尺寸的图像。</translation>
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
        <translation>向感兴趣区域添加形状（多边形 / 矩形 / 圆形）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="81"/>
        <source>Cut</source>
        <translation>裁剪</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="83"/>
        <source>Cut region from the Region of Interest (Polygon / Rectangle / Circle)</source>
        <translation>从感兴趣区域裁剪形状（多边形 / 矩形 / 圆形）</translation>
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
        <translation>用画笔绘制额外的网格加密区域
（在左相机第 1 帧上 — 参考网格几何）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="110"/>
        <source>Import</source>
        <translation>导入</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="111"/>
        <source>Import mask from image file</source>
        <translation>从图像文件导入掩模</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="120"/>
        <source>Save</source>
        <translation>保存</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="121"/>
        <source>Save current mask to PNG file</source>
        <translation>将当前掩模保存为 PNG 文件</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="126"/>
        <source>Invert</source>
        <translation>反选</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="127"/>
        <source>Invert the Region of Interest mask</source>
        <translation>反转感兴趣区域掩模</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="132"/>
        <source>Clear</source>
        <translation>清除</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="133"/>
        <source>Clear all Region of Interest masks</source>
        <translation>清除所有感兴趣区域掩模</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="159"/>
        <source>Polygon</source>
        <translation>多边形</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="163"/>
        <source>Rectangle</source>
        <translation>矩形</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="167"/>
        <source>Circle</source>
        <translation>圆形</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="171"/>
        <source>Circle (3-point)</source>
        <translation>圆（三点）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="185"/>
        <source>Radius</source>
        <translation>半径</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="202"/>
        <source>Paint</source>
        <translation>绘制</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="206"/>
        <source>Erase</source>
        <translation>擦除</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="215"/>
        <source>Clear Brush</source>
        <translation>清除画笔</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="247"/>
        <source>Import Mask Image</source>
        <translation>导入掩模图像</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="249"/>
        <source>Images (*.png *.bmp *.tif *.tiff *.jpg *.jpeg);;All Files (*)</source>
        <translation>图像 (*.png *.bmp *.tif *.tiff *.jpg *.jpeg);;所有文件 (*)</translation>
    </message>
</context>
<context>
    <name>RefUpdateSection3D</name>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="55"/>
        <source>Reference Update</source>
        <translation>参考帧更新</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="60"/>
        <source>Every Frame</source>
        <translation>每帧</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="61"/>
        <source>Every N Frames</source>
        <translation>每 N 帧</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="62"/>
        <source>Custom Frames</source>
        <translation>自定义帧</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="65"/>
        <source>How often the incremental reference frame advances.
Every Frame (default): frame k matches against k−1 — tracks
large accumulated deformation, but drift can accumulate.
Every N Frames: the reference advances only every N frames —
less drift, needs correlation to survive N frames of motion.
Custom Frames: reference updates exactly at the listed frames.</source>
        <translation>增量模式下参考帧推进的频率。
每帧（默认）：第 k 帧与第 k−1 帧匹配 — 可跟踪大量累积变形，
但漂移会累积。
每 N 帧：参考帧每 N 帧才推进一次 — 漂移更小，但相关性需要
经受 N 帧的运动。
自定义帧：参考帧仅在列出的帧处更新。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="78"/>
        <source>Update every</source>
        <translation>更新间隔</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="85"/>
        <source> frames</source>
        <translation> 帧</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="87"/>
        <source>Reference-update interval N: frames k use the last reference at i·N &lt; k</source>
        <translation>参考帧更新间隔 N：第 k 帧使用 i·N &lt; k 的最近参考帧</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="93"/>
        <source>e.g. 5, 10, 20 (0-based frame indices)</source>
        <translation>例如 5, 10, 20（从 0 开始的帧索引）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="96"/>
        <source>Comma-separated 0-based frame indices that become reference
frames (frame 0 always is one). The last frame cannot be a
reference.</source>
        <translation>以逗号分隔的从 0 开始的帧索引，这些帧将成为参考帧
（第 0 帧始终是参考帧）。最后一帧不能作为参考帧。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="141"/>
        <source>Enter comma-separated 0-based frame numbers, e.g. 5, 10, 20</source>
        <translation>请输入以逗号分隔、从 0 开始的帧编号，例如 5, 10, 20</translation>
    </message>
</context>
<context>
    <name>RightSidebar3D</name>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="99"/>
        <source>Run 3D Analysis</source>
        <translation>运行 3D 分析</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="105"/>
        <location filename="../../gui/panels/right_sidebar.py" line="457"/>
        <source>Run the full stereo correspondence + triangulation pipeline on the loaded image pairs (F5).</source>
        <translation>对已加载的图像对运行完整的立体对应 + 三角化流程（F5）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="112"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="127"/>
        <source>Export Results</source>
        <translation>导出结果</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="135"/>
        <source>Open Strain Window</source>
        <translation>打开应变窗口</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="148"/>
        <source>Parameters changed since this result — re-run to update</source>
        <translation>参数在此结果之后已更改 — 重新运行以更新</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="156"/>
        <source>PROGRESS</source>
        <translation>进度</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="163"/>
        <location filename="../../gui/panels/right_sidebar.py" line="639"/>
        <source>Ready</source>
        <translation>就绪</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="168"/>
        <source>ELAPSED  --:--</source>
        <translation>已用  --:--</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="171"/>
        <source>REMAINING  --:--</source>
        <translation>剩余  --:--</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="177"/>
        <source>FIELD</source>
        <translation>场变量</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="183"/>
        <source>Show on deformed frame</source>
        <translation>在变形帧上显示</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="187"/>
        <source>When checked, overlay results on the deformed (current) frame instead of the reference frame</source>
        <translation>勾选后，将结果叠加在变形（当前）帧上，而非参考帧</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="196"/>
        <source>Camera</source>
        <translation>相机</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="200"/>
        <source>Left</source>
        <translation>左</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="203"/>
        <source>Show the LEFT camera&apos;s images (the reference view: ROI, seed and mesh live here). Default.</source>
        <translation>显示左相机的图像（参考视图：ROI、起始点与网格都定义在这里）。默认。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="207"/>
        <source>Right</source>
        <translation>右</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="210"/>
        <source>Show the RIGHT camera&apos;s images with the field warped onto them — a cross-check that the stereo match is sound.</source>
        <translation>显示右相机的图像，并将场变量映射到其上 — 用于检查立体匹配是否可靠。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="226"/>
        <source>VISUALIZATION</source>
        <translation>可视化</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="229"/>
        <source>Colormap</source>
        <translation>颜色映射</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="237"/>
        <source>Colormap for the field overlay and the 3D surface. Default turbo (perceptually ordered, high contrast); pick RdBu_r or coolwarm for signed fields centered on zero.</source>
        <translation>场叠加图与 3D 曲面使用的颜色映射。默认 turbo（感知有序、高对比）；对以零为中心的有符号场可选 RdBu_r 或 coolwarm。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="246"/>
        <source>Auto range</source>
        <translation>自动范围</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="250"/>
        <source>Rescale the color range to each frame&apos;s data range (2–98 percentile of the visible values). Default on; uncheck to type fixed Min/Max bounds that hold across frames.</source>
        <translation>根据每帧的数据范围自动缩放颜色范围（取可见值的 2–98 百分位）。默认开启；取消勾选可输入对所有帧生效的固定最小/最大值。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="262"/>
        <source>Min</source>
        <translation>最小</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="270"/>
        <source>Lower color-range bound (only with Auto range off)</source>
        <translation>颜色范围下限（仅在关闭自动范围时可用）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="271"/>
        <source>Upper color-range bound (only with Auto range off)</source>
        <translation>颜色范围上限（仅在关闭自动范围时可用）</translation>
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
        <translation>叠加图透明度（0 = 透明，100 = 不透明）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="297"/>
        <source>UNITS</source>
        <translation>单位</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="304"/>
        <source>LOG</source>
        <translation>日志</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="313"/>
        <source>All messages</source>
        <translation>全部消息</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="314"/>
        <source>Info</source>
        <translation>信息</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="315"/>
        <source>Warnings + errors</source>
        <translation>警告与错误</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="316"/>
        <source>Errors only</source>
        <translation>仅错误</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="319"/>
        <source>Show only log messages of this severity</source>
        <translation>仅显示该严重级别的日志消息</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="322"/>
        <source>Save…</source>
        <translation>保存…</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="327"/>
        <source>Save the full log to a text file</source>
        <translation>将完整日志保存为文本文件</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="330"/>
        <source>Clear</source>
        <translation>清除</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="335"/>
        <source>Clear the log console (messages are not recoverable)</source>
        <translation>清空日志控制台（消息不可恢复）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="420"/>
        <source>Save log</source>
        <translation>保存日志</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="420"/>
        <source>Text files (*.txt)</source>
        <translation>文本文件 (*.txt)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="431"/>
        <source>Log saved to {0}</source>
        <translation>日志已保存到 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="453"/>
        <location filename="../../gui/panels/right_sidebar.py" line="469"/>
        <source>Not ready — {0}</source>
        <translation>尚未就绪 — {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="473"/>
        <source>Ready to run. No starting point: the stereo offset is found automatically and frame 1 is seeded by FFT.</source>
        <translation>可以运行。未放置种子点：立体偏移将自动确定，第 1 帧由 FFT 初始化。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="478"/>
        <source>Ready to run.</source>
        <translation>就绪，可以运行。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="513"/>
        <source>Export displacement and strain results to NPZ / MAT / CSV</source>
        <translation>将位移和应变结果导出为 NPZ / MAT / CSV</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="517"/>
        <source>Compute and visualize strain in a separate post-processing window. Requires displacement results from a completed Run.</source>
        <translation>在独立的后处理窗口中计算并可视化应变。需先完成一次运行以获得位移结果。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="523"/>
        <source>Available after the running analysis finishes.</source>
        <translation>待正在运行的分析完成后可用。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="525"/>
        <source>Run an analysis first — there are no results yet.</source>
        <translation>请先运行分析 — 目前还没有结果。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="543"/>
        <source>Not ready: {0}</source>
        <translation>尚未就绪：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="560"/>
        <source>Starting 3D analysis…</source>
        <translation>正在启动 3D 分析…</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="579"/>
        <source>Cancelling — finishing current frame…</source>
        <translation>正在取消 — 正在完成当前帧…</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="580"/>
        <source>Cancelling…</source>
        <translation>正在取消…</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="605"/>
        <source>Stopped early — partial results kept</source>
        <translation>提前停止——已保留部分结果</translation>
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
        <translation>失败：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="118"/>
        <source>Cancel the current analysis. Frames computed so far are kept as a partial result; only when nothing was computed yet does the run return to IDLE.</source>
        <translation>取消当前分析。已计算的帧将作为部分结果保留；仅当尚未计算任何帧时，运行才会恢复为空闲状态。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="616"/>
        <source>Analysis failed</source>
        <translation>分析失败</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="621"/>
        <source>Analysis Failed</source>
        <translation>分析失败</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="623"/>
        <source>The analysis stopped with an error:

{0}

The log has the details.</source>
        <translation>分析因错误而停止：

{0}

详情请见日志。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="642"/>
        <source>Run cancelled</source>
        <translation>运行已取消</translation>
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
        <translation>剩余  {0}</translation>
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
        <translation>平移 + 转动</translation>
    </message>
    <message>
        <location filename="../../gui/rigid_motion_text.py" line="21"/>
        <source>off</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location filename="../../gui/rigid_motion_text.py" line="30"/>
        <source> · rigid motion removed ({0})</source>
        <translation> · 已去除刚体运动（{0}）</translation>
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
        <translation>关闭</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="55"/>
        <source>Translation only</source>
        <translation>仅平移</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="55"/>
        <source>Translation + rotation</source>
        <translation>平移 + 转动</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="61"/>
        <source>Remove each frame&apos;s best-fit rigid-body motion (relative to frame 1)
from the displacement everywhere: the field maps, the 3D view,
the strain and every export. Green-Lagrange strain is unchanged
by it; the displacement and the slopes ∂w/∂x, ∂w/∂y are not.</source>
        <translation>从各处的位移中去除每帧（相对第 1 帧）的最佳拟合刚体运动：
场图、3D 视图、应变以及所有导出。Green-Lagrange 应变
不受其影响；位移和斜率 ∂w/∂x、∂w/∂y 会随之变化。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="80"/>
        <source>+ Rectangle</source>
        <translation>+ 矩形</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="81"/>
        <source>+ Polygon</source>
        <translation>+ 多边形</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="82"/>
        <source>− Rectangle</source>
        <translation>− 矩形</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="83"/>
        <source>− Polygon</source>
        <translation>− 多边形</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="89"/>
        <source>Add an area to the fit region (drawn on frame 1)</source>
        <translation>向拟合区域添加一块区域（在第 1 帧上绘制）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="91"/>
        <source>Remove an area from the fit region</source>
        <translation>从拟合区域挖除一块区域</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="98"/>
        <source>Use all valid points</source>
        <translation>使用全部有效点</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="100"/>
        <source>Clear the drawn region: fit on every valid point</source>
        <translation>清除绘制的区域：在全部有效点上拟合</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="104"/>
        <source>Show fit region</source>
        <translation>显示拟合区域</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="115"/>
        <source>Per frame: shift of the fitted points&apos; centroid ΔX/ΔY/ΔZ (µm), rotation θ (mrad), fit residual RMS (µm), points used N.</source>
        <translation>逐帧：拟合点形心的位移 ΔX/ΔY/ΔZ（µm）、转角 θ（mrad）、拟合残差 RMS（µm）、所用点数 N。</translation>
    </message>
</context>
<context>
    <name>RunErrors</name>
    <message>
        <location filename="../../gui/run_error_text.py" line="26"/>
        <source>No point of frame 1 could be matched between the left and right images: the stereo check rejected {0} links for their distance from the epipolar line (median {1} px). The calibration probably does not match these images (a camera moved, a wrong file, or left and right swapped). Check or redo the calibration.</source>
        <translation>第 1 帧没有任何点能在左右图像之间匹配：立体校验因偏离极线剔除了 {0} 个匹配（中位数 {1} px）。标定很可能与这些图像不符（相机移动过、用错了文件，或左右相机颠倒）。请检查或重新标定。</translation>
    </message>
    <message>
        <location filename="../../gui/run_error_text.py" line="34"/>
        <source>No point of frame 1 could be matched between the left and right images. Likely causes, most likely first: (1) left and right are swapped: load the left camera&apos;s images as the left camera; (2) the calibration does not belong to these images (another rig or session, or binned or cropped images); (3) the region of interest has no speckle texture. Otherwise check the Starting Point and that both cameras see the region.</source>
        <translation>第 1 帧没有任何点能在左右图像之间匹配。可能的原因（按可能性排序）：(1) 左右相机颠倒：请把左相机的图像作为左相机载入；(2) 标定不属于这些图像（来自其他装置或其他时段，或图像经过像素合并或裁剪）；(3) 感兴趣区域内没有散斑纹理。否则请检查种子点，并确认两台相机都能看到该区域。</translation>
    </message>
    <message>
        <location filename="../../gui/run_error_text.py" line="48"/>
        <source>This run would need about {0} GB of memory, more than {1} of the {2} GB available, for {3} frames. Analyse fewer frames, choose a coarser PARAMETERS &gt; Subset Step, or draw a smaller region of interest; closing other applications also helps.</source>
        <translation>此次运行约需 {0} GB 内存，超过可用 {2} GB 的 {1}（共 {3} 帧）。请分析更少的帧、在 参数 &gt; 子集步长 中选择更大的步长，或绘制更小的感兴趣区域；关闭其他程序也有帮助。</translation>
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
        <translation>在第 {0}/{1} 帧提前停止——已保留 {2} 个已计算帧（其后帧为空）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="56"/>
        <source>Run interrupted: {0}</source>
        <translation>运行被中断：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="60"/>
        <source>Frame-1 stereo match: {0}/{1} points matched ({2}%)</source>
        <translation>第 1 帧立体匹配：{0}/{1} 个点匹配成功（{2}%）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="69"/>
        <source>Camera {0}: validity gate removed {1} node-frames (correlation with the reference frame failed)</source>
        <translation>相机 {0}：有效性门控移除了 {1} 个节点帧（与参考帧的相关性校验失败）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="76"/>
        <source>Frame {0}: only {1}% of points valid</source>
        <translation>第 {0} 帧：仅 {1}% 的点有效</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="83"/>
        <source>Quality gate (ZNSSD) removed {0} positions</source>
        <translation>质量门控（ZNSSD）移除了 {0} 个位置</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="84"/>
        <source>Reprojection gate removed {0} positions</source>
        <translation>重投影门控移除了 {0} 个位置</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="85"/>
        <source>3D outlier filter removed {0} positions</source>
        <translation>3D 离群点过滤移除了 {0} 个位置</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="100"/>
        <source>Frame {0} is the first of {1} frames whose left-right point pairs lie off their epipolar lines (median up to {2} px; frame 1: {3} px): the two images of those frames probably do not show the same moment. Likely causes: an image missing from or added to one camera&apos;s sequence, unsynchronised cameras, or a camera that moved during the test. Check that the left and right image lists pair up frame by frame; the 3D results of those frames are not reliable.</source>
        <translation>第 {0} 帧是 {1} 个左右点对偏离极线的帧中的第一个（中位数最高 {2} px；第 1 帧：{3} px）：这些帧的两幅图像很可能不是同一时刻拍摄的。可能原因：某台相机的序列缺少或多出一幅图像、两台相机不同步，或试验过程中有相机移动。请检查左右图像列表是否逐帧对应；这些帧的 3D 结果不可靠。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="120"/>
        <source>Camera {0}: the initial-guess search had to widen on {1} frames (up to {2} px), which slows the run. If the motion between reference frames is that large, raise PARAMETERS &gt; Temporal Search.</source>
        <translation>相机 {0}：初始估计的搜索范围在 {1} 帧上不得不扩大（最大 {2} px），这会拖慢运行。若参考帧之间的运动确实这么大，请增大 参数 &gt; 时序搜索。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="126"/>
        <source>Camera {0}: the initial-guess search had to widen on {1} frames (up to {2} px), which slows the run. In incremental mode this usually means the frame-1 region no longer covers the specimen at later reference frames: import per-frame masks (REGION OF INTEREST) or use WORKFLOW TYPE &gt; Accumulative.</source>
        <translation>相机 {0}：初始估计的搜索范围在 {1} 帧上不得不扩大（最大 {2} px），这会拖慢运行。在增量模式下，这通常说明第 1 帧绘制的区域在之后的参考帧上已不再覆盖试件：请导入逐帧掩膜（感兴趣区域），或改用 工作流类型 &gt; 累积式。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="144"/>
        <source>Validity falls from {0}% (frame 2) to {1}%: tracking every frame against frame 1 cannot follow large deformation. Try WORKFLOW TYPE &gt; Incremental.</source>
        <translation>有效率从 {0}%（第 2 帧）降至 {1}%：每帧都与第 1 帧比较的跟踪无法跟随大变形。请尝试 工作流类型 &gt; 增量式。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="150"/>
        <source>Validity falls from {0}% (frame 2) to {1}%: the motion between reference frames is too large to track. Update the reference every frame (Reference Update &gt; Every Frame).</source>
        <translation>有效率从 {0}%（第 2 帧）降至 {1}%：参考帧之间的运动太大，无法跟踪。请每帧更新参考帧（参考帧更新 &gt; 每帧）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="156"/>
        <source>Validity falls from {0}% (frame 2) to {1}%: if the valid region changes during the test (cracks, failure), import per-frame masks (REGION OF INTEREST).</source>
        <translation>有效率从 {0}%（第 2 帧）降至 {1}%：若试验中有效区域会变化（裂纹、断裂），请导入逐帧掩膜（感兴趣区域）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="164"/>
        <source>No valid points in ANY frame — the run produced an empty result. Check ROI, masks and seeding (details above).</source>
        <translation>所有帧均无有效点——本次运行产生了空结果。请检查 ROI、掩膜与种子点设置（详见上方信息）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="172"/>
        <source>Partial result — {0} of {1} frames computed, median validity {2}%</source>
        <translation>部分结果——已计算 {1} 帧中的 {0} 帧，有效率中位数 {2}%</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="180"/>
        <source>Analysis complete — {0} frames, median validity {1}%, {2} frame(s) below {3}% (see above)</source>
        <translation>分析完成——共 {0} 帧，中位有效率 {1}%，{2} 帧低于 {3}%（见上方）</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="193"/>
        <source>Analysis complete — {0} frames, median validity {1}%</source>
        <translation>分析完成——共 {0} 帧，有效率中位数 {1}%</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="215"/>
        <source>Stereo check removed {0} links for weak left-right correlation (ZNSSD above {1}) and {2} for epipolar distance (above {3} px).</source>
        <translation>立体校验因左右相关性偏弱（ZNSSD 高于 {1}）移除了 {0} 个匹配，因极线距离（超过 {3} px）移除了 {2} 个。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="227"/>
        <source>The frame-1 stereo links lie a median {0} px from their epipolar lines: the calibration probably does not match these images (a camera moved, a wrong file, or left and right swapped). Check or redo the calibration.</source>
        <translation>第 1 帧的立体匹配到其极线的距离中位数为 {0} px：标定很可能与这些图像不符（相机移动过、用错了文件，或左右相机颠倒）。请检查或重新标定。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="234"/>
        <source>Many frame-1 stereo links lie off their epipolar lines: the calibration probably does not match these images (a camera moved, a wrong file, or left and right swapped). Check or redo the calibration.</source>
        <translation>第 1 帧的许多立体匹配偏离其极线：标定很可能与这些图像不符（相机移动过、用错了文件，或左右相机颠倒）。请检查或重新标定。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="244"/>
        <source>The frame-1 stereo links lie a median {0} px from their epipolar lines (a calibration that fits the images gives under 0.3 px): a camera has probably moved since the calibration (bumped, refocused or re-aimed), which biases the 3D shape and displacements. Recalibrate the rig as it stands now.</source>
        <translation>第 1 帧的立体匹配与其极线的距离中位数为 {0} px（与图像相符的标定应小于 0.3 px）：自标定以来很可能有相机移动过（被碰到、重新对焦或重新调整方向），这会使三维形貌和位移产生偏差。请按装置当前状态重新标定。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="255"/>
        <source>Correct stereo links can correlate weakly on a rough or strongly inclined surface. If points are missing, raise ADVANCED &gt; Result checks &gt; Stereo check (for example to 1.0).</source>
        <translation>在粗糙或明显倾斜的表面上，正确的立体匹配也可能相关性偏弱。若缺点较多，请调高 高级 &gt; 结果校验 &gt; 立体校验（例如调到 1.0）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="268"/>
        <source>Camera {0}: on frame {1}, {2} points lay more than {3} px from the nearest point measured on reference frame {4}; their displacement was copied from that point and may be wrong ({5} frames affected). Give each reference frame a region of interest that covers the specimen (per-frame masks, REGION OF INTEREST).</source>
        <translation>相机 {0}：第 {1} 帧上有 {2} 个点距参考帧 {4} 上最近的测量点超过 {3} px；它们的位移是从该点复制的，可能有误（受影响 {5} 帧）。请为每个参考帧提供覆盖试件的感兴趣区域（逐帧掩膜，见感兴趣区域）。</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="283"/>
        <source>Camera {0}: {1} of {2} points ({3}%) stopped being tracked by frame {4}: they moved onto pixels outside the region of interest or where nothing was measured. Check that each frame&apos;s region of interest covers the specimen.</source>
        <translation>相机 {0}：到第 {4} 帧时，{2} 个点中有 {1} 个（{3}%）已停止跟踪：它们移到了感兴趣区域之外或没有测量值的像素上。请检查每一帧的感兴趣区域是否覆盖试件。</translation>
    </message>
</context>
<context>
    <name>RunWarnings</name>
    <message>
        <location filename="../../gui/warning_text.py" line="24"/>
        <source>No Starting Point placed: frame 1 is seeded by an FFT search (place a point for large first-frame motion)</source>
        <translation>未放置种子点：第 1 帧由 FFT 搜索初始化（第 1 帧运动较大时请放置一个点）</translation>
    </message>
    <message>
        <location filename="../../gui/warning_text.py" line="32"/>
        <source>FFT search range reduced from {0} to {1} px to fit the {2} × {3} px images</source>
        <translation>FFT 搜索范围由 {0} px 缩小到 {1} px，以适应 {2} × {3} px 的图像</translation>
    </message>
</context>
<context>
    <name>ShortcutsDialog</name>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="74"/>
        <source>Keyboard Shortcuts</source>
        <translation>键盘快捷键</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="86"/>
        <source>Run the 3D analysis</source>
        <translation>运行 3D 分析</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="87"/>
        <source>Fit the image to the viewport</source>
        <translation>使图像适配视口</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="88"/>
        <source>Zoom in / out</source>
        <translation>放大 / 缩小</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="89"/>
        <source>Previous / next frame</source>
        <translation>上一帧 / 下一帧</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="90"/>
        <source>Play / pause (on the canvas: hold to pan)</source>
        <translation>播放 / 暂停（在画布上：按住以平移）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="91"/>
        <source>New project</source>
        <translation>新建项目</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="92"/>
        <source>Open a project</source>
        <translation>打开项目</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="93"/>
        <source>Save the project</source>
        <translation>保存项目</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="94"/>
        <source>Save the project as…</source>
        <translation>项目另存为…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="95"/>
        <source>Cancel the active drawing tool</source>
        <translation>取消当前绘制工具</translation>
    </message>
</context>
<context>
    <name>StrainFieldSelector3D</name>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="51"/>
        <source>U — displacement along the world X axis (left camera)</source>
        <translation>U — 沿世界坐标系 X 轴的位移（左相机）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="52"/>
        <source>V — displacement along the world Y axis (left camera)</source>
        <translation>V — 沿世界坐标系 Y 轴的位移（左相机）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="53"/>
        <source>W — displacement along the world Z axis (left camera)</source>
        <translation>W — 沿世界坐标系 Z 轴的位移（左相机）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="54"/>
        <source>|D| — displacement magnitude</source>
        <translation>|D| — 位移大小</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="55"/>
        <source>∂w/∂x — out-of-plane slope along the strain frame&apos;s x axis</source>
        <translation>∂w/∂x — 沿应变坐标系 x 轴的离面斜率</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="56"/>
        <source>∂w/∂y — out-of-plane slope along the strain frame&apos;s y axis</source>
        <translation>∂w/∂y — 沿应变坐标系 y 轴的离面斜率</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="59"/>
        <source>εxx — normal strain along the strain frame&apos;s x axis</source>
        <translation>εxx — 沿应变坐标系 x 轴的正应变</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="60"/>
        <source>εyy — normal strain along the strain frame&apos;s y axis</source>
        <translation>εyy — 沿应变坐标系 y 轴的正应变</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="61"/>
        <source>εxy — in-plane shear strain (tensor component)</source>
        <translation>εxy — 面内剪应变（张量分量）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="62"/>
        <source>ε₁ — major principal strain (largest in-plane eigenvalue)</source>
        <translation>ε₁ — 最大主应变（面内最大特征值）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="63"/>
        <source>ε₂ — minor principal strain (smallest in-plane eigenvalue)</source>
        <translation>ε₂ — 最小主应变（面内最小特征值）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="64"/>
        <source>γ max — maximum shear strain, (ε₁ − ε₂) / 2</source>
        <translation>γ max — 最大剪应变，(ε₁ − ε₂) / 2</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="65"/>
        <source>von Mises — equivalent strain (plane-stress invariant)</source>
        <translation>von Mises — 等效应变（平面应力不变量）</translation>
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
        <translation>应变</translation>
    </message>
</context>
<context>
    <name>StrainNavigator3D</name>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="52"/>
        <source>Previous frame (←)</source>
        <translation>上一帧 (←)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="59"/>
        <location filename="../../gui/widgets/strain_navigator.py" line="128"/>
        <source>Play animation (Space)</source>
        <translation>播放动画 (Space)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="66"/>
        <source>Next frame (→)</source>
        <translation>下一帧 (→)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="75"/>
        <source>Playback speed (frames per second). Default 2 fps.</source>
        <translation>播放速度（帧/秒）。默认 2 fps。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="79"/>
        <location filename="../../gui/widgets/strain_navigator.py" line="198"/>
        <source>FRAME 0/0</source>
        <translation>帧 0/0</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="181"/>
        <source>Pause animation (Space)</source>
        <translation>暂停动画 (Space)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="196"/>
        <source>FRAME {0}/{1}</source>
        <translation>帧 {0}/{1}</translation>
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
        <translation>以像素为单位的方形窗口边长，用于在每个节点周围拟合局部位移梯度（虚拟应变计）。

• 窗口越大 → 应变越平滑，空间分辨率越低。
• 窗口越小 → 应变越锐利，噪声越大。
• 至少需覆盖 3×3 个节点：请使用 ≥ 2 × 节点间距 + 1 px。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="90"/>
        <source>Strain window</source>
        <translation>应变窗（VSG）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="102"/>
        <source>Number of mesh nodes per axis inside the square strain window — the local plane fit uses every valid node in it. The mm size maps the pixel window through the median 3D spacing of adjacent nodes on the reference surface.</source>
        <translation>方形应变窗内每个坐标轴方向覆盖的网格节点数——局部平面拟合会使用窗内的所有有效节点。毫米尺寸通过参考表面上相邻节点三维间距的中位数将像素窗口换算为物理尺寸。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="120"/>
        <source>Green-Lagrange (default)</source>
        <translation>Green-Lagrange（默认）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="121"/>
        <source>Infinitesimal</source>
        <translation>无穷小应变</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="125"/>
        <source>Almansi (Eulerian, true tensor)</source>
        <translation>Almansi（欧拉，真实张量）</translation>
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
        <translation>由同一位移梯度拟合、在同一切平面坐标系中导出的有限应变度量：
Green-Lagrange E = ½(FᵀF − I) — 参考构形下的有限应变（默认）。
Infinitesimal e = ½(∇u + ∇uᵀ) — 小应变线性化。
Almansi（欧拉，真实张量）e = ½(I − F⁻ᵀF⁻¹) — 变形构形下的
精确有限应变张量。这不是 2D 应用中线性化的逐轴“欧拉-阿尔曼西”
公式（1/(1−∂u/∂x)−1, …），后者在 10% 应变时相差约 22%。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="140"/>
        <source>Strain type</source>
        <translation>应变类型</translation>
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
        <translation>隐藏无效或缺失节点附近的低置信度应变——在这些位置应变窗口
单侧失去支撑，局部平面拟合不再可靠。
系数 × 窗口半径 = 被裁剪条带的宽度（以参考网格像素计）。
0.00 = 保留所有节点（不裁剪） · 0.70 = 推荐值 · 1.00 = 最严格。
位移不受影响。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="162"/>
        <source>Trim low-confidence edges</source>
        <translation>裁剪低置信度边缘</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="176"/>
        <source>Fill gaps in the ROI</source>
        <translation>填补 ROI 内的空缺</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="180"/>
        <source>Interpolates the reference position and displacement of every
ROI node without a measured point (smooth interpolation inside
the measured area, thin-plate spline at its rim) before the
strain fit, so every ROI node gets a strain value.
Filled nodes are interpolated, not measured; the export marks
them (strain_filled). Displacement is never changed.</source>
        <translation>在应变拟合之前，对 ROI 内每个没有测量点的节点插值出参考位置和位移
（测量区域内部用平滑插值，边缘用薄板样条），
使每个 ROI 节点都有应变值。
补出的节点是插值得到的，不是测量值；
导出文件中会标记它们（strain_filled）。
位移结果不会被改变。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="205"/>
        <source>Off</source>
        <translation>关闭</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="206"/>
        <source>Light (σ = 0.5 × step)</source>
        <translation>轻度（σ = 0.5 × step）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="207"/>
        <source>Medium (σ = 1 × step)</source>
        <translation>中等（σ = 1 × step）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="208"/>
        <source>Strong (σ = 2 × step) ⚠</source>
        <translation>强（σ = 2 × step）⚠</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="214"/>
        <source>Gaussian smoothing of the displacement field before the gradient fit.
σ is the kernel width; step = DIC node spacing.
  Light  (0.5 × step): subtle, preserves fine features.
  Medium (1 × step): balanced, for noisy data.
  Strong (2 × step) ⚠: aggressive, may blur real gradients.</source>
        <translation>在梯度拟合前对位移场进行高斯平滑。
σ 为核宽度；step = DIC 节点间距。
  轻度（0.5 × step）：细微，保留精细特征。
  中等（1 × step）：均衡，适合噪声数据。
  强（2 × step）⚠：激进，可能模糊真实梯度。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="221"/>
        <source>Strain field smoothing</source>
        <translation>应变场平滑</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="225"/>
        <source>Surface tangent plane</source>
        <translation>表面切平面</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="226"/>
        <source>Left camera frame</source>
        <translation>左相机坐标系</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="227"/>
        <source>Custom (3 points)</source>
        <translation>自定义（三点）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="230"/>
        <source>Per-node tangent plane fitted to the reference surface: z is the surface normal pointing toward the camera, x is the left-camera +X projected onto the plane, y = z × x. The right default for curved specimens.</source>
        <translation>对参考曲面逐节点拟合的切平面：z 为指向相机的表面法线，x 为左相机 +X 在该平面上的投影，y = z × x。曲面试样的最佳默认选择。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="236"/>
        <source>Report strain in the fixed left-camera (world) axes. Meaningful for flat specimens aligned with the image plane.</source>
        <translation>在固定的左相机（世界）坐标轴中报告应变。适用于与像平面对齐的平面试样。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="240"/>
        <source>A fixed specimen frame built from 3 picked points on the reference image: Origin, a point along +X, and a point on the +Y side.</source>
        <translation>由参考图像上拾取的 3 个点构建的固定试样坐标系：原点、+X 方向上的一点、以及 +Y 一侧的一点。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="258"/>
        <source>Coordinate system</source>
        <translation>坐标系</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="263"/>
        <source>Pick 3 points…</source>
        <translation>拾取 3 个点…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="268"/>
        <source>Click three points on the reference image: the Origin, a point along +X, then a point on the +Y side. Each click snaps to the nearest valid mesh node. Enabled only for Custom (3 points).</source>
        <translation>在参考图像上依次点击三个点：原点、+X 方向上的一点、+Y 一侧的一点。每次点击都会吸附到最近的有效网格节点。仅在“自定义（3 点）”模式下可用。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="326"/>
        <source>Trimmed: {0} nodes ({1}%)</source>
        <translation>已裁剪：{0} 个节点 ({1}%)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="334"/>
        <source>Crack-aware: ROI barrier honored (mesh, strain, render)</source>
        <translation>裂纹感知：已遵循 ROI 屏障（网格、应变、渲染）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="424"/>
        <source>Strain window ≈ {0}×{1} nodes</source>
        <translation>应变窗 ≈ {0}×{1} 个节点</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="428"/>
        <source>≈ {0} × {1} mm</source>
        <translation>≈ {0} × {1} mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="438"/>
        <source>⚠ Window radius ({0} px) &lt; node spacing ({1} px); the plane fit needs a 3×3 node gauge. Use ≥ {2} px.</source>
        <translation>⚠ 窗口半径（{0} px）&lt; 节点间距（{1} px）；平面拟合至少需要 3×3 节点的应变计。请使用 ≥ {2} px。</translation>
    </message>
</context>
<context>
    <name>StrainRenderMixin</name>
    <message>
        <location filename="../../gui/strain_canvas.py" line="245"/>
        <source>Could not draw the overlay: {0}</source>
        <translation>无法绘制叠加层：{0}</translation>
    </message>
</context>
<context>
    <name>StrainRigidMotionMixin</name>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="59"/>
        <source>RIGID MOTION</source>
        <translation>刚体运动</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="82"/>
        <source>Run 3D analysis first — no results to post-process.</source>
        <translation>请先运行 3D 分析——没有可后处理的结果。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="105"/>
        <source>Rigid motion not removed: {0}</source>
        <translation>未去除刚体运动：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="147"/>
        <source>Fit region: all valid points</source>
        <translation>拟合区域：全部有效点</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="149"/>
        <source>Fit region: drawn</source>
        <translation>拟合区域：已绘制</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="151"/>
        <source>Fit region: drawn ({0} nodes)</source>
        <translation>拟合区域：已绘制（{0} 个节点）</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="154"/>
        <source>Rigid motion is not removed.</source>
        <translation>未去除刚体运动。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="157"/>
        <source>Removed ({0}), fitted on {1} points.</source>
        <translation>已去除（{0}），基于 {1} 个点拟合。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="162"/>
        <source>the fit region does not cover this run</source>
        <translation>拟合区域没有覆盖本次运算</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="163"/>
        <source>Not removed: {0}</source>
        <translation>未去除：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="165"/>
        <source>It will be removed once the analysis has run.</source>
        <translation>运行分析后将去除刚体运动。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="166"/>
        <source>Not fitted on this frame: {0}</source>
        <translation>此帧未能拟合：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="169"/>
        <source>⚠ Rigid-motion setting changed -- click Compute Strain</source>
        <translation>⚠ 刚体运动设置已变更 — 请点击“计算应变”</translation>
    </message>
</context>
<context>
    <name>StrainVizPanel3D</name>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="35"/>
        <source>Show on deformed frame</source>
        <translation>在变形帧上显示</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="39"/>
        <source>When checked, overlay results on the deformed (current) frame instead of the reference frame</source>
        <translation>勾选后，将结果叠加在变形（当前）帧上，而非参考帧</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="49"/>
        <source>Colormap for the strain overlay. Default turbo; pick RdBu_r or coolwarm for signed strain centered on zero.</source>
        <translation>应变叠加图使用的颜色映射。默认 turbo；对以零为中心的有符号应变可选 RdBu_r 或 coolwarm。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="53"/>
        <source>Colormap</source>
        <translation>颜色映射</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="55"/>
        <source>Auto range</source>
        <translation>自动范围</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="59"/>
        <source>Rescale the color range to each frame&apos;s data range (2–98 percentile of the visible values). Default on; uncheck to type fixed Min/Max bounds that hold across frames.</source>
        <translation>根据每帧的数据范围自动缩放颜色范围（取可见值的 2–98 百分位）。默认开启；取消勾选可输入对所有帧生效的固定最小/最大值。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="74"/>
        <source>Lower color-range bound (only with Auto range off)</source>
        <translation>颜色范围下限（仅在关闭自动范围时可用）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="75"/>
        <source>Upper color-range bound (only with Auto range off)</source>
        <translation>颜色范围上限（仅在关闭自动范围时可用）</translation>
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
        <translation>叠加图透明度（0 = 透明，100 = 不透明）</translation>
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
        <translation>应变后处理</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="156"/>
        <source>STRAIN PARAMETERS</source>
        <translation>应变参数</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="166"/>
        <source>Compute Strain</source>
        <translation>计算应变</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="172"/>
        <source>Export Results</source>
        <translation>导出结果</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="176"/>
        <location filename="../../gui/strain_window.py" line="694"/>
        <source>Export displacement and strain results to NPZ / MAT / CSV</source>
        <translation>将位移和应变结果导出为 NPZ / MAT / CSV</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="195"/>
        <source>Cancel</source>
        <translation>取消</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="197"/>
        <source>Stop the strain computation at the next frame.</source>
        <translation>在下一帧处停止应变计算。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="206"/>
        <source>FIELD</source>
        <translation>场变量</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="212"/>
        <source>VISUALIZATION</source>
        <translation>可视化</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="216"/>
        <source>LOG</source>
        <translation>日志</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="339"/>
        <source>Computation Running</source>
        <translation>计算正在运行</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="340"/>
        <source>A strain computation is running — cancel it and close?</source>
        <translation>应变计算正在运行——是否取消并关闭？</translation>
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
        <translation>应变计算失败：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="418"/>
        <location filename="../../gui/strain_window.py" line="550"/>
        <source>Run 3D analysis first — no results to post-process.</source>
        <translation>请先运行 3D 分析——没有可后处理的结果。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="421"/>
        <location filename="../../gui/strain_window.py" line="562"/>
        <location filename="../../gui/strain_window.py" line="590"/>
        <source>Click Origin, then +X, then +Y on the image</source>
        <translation>请在图像上依次点击原点、+X 点、+Y 点</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="429"/>
        <source>Computing strain…</source>
        <translation>正在计算应变…</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="446"/>
        <source>Cancelling…</source>
        <translation>正在取消…</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="451"/>
        <source>Computing strain… {0}%</source>
        <translation>正在计算应变… {0}%</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="464"/>
        <source>Complete</source>
        <translation>完成</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="478"/>
        <source>Strain computation cancelled.</source>
        <translation>应变计算已取消。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="483"/>
        <source>Strain computation complete.</source>
        <translation>应变计算完成。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="488"/>
        <source>⚠ Params changed -- click Compute Strain</source>
        <translation>⚠ 参数已变更 — 请点击“计算应变”</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="573"/>
        <source>No valid point near the click — pick on the result field</source>
        <translation>点击处附近没有有效点——请在结果场上选取</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="581"/>
        <location filename="../../gui/strain_window.py" line="598"/>
        <source>Picked {0}/3 points</source>
        <translation>已拾取 {0}/3 个点</translation>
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
        <translation>请先运行 3D 分析 — 应变计算需要位移结果。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="683"/>
        <source>Pick the 3 specimen-frame points first (Origin, +X, +Y).</source>
        <translation>请先拾取 3 个试件坐标系点（原点、+X、+Y）。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="688"/>
        <source>Compute Green-Lagrange surface strain from the displacement field with the parameters above.</source>
        <translation>使用上方参数由位移场计算 Green-Lagrange 表面应变。</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="698"/>
        <source>Run an analysis first — there are no results yet.</source>
        <translation>请先运行分析 — 目前还没有结果。</translation>
    </message>
</context>
<context>
    <name>UnitsSection3D</name>
    <message>
        <location filename="../../gui/widgets/units_section.py" line="37"/>
        <source>Display unit for displacement and velocity values (colorbar,
3D scalar bar). Display only — the data and every export stay
in millimetres. Strain is dimensionless and unaffected.</source>
        <translation>位移与速度数值的显示单位（颜色条、3D 标量条）。
仅影响显示 — 数据和所有导出始终以毫米为单位。
应变为无量纲，不受影响。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/units_section.py" line="42"/>
        <source>Display unit</source>
        <translation>显示单位</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/units_section.py" line="49"/>
        <source>not set (per frame)</source>
        <translation>未设置（按帧）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/units_section.py" line="54"/>
        <source>Acquisition frame rate. Used only by the Velocity field:
velocity = |D(k) − D(k−1)| × frame rate, shown in the
display unit per second. Leave it at &apos;not set&apos; to see the
velocity per frame.</source>
        <translation>采集帧率。仅用于速度场：
速度 = |D(k) − D(k−1)| × 帧率，以显示单位/秒
显示。保持“未设置”则按帧
显示速度。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/units_section.py" line="60"/>
        <source>Frame rate</source>
        <translation>帧率</translation>
    </message>
</context>
<context>
    <name>View3D</name>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="156"/>
        <source>3D view — run an analysis to see the reconstructed surface.</source>
        <translation>3D 视图 — 运行分析后即可查看重建曲面。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="226"/>
        <location filename="../../gui/widgets/view3d.py" line="362"/>
        <source>3D view unavailable: {0}</source>
        <translation>3D 视图不可用：{0}</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="310"/>
        <source>Starting the 3D view…</source>
        <translation>正在启动 3D 视图…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="367"/>
        <source>No valid 3D points in this frame — nothing to display.</source>
        <translation>此帧没有有效的 3D 点——没有可显示的内容。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="409"/>
        <source>Save 3D view image</source>
        <translation>保存 3D 视图图像</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="411"/>
        <source>PNG image (*.png)</source>
        <translation>PNG 图像 (*.png)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="419"/>
        <source>Could not save the image: {0}</source>
        <translation>无法保存图像：{0}</translation>
    </message>
</context>
<context>
    <name>View3DTab</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="76"/>
        <source>Field</source>
        <translation>场变量</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="88"/>
        <source>Colormap</source>
        <translation>颜色映射</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="97"/>
        <source>Resolution</source>
        <translation>分辨率</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="110"/>
        <source>Auto range</source>
        <translation>自动范围</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="113"/>
        <source>Like the 3D view: each frame&apos;s 2–98 percentile of the values inside the ROI. Untick to use a fixed Min/Max for every frame.</source>
        <translation>与 3D 视图相同：每帧取 ROI 内数值的 2–98 百分位。取消勾选则对所有帧使用固定的最小/最大值。</translation>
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
        <translation>帧序列</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="142"/>
        <source>Per-frame image sequence (PNG)</source>
        <translation>逐帧图像序列（PNG）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="147"/>
        <source>Animation</source>
        <translation>动画</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="154"/>
        <source>Frames per second</source>
        <translation>每秒帧数</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="161"/>
        <source>Frame step</source>
        <translation>抽帧间隔</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="175"/>
        <source>Turntable</source>
        <translation>环绕旋转</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="180"/>
        <source>Turntable (360° orbit at frame {0})</source>
        <translation>环绕旋转（在第 {0} 帧绕 360°）</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="183"/>
        <source>Orbit frames</source>
        <translation>环绕帧数</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="208"/>
        <source>Export 3D View</source>
        <translation>导出 3D 视图</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="266"/>
        <source>GIF timing has 1/100 s steps: {0} fps will play at {1} fps. Choose MP4 for faster playback.</source>
        <translation>GIF 的帧间隔精度为 1/100 秒：{0} fps 将以 {1} fps 播放。如需更高帧率请选择 MP4。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="279"/>
        <source>Choose an output folder first.</source>
        <translation>请先选择输出文件夹。</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="285"/>
        <source>Nothing selected to export.</source>
        <translation>未选择任何要导出的内容。</translation>
    </message>
</context>
<context>
    <name>View3DToolbar</name>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="54"/>
        <source>Reset</source>
        <translation>重置</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="54"/>
        <source>Back to the view from the left camera, framed</source>
        <translation>回到从左相机看的视角并重新取景</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="55"/>
        <source>Camera</source>
        <translation>相机</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="55"/>
        <source>Look from the left camera (as in the images)</source>
        <translation>从左相机方向看（与图像一致）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="56"/>
        <source>Normal</source>
        <translation>正视</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="56"/>
        <source>Look straight at the specimen surface</source>
        <translation>垂直正对试件表面看</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="57"/>
        <source>Side</source>
        <translation>侧视</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="57"/>
        <source>Edge-on: the out-of-plane profile</source>
        <translation>侧向平视：离面变形轮廓</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="58"/>
        <source>Iso</source>
        <translation>斜视</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="58"/>
        <source>Oblique view of the specimen</source>
        <translation>试件的斜视图</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="67"/>
        <source>Save image…</source>
        <translation>保存图像…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="68"/>
        <source>Save the 3D view as a PNG image</source>
        <translation>将 3D 视图保存为 PNG 图像</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="76"/>
        <source>Deformation ×</source>
        <translation>变形放大 ×</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="82"/>
        <source>Exaggerate the displacement in the 3D geometry (reference shape plus
factor × displacement) so a micron-scale change is visible. The
colours always show the true values.</source>
        <translation>在 3D 几何中放大位移（参考形状加上
倍数 × 位移），让微米级的变化也能看清。
颜色始终表示真实数值。</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="91"/>
        <source>Auto</source>
        <translation>自动</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="92"/>
        <source>Pick a factor that makes the change visible</source>
        <translation>自动选择一个能看清变化的倍数</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="97"/>
        <source>Out-of-plane only</source>
        <translation>仅离面</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="99"/>
        <source>Exaggerate only the displacement along the specimen normal
(in-plane noise stays at true scale)</source>
        <translation>只放大沿试件法向的位移
（面内噪声保持真实比例）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="105"/>
        <source>Reference shape</source>
        <translation>参考形状</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="105"/>
        <source>Show the frame-1 surface as a wireframe</source>
        <translation>以线框显示第 1 帧表面</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="108"/>
        <source>Cameras</source>
        <translation>相机</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="108"/>
        <source>Show the two camera frusta (zooms the view out)</source>
        <translation>显示两台相机的视锥（视图会缩小）</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="111"/>
        <source>Shading</source>
        <translation>光照</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="112"/>
        <source>Light the surface so its shape reads; off shows the exact colormap colours</source>
        <translation>为表面打光以看清形状；关闭时显示准确的色图颜色</translation>
    </message>
</context>
<context>
    <name>ZoomBar</name>
    <message>
        <location filename="../../gui/widgets/strain_support.py" line="81"/>
        <source>Fit</source>
        <extracomment>The rigid-motion fit region&apos;s fill (amber), distinct from the blue ROI.</extracomment>
        <translation>适配</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_support.py" line="82"/>
        <source>Fit image to viewport</source>
        <translation>将图像适配到视口</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_support.py" line="89"/>
        <source>Current zoom — click to reset to 100% (1:1 pixels).
Wheel: zoom · Right/middle drag: pan · Space: pan mode</source>
        <translation>当前缩放 — 点击恢复 100%（1:1 像素）。
滚轮：缩放 · 右键/中键拖动：平移 · 空格：平移模式</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_support.py" line="95"/>
        <source>Zoom in</source>
        <translation>放大</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_support.py" line="99"/>
        <source>Zoom out</source>
        <translation>缩小</translation>
    </message>
</context>
<context>
    <name>dialog</name>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="24"/>
        <source>Close</source>
        <translation>关闭</translation>
    </message>
</context>
</TS>
